# Pydantic models for API
from pydantic import BaseModel, Field
from typing import Literal, List, Optional
from enum import Enum


class ProductCategory(str, Enum):
    COSMETICS = "cosmetics"
    FOOD = "food"
    PHARMACEUTICALS = "pharmaceuticals"
    PERFUMES = "perfumes"
    WATER = "water"
    SUPPLEMENTS = "supplements"
    MEDICAL_DEVICES = "medical-devices"


class TestCategory(str, Enum):
    MICROBIOLOGICAL = "microbiological"
    CHEMICAL = "chemical"
    PHYSICAL = "physical"
    STABILITY = "stability"
    SAFETY = "safety"
    REGULATORY = "regulatory"


class Priority(str, Enum):
    MANDATORY = "mandatory"
    RECOMMENDED = "recommended"
    OPTIONAL = "optional"


class RiskLevel(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"


class ProductFormData(BaseModel):
    productType: ProductCategory
    productName: str
    ingredients: str
    targetMarket: str = "Saudi Arabia"
    isImported: bool = True
    hasAnimalIngredients: bool = False
    isForChildren: bool = False
    isForSensitiveArea: bool = False
    containsPreservatives: bool = False
    hasFragrance: bool = False


class TestRequirement(BaseModel):
    id: str
    name: str
    description: str
    category: TestCategory
    estimatedCost: float
    estimatedDays: int
    priority: Priority
    regulatoryBasis: List[str]
    applicableStandards: List[str]
    whyRequired: str


class CertificateRequirement(BaseModel):
    name: str
    description: str
    issuingBody: str
    validityPeriod: str
    isMandatory: bool


class ComplianceResult(BaseModel):
    productType: ProductCategory
    requiredTests: List[TestRequirement]
    totalEstimatedCost: float
    totalEstimatedDays: int
    certificates: List[CertificateRequirement]
    regulatoryFrameworks: List[str]
    riskLevel: RiskLevel
    actionItems: List[str]
    notes: List[str]


class AnalysisProgress(BaseModel):
    status: Literal["started", "analyzing", "completed", "error"]
    currentStep: str
    progress: int  # 0-100
    message: str
    result: Optional[ComplianceResult] = None


class ChatMessage(BaseModel):
    role: Literal["user", "assistant", "system"]
    content: str


class ComplianceChatRequest(BaseModel):
    messages: List[ChatMessage]
    productContext: Optional[ProductFormData] = None


class ComplianceChatResponse(BaseModel):
    message: ChatMessage
    suggestedActions: Optional[List[str]] = None
