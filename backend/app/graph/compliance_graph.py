# LangGraph Workflow for AI Compliance Analysis
from typing import TypedDict, Annotated, List, Optional
from langgraph.graph import StateGraph, END
from langgraph.prebuilt import ToolNode
from langchain_core.messages import HumanMessage, AIMessage, SystemMessage
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
import json
import re

from app.models.schemas import (
    ProductFormData, TestRequirement, CertificateRequirement,
    ComplianceResult, RiskLevel, Priority, ProductCategory
)
from app.data.regulatory_database import (
    TEST_DATABASE, CERTIFICATE_DATABASE, REGULATORY_FRAMEWORKS,
    HIGH_RISK_INGREDIENTS, FOOD_ALLERGENS
)


# Define the state for our compliance analysis workflow
class ComplianceState(TypedDict):
    product_data: ProductFormData
    current_step: str
    progress: int
    messages: List[dict]
    identified_tests: List[str]
    risk_factors: List[str]
    certificates_needed: List[CertificateRequirement]
    action_items: List[str]
    notes: List[str]
    final_result: Optional[ComplianceResult]
    error: Optional[str]


# ==================== NODE FUNCTIONS ====================

def initialize_analysis(state: ComplianceState) -> ComplianceState:
    """Initialize the compliance analysis workflow"""
    state["current_step"] = "initialization"
    state["progress"] = 5
    state["messages"].append({
        "role": "system",
        "content": "Starting compliance analysis for product: " + state["product_data"].productName
    })
    state["identified_tests"] = []
    state["risk_factors"] = []
    state["action_items"] = []
    state["notes"] = []
    return state


def analyze_product_category(state: ComplianceState) -> ComplianceState:
    """Analyze product category and determine base requirements"""
    state["current_step"] = "category_analysis"
    state["progress"] = 15
    
    product_type = state["product_data"].productType
    
    # Add base tests based on category
    base_tests = {
        ProductCategory.COSMETICS: ["microbial_limits", "pathogen_screening", "heavy_metals", "ph_viscosity"],
        ProductCategory.FOOD: ["food_pathogens", "nutritional_analysis"],
        ProductCategory.PHARMACEUTICALS: ["assay_testing", "impurity_profile"],
        ProductCategory.PERFUMES: ["heavy_metals", "ph_viscosity"],
        ProductCategory.WATER: ["drinking_water_full"],
        ProductCategory.SUPPLEMENTS: ["assay_testing", "heavy_metals", "microbial_limits"],
        ProductCategory.MEDICAL_DEVICES: []
    }
    
    category_tests = base_tests.get(product_type, [])
    state["identified_tests"].extend(category_tests)
    
    # Add category-specific notes
    category_notes = {
        ProductCategory.COSMETICS: [
            "All cosmetic products must comply with GSO 1943/2016",
            "Product labeling must be in Arabic language",
            "eCosma registration required before import"
        ],
        ProductCategory.FOOD: [
            "HACCP implementation required for food manufacturers",
            "Nutritional labeling mandatory in Arabic",
            "Allergen declaration required if applicable"
        ],
        ProductCategory.PHARMACEUTICALS: [
            "Full stability study (ICH Q1A) required for marketing authorization",
            "Bioequivalence study may be required for generic products",
            "GMP inspection required before approval"
        ],
        ProductCategory.PERFUMES: [
            "IFRA compliance recommended for fragrance ingredients",
            "Alcohol content declaration required",
            "Flash point testing may be required"
        ],
        ProductCategory.WATER: [
            "SFDA water license required for commercial distribution",
            "Regular monitoring of water sources required"
        ],
        ProductCategory.SUPPLEMENTS: [
            "Health claims must be approved by SFDA",
            "Ingredient safety documentation required",
            "No medicinal claims permitted"
        ],
        ProductCategory.MEDICAL_DEVICES: [
            "Risk classification determines testing requirements",
            "ISO 10993 biocompatibility testing may be required",
            "Clinical evaluation report required for higher risk devices"
        ]
    }
    
    state["notes"].extend(category_notes.get(product_type, []))
    
    state["messages"].append({
        "role": "assistant",
        "content": f"Analyzed product category: {product_type.value}. Base requirements identified."
    })
    
    return state


def analyze_ingredients(state: ComplianceState) -> ComplianceState:
    """Analyze ingredients for specific test requirements"""
    state["current_step"] = "ingredient_analysis"
    state["progress"] = 35
    
    ingredients = state["product_data"].ingredients.lower()
    product_type = state["product_data"].productType
    
    # Check for preservatives
    if state["product_data"].containsPreservatives or "water" in ingredients:
        if "preservative_efficacy" not in state["identified_tests"]:
            state["identified_tests"].append("preservative_efficacy")
        state["notes"].append("Preservative efficacy testing required due to water content or preservative system")
    
    # Check for high-risk preservatives
    for preservative in HIGH_RISK_INGREDIENTS["preservatives"]:
        if preservative in ingredients:
            state["risk_factors"].append(f"Contains {preservative} - regulated preservative")
            break
    
    # Check for fragrances
    if state["product_data"].hasFragrance or any(frag in ingredients for frag in HIGH_RISK_INGREDIENTS["fragrances"]):
        if product_type == ProductCategory.COSMETICS and "microbial_limits" not in state["identified_tests"]:
            state["identified_tests"].append("microbial_limits")
    
    # Check for sunscreen/SPF claims
    if any(sun in ingredients for sun in HIGH_RISK_INGREDIENTS["sunscreen"]):
        state["identified_tests"].append("spf_testing")
        state["notes"].append("SPF testing required for sunscreen products per ISO 24443/24444")
    
    # Check for active ingredients (cosmetics)
    if product_type == ProductCategory.COSMETICS:
        for active in HIGH_RISK_INGREDIENTS["actives"]:
            if active in ingredients:
                state["risk_factors"].append(f"Contains active ingredient: {active}")
                state["notes"].append("Product contains active ingredients - may require additional safety testing")
                break
    
    # Food-specific allergen checks
    if product_type == ProductCategory.FOOD:
        detected_allergens = []
        for allergen in FOOD_ALLERGENS:
            if allergen in ingredients:
                detected_allergens.append(allergen)
        
        if detected_allergens:
            state["identified_tests"].append("allergen_testing")
            state["notes"].append(f"Product contains potential allergens: {', '.join(detected_allergens[:5])}")
            state["action_items"].append("Ensure clear allergen labeling on product packaging")
    
    # Check for plant-based ingredients (pesticide testing)
    if product_type in [ProductCategory.FOOD, ProductCategory.SUPPLEMENTS]:
        plant_indicators = ["extract", "herb", "botanical", "leaf", "root", "seed", "fruit"]
        if any(ind in ingredients for ind in plant_indicators):
            if "pesticide_residues" not in state["identified_tests"]:
                state["identified_tests"].append("pesticide_residues")
            state["notes"].append("Pesticide residue testing required for plant-based ingredients")
    
    # Pharmaceutical-specific checks
    if product_type == ProductCategory.PHARMACEUTICALS:
        # Check dosage form
        product_name = state["product_data"].productName.lower()
        
        if any(form in product_name for form in ["tablet", "capsule", "pill"]):
            state["identified_tests"].extend(["dissolution_testing", "disintegration"])
            state["identified_tests"].append("hardness_friability")
        
        if any(form in product_name for form in ["injection", "infusion", "sterile"]):
            state["identified_tests"].extend(["sterility_testing", "bacterial_endotoxins"])
        
        # Add stability testing
        state["identified_tests"].extend(["accelerated_stability", "long_term_stability"])
        
        # Add residual solvents for APIs
        if "api" in product_name or "active" in product_name:
            state["identified_tests"].append("residual_solvents")
    
    # Cosmetics for sensitive areas
    if state["product_data"].isForSensitiveArea:
        state["risk_factors"].append("Product for sensitive area (eye/mucous membrane)")
        state["identified_tests"].append("eye_irritation")
        state["notes"].append("Eye irritation assessment required for products used near eyes")
    
    # Children's products
    if state["product_data"].isForChildren:
        state["risk_factors"].append("Product intended for children under 3 years")
        state["notes"].append("Children's products require enhanced safety assessment per SFDA guidelines")
        state["action_items"].append("Ensure product labeling includes age-appropriate warnings")
    
    state["messages"].append({
        "role": "assistant",
        "content": f"Ingredient analysis complete. Identified {len(state['risk_factors'])} risk factors."
    })
    
    return state


def determine_certificates(state: ComplianceState) -> ComplianceState:
    """Determine required certificates based on product and origin"""
    state["current_step"] = "certificate_analysis"
    state["progress"] = 55
    
    product_type = state["product_data"].productType
    is_imported = state["product_data"].isImported
    
    # Get certificates for this product category
    certificates = CERTIFICATE_DATABASE.get(product_type, [])
    state["certificates_needed"] = certificates
    
    # Add import-specific action items
    if is_imported:
        state["action_items"].extend([
            "Register on SABER platform for Certificate of Conformity",
            "Prepare technical documentation for conformity assessment",
            "Obtain Certificate of Conformity before shipment",
            "Ensure product labeling includes Arabic language"
        ])
    else:
        state["action_items"].append("Register manufacturing facility with SFDA")
    
    # Add category-specific action items
    if product_type == ProductCategory.COSMETICS:
        state["action_items"].append("Complete eCosma product registration")
    elif product_type == ProductCategory.FOOD:
        state["action_items"].append("Implement HACCP system if not already certified")
    elif product_type == ProductCategory.PHARMACEUTICALS:
        state["action_items"].extend([
            "Prepare complete CTD dossier for marketing authorization",
            "Submit stability data as per ICH guidelines",
            "Arrange GMP inspection if required"
        ])
    
    state["messages"].append({
        "role": "assistant",
        "content": f"Certificate requirements determined: {len([c for c in certificates if c.isMandatory])} mandatory, {len([c for c in certificates if not c.isMandatory])} optional."
    })
    
    return state


def assess_risk_level(state: ComplianceState) -> ComplianceState:
    """Assess overall risk level based on all factors"""
    state["current_step"] = "risk_assessment"
    state["progress"] = 70
    
    risk_score = 0
    product_type = state["product_data"].productType
    
    # Base risk by category
    category_risk = {
        ProductCategory.PHARMACEUTICALS: 3,
        ProductCategory.MEDICAL_DEVICES: 3,
        ProductCategory.FOOD: 2,
        ProductCategory.COSMETICS: 1,
        ProductCategory.PERFUMES: 1,
        ProductCategory.WATER: 2,
        ProductCategory.SUPPLEMENTS: 2
    }
    risk_score += category_risk.get(product_type, 1)
    
    # Risk factors
    risk_score += len(state["risk_factors"])
    
    # Special populations
    if state["product_data"].isForChildren:
        risk_score += 2
    if state["product_data"].isForSensitiveArea:
        risk_score += 1
    
    # Number of tests
    if len(state["identified_tests"]) > 8:
        risk_score += 1
    
    # Determine risk level
    if risk_score >= 6:
        risk_level = RiskLevel.HIGH
    elif risk_score >= 3:
        risk_level = RiskLevel.MEDIUM
    else:
        risk_level = RiskLevel.LOW
    
    state["risk_level"] = risk_level
    
    # Add risk-specific notes
    if risk_level == RiskLevel.HIGH:
        state["notes"].append("HIGH RISK: Product requires enhanced regulatory scrutiny and comprehensive testing")
        state["action_items"].append("Consider engaging regulatory consultant for submission strategy")
    elif risk_level == RiskLevel.MEDIUM:
        state["notes"].append("MEDIUM RISK: Standard regulatory pathway applies with standard testing requirements")
    else:
        state["notes"].append("LOW RISK: Streamlined regulatory pathway may be available")
    
    state["messages"].append({
        "role": "assistant",
        "content": f"Risk assessment complete: {risk_level.value.upper()} risk level determined."
    })
    
    return state


def compile_results(state: ComplianceState) -> ComplianceState:
    """Compile final compliance results"""
    state["current_step"] = "compiling_results"
    state["progress"] = 90
    
    # Get test details from database
    required_tests = []
    for test_id in state["identified_tests"]:
        if test_id in TEST_DATABASE:
            required_tests.append(TEST_DATABASE[test_id])
    
    # Remove duplicates while preserving order
    seen = set()
    unique_tests = []
    for test in required_tests:
        if test.id not in seen:
            seen.add(test.id)
            unique_tests.append(test)
    
    # Calculate totals
    total_cost = sum(test.estimatedCost for test in unique_tests)
    total_days = max((test.estimatedDays for test in unique_tests), default=0)
    
    # Compile final result
    result = ComplianceResult(
        productType=state["product_data"].productType,
        requiredTests=unique_tests,
        totalEstimatedCost=total_cost,
        totalEstimatedDays=total_days,
        certificates=state["certificates_needed"],
        regulatoryFrameworks=["SFDA", "SASO", "ISO/IEC 17025"],
        riskLevel=state.get("risk_level", RiskLevel.LOW),
        actionItems=state["action_items"],
        notes=state["notes"]
    )
    
    state["final_result"] = result
    state["progress"] = 100
    state["current_step"] = "completed"
    
    state["messages"].append({
        "role": "assistant",
        "content": f"Analysis complete! Identified {len(unique_tests)} required tests with estimated cost ${total_cost}."
    })
    
    return state


def handle_error(state: ComplianceState) -> ComplianceState:
    """Handle any errors in the workflow"""
    state["current_step"] = "error"
    state["error"] = state.get("error", "An unknown error occurred")
    return state


# ==================== BUILD THE GRAPH ====================

def create_compliance_graph():
    """Create and compile the compliance analysis workflow graph"""
    
    # Initialize the graph
    workflow = StateGraph(ComplianceState)
    
    # Add nodes
    workflow.add_node("initialize", initialize_analysis)
    workflow.add_node("analyze_category", analyze_product_category)
    workflow.add_node("analyze_ingredients", analyze_ingredients)
    workflow.add_node("determine_certificates", determine_certificates)
    workflow.add_node("assess_risk", assess_risk_level)
    workflow.add_node("compile_results", compile_results)
    workflow.add_node("error_handler", handle_error)
    
    # Define edges
    workflow.set_entry_point("initialize")
    workflow.add_edge("initialize", "analyze_category")
    workflow.add_edge("analyze_category", "analyze_ingredients")
    workflow.add_edge("analyze_ingredients", "determine_certificates")
    workflow.add_edge("determine_certificates", "assess_risk")
    workflow.add_edge("assess_risk", "compile_results")
    workflow.add_edge("compile_results", END)
    workflow.add_edge("error_handler", END)
    
    # Compile the graph
    return workflow.compile()


# Create the compiled graph instance
compliance_graph = create_compliance_graph()


# ==================== MAIN ANALYSIS FUNCTION ====================

async def run_compliance_analysis(product_data: ProductFormData) -> ComplianceResult:
    """
    Run the complete compliance analysis workflow for a product.
    
    Args:
        product_data: The product information to analyze
        
    Returns:
        ComplianceResult with all required tests, certificates, and recommendations
    """
    # Initialize state
    initial_state: ComplianceState = {
        "product_data": product_data,
        "current_step": "starting",
        "progress": 0,
        "messages": [],
        "identified_tests": [],
        "risk_factors": [],
        "certificates_needed": [],
        "action_items": [],
        "notes": [],
        "final_result": None,
        "error": None
    }
    
    # Run the graph
    try:
        result = await compliance_graph.ainvoke(initial_state)
        
        if result.get("error"):
            raise Exception(result["error"])
        
        return result["final_result"]
    
    except Exception as e:
        # Return a basic result on error
        return ComplianceResult(
            productType=product_data.productType,
            requiredTests=[],
            totalEstimatedCost=0,
            totalEstimatedDays=0,
            certificates=[],
            regulatoryFrameworks=["SFDA", "SASO"],
            riskLevel=RiskLevel.MEDIUM,
            actionItems=["Please contact GreenLab support for assistance"],
            notes=[f"Analysis error: {str(e)}"]
        )


def get_analysis_steps() -> List[dict]:
    """Get the list of analysis steps for progress tracking"""
    return [
        {"step": "initialization", "name": "Initializing Analysis", "progress": 5},
        {"step": "category_analysis", "name": "Analyzing Product Category", "progress": 15},
        {"step": "ingredient_analysis", "name": "Analyzing Ingredients", "progress": 35},
        {"step": "certificate_analysis", "name": "Determining Certificate Requirements", "progress": 55},
        {"step": "risk_assessment", "name": "Assessing Risk Level", "progress": 70},
        {"step": "compiling_results", "name": "Compiling Final Results", "progress": 90},
        {"step": "completed", "name": "Analysis Complete", "progress": 100},
    ]
