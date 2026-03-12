# FastAPI Endpoints for Compliance Analysis
from fastapi import APIRouter, HTTPException, BackgroundTasks
from fastapi.responses import StreamingResponse
from typing import AsyncGenerator
import asyncio
import json

from app.models.schemas import (
    ProductFormData, ComplianceResult, AnalysisProgress, TestRequirement,
    ComplianceChatRequest, ComplianceChatResponse, ChatMessage
)
from app.graph.compliance_graph import run_compliance_analysis, get_analysis_steps
from app.data.regulatory_database import (
    TEST_DATABASE, CERTIFICATE_DATABASE, REGULATORY_FRAMEWORKS,
    HIGH_RISK_INGREDIENTS
)

router = APIRouter()

# In-memory storage for analysis progress (in production, use Redis)
analysis_progress_store = {}


@router.post("/analyze", response_model=ComplianceResult)
async def analyze_product(data: ProductFormData):
    """
    Run a complete compliance analysis for a product.
    Returns the full compliance result with all required tests.
    """
    try:
        result = await run_compliance_analysis(data)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


@router.post("/analyze/stream")
async def analyze_product_stream(data: ProductFormData):
    """
    Stream compliance analysis progress in real-time.
    Returns Server-Sent Events with progress updates.
    """
    async def event_generator() -> AsyncGenerator[str, None]:
        steps = get_analysis_steps()
        
        for i, step in enumerate(steps):
            progress = AnalysisProgress(
                status="analyzing" if i < len(steps) - 1 else "completed",
                currentStep=step["name"],
                progress=step["progress"],
                message=f"Processing: {step['name']}..."
            )
            
            yield f"data: {json.dumps(progress.model_dump())}\n\n"
            await asyncio.sleep(0.5)  # Simulate processing time
        
        # Run actual analysis
        try:
            result = await run_compliance_analysis(data)
            final_progress = AnalysisProgress(
                status="completed",
                currentStep="Analysis Complete",
                progress=100,
                message="Analysis completed successfully!",
                result=result
            )
            yield f"data: {json.dumps(final_progress.model_dump())}\n\n"
        except Exception as e:
            error_progress = AnalysisProgress(
                status="error",
                currentStep="Error",
                progress=0,
                message=f"Analysis failed: {str(e)}"
            )
            yield f"data: {json.dumps(error_progress.model_dump())}\n\n"
    
    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no"
        }
    )


@router.get("/tests", response_model=dict)
async def get_all_tests():
    """Get all available tests from the database"""
    return {
        "tests": [test.model_dump() for test in TEST_DATABASE.values()],
        "total": len(TEST_DATABASE)
    }


@router.get("/tests/{test_id}", response_model=TestRequirement)
async def get_test_by_id(test_id: str):
    """Get details of a specific test"""
    if test_id not in TEST_DATABASE:
        raise HTTPException(status_code=404, detail=f"Test {test_id} not found")
    return TEST_DATABASE[test_id]


@router.get("/certificates/{category}", response_model=list)
async def get_certificates_by_category(category: str):
    """Get required certificates for a product category"""
    from app.models.schemas import ProductCategory
    
    try:
        cat = ProductCategory(category)
        certificates = CERTIFICATE_DATABASE.get(cat, [])
        return [cert.model_dump() for cert in certificates]
    except ValueError:
        raise HTTPException(status_code=400, detail=f"Invalid category: {category}")


@router.get("/regulations", response_model=dict)
async def get_regulatory_frameworks():
    """Get information about all regulatory frameworks"""
    return REGULATORY_FRAMEWORKS


@router.get("/regulations/{framework}", response_model=dict)
async def get_regulatory_framework(framework: str):
    """Get details of a specific regulatory framework"""
    framework_upper = framework.upper()
    if framework_upper not in REGULATORY_FRAMEWORKS:
        raise HTTPException(status_code=404, detail=f"Framework {framework} not found")
    return REGULATORY_FRAMEWORKS[framework_upper]


@router.post("/chat", response_model=ComplianceChatResponse)
async def compliance_chat(request: ComplianceChatRequest):
    """
    Chat with the AI compliance advisor.
    Provides guidance on regulatory questions.
    """
    # Simple rule-based chat responses
    # In production, this would use a proper LLM
    
    user_message = request.messages[-1].content.lower() if request.messages else ""
    
    responses = {
        "sfda": "The Saudi Food and Drug Authority (SFDA) is the primary regulatory body for food, drugs, medical devices, and cosmetics in Saudi Arabia. They oversee product registration, safety standards, and market surveillance.",
        
        "saso": "SASO (Saudi Standards, Metrology and Quality Organization) sets product standards and manages the SABER platform for conformity assessment. All imported products require a Certificate of Conformity (CoC) through SABER.",
        
        "ecosma": "eCosma is SFDA's electronic system for cosmetics registration. All cosmetic products must be registered before import. The registration is valid for 5 years.",
        
        "saber": "SABER is Saudi Arabia's online platform for product conformity assessment. Importers must register products and obtain Certificates of Conformity (CoC) before shipment.",
        
        "iso 17025": "ISO/IEC 17025:2017 is the international standard for testing laboratory competence. GreenLab is ISO 17025 accredited, ensuring our test results are internationally recognized.",
        
        "heavy metals": "Heavy metals testing (lead, mercury, arsenic, cadmium, antimony) is mandatory for cosmetics and food products in Saudi Arabia. Limits are defined in GSO 1943/2016 and SFDA regulations.",
        
        "microbiological": "Microbiological testing includes total plate count, yeast/mold count, and pathogen screening (S. aureus, P. aeruginosa, E. coli, Salmonella). Required for all cosmetics and food products.",
        
        "stability": "Stability testing establishes shelf life and storage conditions. ICH Q1A(R2) guidelines define accelerated (40°C/75% RH for 3 months) and long-term stability studies.",
        
        "gmp": "Good Manufacturing Practices (GMP) certification is required for pharmaceutical manufacturers and recommended for cosmetics (ISO 22716) and food (HACCP) facilities.",
        
        "cost": "Testing costs vary by product type and required tests. Cosmetics typically range $500-2,000, pharmaceuticals $2,000-10,000, and food products $300-1,500. Contact us for a detailed quote.",
        
        "timeline": "Testing timelines vary: microbiological tests take 5-7 days, chemical analysis 3-10 days, stability testing 3-12 months. Full compliance assessment typically takes 2-4 weeks.",
    }
    
    # Find matching response
    response_content = "I'm here to help with your compliance questions. Could you please provide more details about what you'd like to know regarding SFDA regulations, testing requirements, or certification processes?"
    
    for keyword, response in responses.items():
        if keyword in user_message:
            response_content = response
            break
    
    # Add context-specific information if product context is provided
    if request.productContext:
        context_info = f"\n\nI see you're working with a {request.productContext.productType.value} product. Would you like specific guidance for this product category?"
        response_content += context_info
    
    return ComplianceChatResponse(
        message=ChatMessage(
            role="assistant",
            content=response_content
        ),
        suggestedActions=[
            "View testing requirements",
            "Get cost estimate",
            "Contact consultant"
        ]
    )


@router.get("/high-risk-ingredients", response_model=dict)
async def get_high_risk_ingredients():
    """Get list of high-risk ingredients that require special attention"""
    return HIGH_RISK_INGREDIENTS


@router.post("/ingredients/analyze")
async def analyze_ingredients_list(ingredients: str):
    """
    Analyze a list of ingredients for potential compliance issues.
    Returns flagged ingredients and recommended additional tests.
    """
    ingredients_lower = ingredients.lower()
    flagged = []
    recommendations = []
    
    # Check for high-risk preservatives
    for preservative in HIGH_RISK_INGREDIENTS["preservatives"]:
        if preservative in ingredients_lower:
            flagged.append({
                "ingredient": preservative,
                "category": "preservative",
                "risk": "Regulated preservative - concentration limits apply"
            })
    
    # Check for fragrances
    for fragrance in HIGH_RISK_INGREDIENTS["fragrances"]:
        if fragrance in ingredients_lower:
            flagged.append({
                "ingredient": fragrance,
                "category": "fragrance",
                "risk": "Potential allergen - may require labeling"
            })
            break
    
    # Check for food allergens
    allergens_found = []
    for allergen in HIGH_RISK_INGREDIENTS["allergens"] if "allergens" in HIGH_RISK_INGREDIENTS else []:
        if allergen in ingredients_lower:
            allergens_found.append(allergen)
    
    if allergens_found:
        recommendations.append("Allergen testing and clear labeling required")
    
    # Check for actives
    for active in HIGH_RISK_INGREDIENTS["actives"]:
        if active in ingredients_lower:
            flagged.append({
                "ingredient": active,
                "category": "active",
                "risk": "Active ingredient - efficacy and safety data required"
            })
    
    if flagged:
        recommendations.append("Review ingredient concentrations against regulatory limits")
    
    return {
        "flaggedIngredients": flagged,
        "allergensDetected": allergens_found,
        "recommendations": recommendations,
        "riskLevel": "high" if len(flagged) > 3 else "medium" if len(flagged) > 0 else "low"
    }


@router.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "GreenLab AI Compliance Advisor",
        "version": "1.0.0"
    }
