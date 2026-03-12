# Comprehensive Regulatory Database for Saudi Compliance
from app.models.schemas import (
    TestRequirement, CertificateRequirement, ProductCategory,
    TestCategory, Priority
)
from typing import Dict, List


# Test Database - Comprehensive test definitions
TEST_DATABASE: Dict[str, TestRequirement] = {
    # ==================== MICROBIOLOGICAL TESTS ====================
    "microbial_limits": TestRequirement(
        id="microbial_limits",
        name="Microbial Limits Test",
        description="Determines the total aerobic microbial count (TAMC) and total yeast/mold count (TYMC) per USP <61>",
        category=TestCategory.MICROBIOLOGICAL,
        estimatedCost=75,
        estimatedDays=5,
        priority=Priority.MANDATORY,
        regulatoryBasis=["GSO 1943/2016", "USP <61>", "ISO 21149"],
        applicableStandards=["ISO 21149:2017", "USP <61> Microbiological Examination"],
        whyRequired="Mandatory for all cosmetic and personal care products to ensure microbiological safety and compliance with microbial count limits"
    ),
    "pathogen_screening": TestRequirement(
        id="pathogen_screening",
        name="Pathogen Screening Panel",
        description="Comprehensive screening for Staphylococcus aureus, Pseudomonas aeruginosa, Candida albicans, E. coli, and Salmonella per USP <62>",
        category=TestCategory.MICROBIOLOGICAL,
        estimatedCost=180,
        estimatedDays=7,
        priority=Priority.MANDATORY,
        regulatoryBasis=["GSO 1943/2016", "USP <62>", "ISO 22717", "ISO 22718"],
        applicableStandards=["USP <62>", "ISO 22717", "ISO 22718", "BAM Chapter 5"],
        whyRequired="Required to ensure products are free from harmful pathogens that could cause infection or disease"
    ),
    "preservative_efficacy": TestRequirement(
        id="preservative_efficacy",
        name="Preservative Efficacy Test (Challenge Test)",
        description="Evaluates the effectiveness of preservative systems against inoculated microorganisms over 28 days per USP <51>",
        category=TestCategory.MICROBIOLOGICAL,
        estimatedCost=350,
        estimatedDays=28,
        priority=Priority.MANDATORY,
        regulatoryBasis=["GSO 1943/2016", "USP <51>", "ISO 11930"],
        applicableStandards=["USP <51> Antimicrobial Effectiveness", "ISO 11930:2019"],
        whyRequired="Mandatory for products containing water or susceptible to microbial growth to ensure preservative system efficacy"
    ),
    "sterility_testing": TestRequirement(
        id="sterility_testing",
        name="Sterility Testing",
        description="Verifies absence of viable microorganisms in sterile products using membrane filtration or direct inoculation",
        category=TestCategory.MICROBIOLOGICAL,
        estimatedCost=320,
        estimatedDays=14,
        priority=Priority.MANDATORY,
        regulatoryBasis=["USP <71>", "EP 2.6.1", "ISO 11737-2"],
        applicableStandards=["USP <71> Sterility Tests", "EP 2.6.1", "ISO 11737-2"],
        whyRequired="Mandatory for all sterile pharmaceutical and cosmetic products to ensure sterility assurance level"
    ),
    "bacterial_endotoxins": TestRequirement(
        id="bacterial_endotoxins",
        name="Bacterial Endotoxins Test (LAL)",
        description="Quantifies endotoxin levels using Limulus Amebocyte Lysate (LAL) test",
        category=TestCategory.MICROBIOLOGICAL,
        estimatedCost=150,
        estimatedDays=3,
        priority=Priority.MANDATORY,
        regulatoryBasis=["USP <85>", "EP 2.6.14"],
        applicableStandards=["USP <85> Bacterial Endotoxins", "EP 2.6.14"],
        whyRequired="Required for parenteral pharmaceutical products and medical devices to prevent pyrogenic reactions"
    ),
    
    # ==================== CHEMICAL TESTS ====================
    "heavy_metals": TestRequirement(
        id="heavy_metals",
        name="Heavy Metals Analysis (5 Elements)",
        description="Quantifies lead, mercury, arsenic, cadmium, and antimony using ICP-MS per USP <232>/<233>",
        category=TestCategory.CHEMICAL,
        estimatedCost=220,
        estimatedDays=5,
        priority=Priority.MANDATORY,
        regulatoryBasis=["GSO 1943/2016", "SFDA Circular on Heavy Metals", "USP <232>/<233>"],
        applicableStandards=["USP <232> Elemental Impurities", "USP <233> Elemental Procedures", "ISO 17294"],
        whyRequired="Mandatory safety test to ensure products meet strict heavy metal limits for consumer safety"
    ),
    "heavy_metals_extended": TestRequirement(
        id="heavy_metals_extended",
        name="Extended Heavy Metals Panel (24 Elements)",
        description="Comprehensive elemental analysis including Class 1, 2A, 2B, and 3 elements per ICH Q3D",
        category=TestCategory.CHEMICAL,
        estimatedCost=450,
        estimatedDays=7,
        priority=Priority.RECOMMENDED,
        regulatoryBasis=["ICH Q3D(R2)", "USP <232>/<233>"],
        applicableStandards=["ICH Q3D(R2) Elemental Impurities", "USP <232>/<233>"],
        whyRequired="Recommended for pharmaceutical products and high-risk cosmetics to ensure comprehensive elemental safety"
    ),
    "pesticide_residues": TestRequirement(
        id="pesticide_residues",
        name="Pesticide Residue Analysis (Multi-residue)",
        description="Screening for 500+ pesticide residues using GC-MS/MS and LC-MS/MS per EU Regulation 396/2005",
        category=TestCategory.CHEMICAL,
        estimatedCost=400,
        estimatedDays=10,
        priority=Priority.MANDATORY,
        regulatoryBasis=["Codex Alimentarius", "EU Regulation 396/2005", "SFDA Food Safety"],
        applicableStandards=["EN 15662", "ISO 17075", "AOAC 2007.01"],
        whyRequired="Required for agricultural products, herbs, and plant-based ingredients to ensure food safety"
    ),
    "assay_testing": TestRequirement(
        id="assay_testing",
        name="Assay/Potency Testing",
        description="Determines active ingredient concentration using HPLC, GC, or titration methods",
        category=TestCategory.CHEMICAL,
        estimatedCost=180,
        estimatedDays=3,
        priority=Priority.MANDATORY,
        regulatoryBasis=["USP Monographs", "ICH Q2(R1)", "SFDA Drug Regulations"],
        applicableStandards=["USP <621> Chromatography", "ICH Q2(R1) Validation"],
        whyRequired="Critical quality attribute to ensure product contains declared active ingredient at specified potency"
    ),
    "impurity_profile": TestRequirement(
        id="impurity_profile",
        name="Related Substances/Impurity Profile",
        description="Identifies and quantifies organic impurities, degradation products using HPLC-DAD or LC-MS",
        category=TestCategory.CHEMICAL,
        estimatedCost=550,
        estimatedDays=7,
        priority=Priority.MANDATORY,
        regulatoryBasis=["ICH Q3A(R2)", "ICH Q3B(R2)", "USP <1086>"],
        applicableStandards=["ICH Q3A(R2) Impurities", "ICH Q3B(R2) Degradation Products"],
        whyRequired="Required to ensure product purity, identify degradation pathways, and establish specification limits"
    ),
    "residual_solvents": TestRequirement(
        id="residual_solvents",
        name="Residual Solvents Analysis",
        description="Quantifies Class 1, 2, and 3 residual solvents per ICH Q3C using GC-HS",
        category=TestCategory.CHEMICAL,
        estimatedCost=280,
        estimatedDays=5,
        priority=Priority.MANDATORY,
        regulatoryBasis=["ICH Q3C(R8)", "USP <467>"],
        applicableStandards=["ICH Q3C(R8) Residual Solvents", "USP <467> Organic Volatile Impurities"],
        whyRequired="Mandatory for pharmaceutical APIs and products to ensure solvent levels within safety limits"
    ),
    "nutritional_analysis": TestRequirement(
        id="nutritional_analysis",
        name="Complete Nutritional Analysis",
        description="Macronutrients (protein, fat, carbs), vitamins, minerals, fiber, sodium per Codex Alimentarius",
        category=TestCategory.CHEMICAL,
        estimatedCost=450,
        estimatedDays=10,
        priority=Priority.MANDATORY,
        regulatoryBasis=["SFDA Food Labeling Regulations", "Codex Alimentarius", "US FDA 21 CFR 101"],
        applicableStandards=["AOAC Official Methods", "ISO 17294", "EN 12823"],
        whyRequired="Required for nutritional labeling on all prepackaged food products sold in Saudi Arabia"
    ),
    "allergen_testing": TestRequirement(
        id="allergen_testing",
        name="Allergen Detection Panel",
        description="ELISA-based detection of 14 major allergens: gluten, milk, egg, peanut, tree nuts, soy, fish, crustaceans, etc.",
        category=TestCategory.SAFETY,
        estimatedCost=280,
        estimatedDays=3,
        priority=Priority.MANDATORY,
        regulatoryBasis=["SFDA Food Allergen Regulations", "EU Regulation 1169/2011", "FDA FALCPA"],
        applicableStandards=["ELISA Methods", "ISO 17025", "R5 Mendez Method"],
        whyRequired="Mandatory for products with allergen claims or risk of cross-contamination; required for accurate allergen labeling"
    ),
    "mycotoxins": TestRequirement(
        id="mycotoxins",
        name="Mycotoxin Analysis (Aflatoxins, Ochratoxin)",
        description="Quantifies aflatoxins B1, B2, G1, G2 and ochratoxin A using LC-MS/MS",
        category=TestCategory.CHEMICAL,
        estimatedCost=320,
        estimatedDays=5,
        priority=Priority.MANDATORY,
        regulatoryBasis=["Codex Alimentarius", "EU Regulation 1881/2006", "SFDA Food Safety"],
        applicableStandards=["ISO 16050", "AOAC 990.33", "EN 14123"],
        whyRequired="Required for cereals, nuts, spices, and dried fruits to prevent mycotoxin contamination"
    ),
    
    # ==================== PHYSICAL TESTS ====================
    "ph_viscosity": TestRequirement(
        id="ph_viscosity",
        name="pH and Viscosity Testing",
        description="Measures pH using potentiometry and viscosity using rotational viscometer",
        category=TestCategory.PHYSICAL,
        estimatedCost=65,
        estimatedDays=2,
        priority=Priority.MANDATORY,
        regulatoryBasis=["GSO 1943/2016", "USP <791> pH"],
        applicableStandards=["ISO 4319", "ISO 2555", "USP <911> Viscosity"],
        whyRequired="Basic quality parameters required for all cosmetic and personal care products"
    ),
    "dissolution_testing": TestRequirement(
        id="dissolution_testing",
        name="Dissolution Testing",
        description="Measures drug release from solid dosage forms using USP apparatus I, II, or IV",
        category=TestCategory.PHYSICAL,
        estimatedCost=220,
        estimatedDays=3,
        priority=Priority.MANDATORY,
        regulatoryBasis=["USP <711> Dissolution", "USP <1092> Dissolution Procedure"],
        applicableStandards=["USP <711>", "USP <1092>", "FDA Dissolution Guidance"],
        whyRequired="Required for all solid oral dosage forms to ensure bioavailability and batch consistency"
    ),
    "disintegration": TestRequirement(
        id="disintegration",
        name="Disintegration Test",
        description="Determines time for tablets/capsules to break down into particles",
        category=TestCategory.PHYSICAL,
        estimatedCost=80,
        estimatedDays=2,
        priority=Priority.MANDATORY,
        regulatoryBasis=["USP <701> Disintegration", "EP 2.9.1"],
        applicableStandards=["USP <701>", "EP 2.9.1"],
        whyRequired="Required for solid oral dosage forms as basic quality control parameter"
    ),
    "hardness_friability": TestRequirement(
        id="hardness_friability",
        name="Tablet Hardness and Friability",
        description="Measures tablet crushing strength and resistance to abrasion/chipping",
        category=TestCategory.PHYSICAL,
        estimatedCost=90,
        estimatedDays=2,
        priority=Priority.RECOMMENDED,
        regulatoryBasis=["USP <1217> Tablet Breaking Force", "USP <1216> Tablet Friability"],
        applicableStandards=["USP <1216>", "USP <1217>"],
        whyRequired="Recommended for tablets to ensure mechanical integrity during handling and shipping"
    ),
    "density_specific_gravity": TestRequirement(
        id="density_specific_gravity",
        name="Density and Specific Gravity",
        description="Measures mass per unit volume using pycnometer or digital density meter",
        category=TestCategory.PHYSICAL,
        estimatedCost=55,
        estimatedDays=2,
        priority=Priority.RECOMMENDED,
        regulatoryBasis=["USP <699> Density", "ISO 2811"],
        applicableStandards=["USP <699>", "ISO 2811 Paints and Varnishes"],
        whyRequired="Physical characterization for quality control and formulation consistency"
    ),
    
    # ==================== STABILITY TESTS ====================
    "accelerated_stability": TestRequirement(
        id="accelerated_stability",
        name="Accelerated Stability Study (3 months)",
        description="3-month stability at 40°C/75% RH per ICH Q1A(R2) with monthly testing",
        category=TestCategory.STABILITY,
        estimatedCost=900,
        estimatedDays=90,
        priority=Priority.RECOMMENDED,
        regulatoryBasis=["ICH Q1A(R2) Stability Testing", "GSO 1943/2016"],
        applicableStandards=["ICH Q1A(R2)", "ASTM F1980 Accelerated Aging"],
        whyRequired="Required to establish provisional shelf life and support registration applications"
    ),
    "long_term_stability": TestRequirement(
        id="long_term_stability",
        name="Long-term Stability Study (12 months)",
        description="12-month real-time stability at recommended storage conditions per ICH Q1A",
        category=TestCategory.STABILITY,
        estimatedCost=2200,
        estimatedDays=365,
        priority=Priority.RECOMMENDED,
        regulatoryBasis=["ICH Q1A(R2)", "ICH Q1B Photostability"],
        applicableStandards=["ICH Q1A(R2)", "ISO 18811 Cosmetics Stability"],
        whyRequired="Required to establish definitive shelf life for products with claims exceeding 2 years"
    ),
    "photostability": TestRequirement(
        id="photostability",
        name="Photostability Testing",
        description="Evaluates product stability under light exposure per ICH Q1B Option 2",
        category=TestCategory.STABILITY,
        estimatedCost=450,
        estimatedDays=14,
        priority=Priority.RECOMMENDED,
        regulatoryBasis=["ICH Q1B Photostability", "ISO 24443"],
        applicableStandards=["ICH Q1B", "ISO 24443 In Vitro UVA"],
        whyRequired="Required for light-sensitive products and products in transparent packaging"
    ),
    "freeze_thaw": TestRequirement(
        id="freeze_thaw",
        name="Freeze-Thaw Stability",
        description="Evaluates product stability through temperature cycling (-10°C to 25°C)",
        category=TestCategory.STABILITY,
        estimatedCost=350,
        estimatedDays=21,
        priority=Priority.OPTIONAL,
        regulatoryBasis=["ICH Q1A(R2)", "Industry Best Practice"],
        applicableStandards=["ASTM D3103", "ISO 18811"],
        whyRequired="Optional for products that may experience temperature fluctuations during shipping"
    ),
    
    # ==================== WATER TESTS ====================
    "drinking_water_full": TestRequirement(
        id="drinking_water_full",
        name="Complete Drinking Water Analysis",
        description="Comprehensive potable water testing: microbiological, chemical, physical per SFDA/WHO",
        category=TestCategory.CHEMICAL,
        estimatedCost=450,
        estimatedDays=7,
        priority=Priority.MANDATORY,
        regulatoryBasis=["SFDA Drinking Water Regulations", "WHO Guidelines", "GSO 149/2009"],
        applicableStandards=["ISO 5667 Sampling", "EPA Methods", "Standard Methods for Water"],
        whyRequired="Required for bottled water and water used in food/pharmaceutical production"
    ),
    "water_microbiology": TestRequirement(
        id="water_microbiology",
        name="Water Microbiological Analysis",
        description="Total coliforms, E. coli, heterotrophic plate count, Pseudomonas aeruginosa",
        category=TestCategory.MICROBIOLOGICAL,
        estimatedCost=120,
        estimatedDays=3,
        priority=Priority.MANDATORY,
        regulatoryBasis=["SFDA Drinking Water", "WHO Guidelines", "EPA 9060"],
        applicableStandards=["ISO 9308-1", "ISO 16266", "EPA Methods"],
        whyRequired="Mandatory for all potable water to ensure microbiological safety"
    ),
    
    # ==================== COSMETIC-SPECIFIC TESTS ====================
    "spf_testing": TestRequirement(
        id="spf_testing",
        name="SPF/In Vitro UVA Testing",
        description="Determines Sun Protection Factor and UVA protection using ISO 24443/24444",
        category=TestCategory.SAFETY,
        estimatedCost=650,
        estimatedDays=14,
        priority=Priority.MANDATORY,
        regulatoryBasis=["ISO 24443", "ISO 24444", "FDA 21 CFR 201.327"],
        applicableStandards=["ISO 24443 In Vitro UVA", "ISO 24444 In Vivo SPF"],
        whyRequired="Mandatory for sunscreen products to support SPF claims on labeling"
    ),
    "eye_irritation": TestRequirement(
        id="eye_irritation",
        name="Eye Irritation Potential Assessment",
        description="In vitro evaluation of eye irritation potential using reconstructed human cornea models",
        category=TestCategory.SAFETY,
        estimatedCost=850,
        estimatedDays=14,
        priority=Priority.MANDATORY,
        regulatoryBasis=["OECD TG 492", "ISO 10993-10", "EU BfR"],
        applicableStandards=["OECD TG 492 RhCE", "ISO 10993-10 Irritation"],
        whyRequired="Required for eye area products and products that may contact eyes"
    ),
    "skin_irritation": TestRequirement(
        id="skin_irritation",
        name="Skin Irritation/Sensitization Assessment",
        description="In vitro skin irritation testing using reconstructed human epidermis",
        category=TestCategory.SAFETY,
        estimatedCost=750,
        estimatedDays=14,
        priority=Priority.RECOMMENDED,
        regulatoryBasis=["OECD TG 439", "ISO 10993-10"],
        applicableStandards=["OECD TG 439", "ISO 10993-10"],
        whyRequired="Recommended for leave-on products and products for sensitive skin"
    ),
    "packaging_compatibility": TestRequirement(
        id="packaging_compatibility",
        name="Packaging Compatibility Study",
        description="Evaluates product-container interaction and extractables/leachables",
        category=TestCategory.SAFETY,
        estimatedCost=1200,
        estimatedDays=30,
        priority=Priority.RECOMMENDED,
        regulatoryBasis=["USP <661> Containers", "USP <1661> E&L", "ICH Q3D"],
        applicableStandards=["USP <661>", "USP <1661>", "USP <1664>"],
        whyRequired="Recommended for products in plastic containers to ensure packaging safety"
    ),
}


# Certificate requirements by product category
CERTIFICATE_DATABASE: Dict[ProductCategory, List[CertificateRequirement]] = {
    ProductCategory.COSMETICS: [
        CertificateRequirement(
            name="Certificate of Conformity (CoC)",
            description="Mandatory certificate for all cosmetic product imports to Saudi Arabia, issued through SABER platform",
            issuingBody="SFDA-Approved Conformity Assessment Body",
            validityPeriod="Per shipment",
            isMandatory=True
        ),
        CertificateRequirement(
            name="eCosma Product Registration",
            description="Product notification in SFDA electronic cosmetics registration system",
            issuingBody="SFDA - Saudi Food and Drug Authority",
            validityPeriod="5 years",
            isMandatory=True
        ),
        CertificateRequirement(
            name="GMP Certificate (ISO 22716)",
            description="Good Manufacturing Practices certification for cosmetic production facilities",
            issuingBody="Certified third-party auditor (SGS, Bureau Veritas, etc.)",
            validityPeriod="3 years",
            isMandatory=False
        ),
        CertificateRequirement(
            name="Free Sale Certificate",
            description="Certificate of Free Sale from country of origin",
            issuingBody="Competent Authority in Manufacturing Country",
            validityPeriod="1 year",
            isMandatory=True
        ),
    ],
    ProductCategory.FOOD: [
        CertificateRequirement(
            name="Certificate of Conformity (CoC)",
            description="Mandatory for all food product imports via SABER platform",
            issuingBody="SFDA-Approved Conformity Assessment Body",
            validityPeriod="Per shipment",
            isMandatory=True
        ),
        CertificateRequirement(
            name="SFDA Facility Registration",
            description="Registration of food manufacturing, processing, or storage facility",
            issuingBody="SFDA - Saudi Food and Drug Authority",
            validityPeriod="Annual renewal",
            isMandatory=True
        ),
        CertificateRequirement(
            name="Health Certificate",
            description="Certificate attesting product is fit for human consumption",
            issuingBody="Competent Authority in Exporting Country",
            validityPeriod="Per shipment",
            isMandatory=True
        ),
        CertificateRequirement(
            name="HACCP Certificate",
            description="Hazard Analysis Critical Control Points certification",
            issuingBody="Accredited Certification Body",
            validityPeriod="3 years",
            isMandatory=False
        ),
    ],
    ProductCategory.PHARMACEUTICALS: [
        CertificateRequirement(
            name="Marketing Authorization (MA)",
            description="Product registration and approval from SFDA for pharmaceutical products",
            issuingBody="SFDA - Saudi Food and Drug Authority",
            validityPeriod="5 years",
            isMandatory=True
        ),
        CertificateRequirement(
            name="GMP Certificate",
            description="Good Manufacturing Practices for pharmaceutical products (EU GMP, FDA, PIC/S)",
            issuingBody="SFDA or recognized regulatory authority",
            validityPeriod="3 years",
            isMandatory=True
        ),
        CertificateRequirement(
            name="Certificate of Pharmaceutical Product (CPP)",
            description="WHO format certificate from country of origin",
            issuingBody="National Regulatory Authority",
            validityPeriod="2 years",
            isMandatory=True
        ),
        CertificateRequirement(
            name="Batch Release Certificate",
            description="Certificate of analysis for each manufactured batch",
            issuingBody="Qualified Person (QP) at Manufacturing Site",
            validityPeriod="Per batch",
            isMandatory=True
        ),
    ],
    ProductCategory.PERFUMES: [
        CertificateRequirement(
            name="Certificate of Conformity (CoC)",
            description="Required for perfume and fragrance product imports",
            issuingBody="SFDA-Approved Conformity Assessment Body",
            validityPeriod="Per shipment",
            isMandatory=True
        ),
        CertificateRequirement(
            name="eCosma Registration",
            description="Registration in SFDA cosmetics electronic system",
            issuingBody="SFDA",
            validityPeriod="5 years",
            isMandatory=True
        ),
        CertificateRequirement(
            name="IFRA Compliance Certificate",
            description="International Fragrance Association compliance statement",
            issuingBody="IFRA or fragrance supplier",
            validityPeriod="Per formulation",
            isMandatory=False
        ),
    ],
    ProductCategory.WATER: [
        CertificateRequirement(
            name="SFDA Water License",
            description="License for bottled water production or import",
            issuingBody="SFDA - Saudi Food and Drug Authority",
            validityPeriod="5 years",
            isMandatory=True
        ),
        CertificateRequirement(
            name="Certificate of Conformity (CoC)",
            description="Import conformity certificate via SABER",
            issuingBody="SFDA-Approved Body",
            validityPeriod="Per shipment",
            isMandatory=True
        ),
    ],
    ProductCategory.SUPPLEMENTS: [
        CertificateRequirement(
            name="Food Supplement Registration",
            description="Registration with SFDA as food supplement",
            issuingBody="SFDA - Saudi Food and Drug Authority",
            validityPeriod="5 years",
            isMandatory=True
        ),
        CertificateRequirement(
            name="Certificate of Conformity (CoC)",
            description="Import conformity certificate",
            issuingBody="SFDA-Approved Body",
            validityPeriod="Per shipment",
            isMandatory=True
        ),
        CertificateRequirement(
            name="GMP Certificate",
            description="Good Manufacturing Practices for supplements",
            issuingBody="Accredited Certification Body",
            validityPeriod="3 years",
            isMandatory=False
        ),
    ],
    ProductCategory.MEDICAL_DEVICES: [
        CertificateRequirement(
            name="Medical Device Marketing Authorization (MDMA)",
            description="SFDA approval for medical devices",
            issuingBody="SFDA - Saudi Food and Drug Authority",
            validityPeriod="3 years",
            isMandatory=True
        ),
        CertificateRequirement(
            name="ISO 13485 Certificate",
            description="Medical device quality management system",
            issuingBody="Notified Body (TÜV SÜD, BSI, SGS, etc.)",
            validityPeriod="3 years",
            isMandatory=True
        ),
        CertificateRequirement(
            name="MDSAP Certificate",
            description="Medical Device Single Audit Program certification",
            issuingBody="Auditing Organization",
            validityPeriod="3 years",
            isMandatory=False
        ),
    ],
}


# Regulatory frameworks information
REGULATORY_FRAMEWORKS = {
    "SFDA": {
        "name": "SFDA",
        "full_name": "Saudi Food and Drug Authority",
        "description": "The primary regulatory body for food, drugs, medical devices, and cosmetics in Saudi Arabia",
        "website": "https://www.sfda.gov.sa",
        "key_regulations": [
            "GSO 1943/2016 - Cosmetics Regulation",
            "SFDA Food Safety Regulations",
            "SFDA Drug Regulations",
            "SFDA Medical Device Regulations",
            "eCosma - Electronic Cosmetics Registration"
        ]
    },
    "SASO": {
        "name": "SASO",
        "full_name": "Saudi Standards, Metrology and Quality Organization",
        "description": "Sets and enforces standards for product quality, safety, and conformity assessment",
        "website": "https://www.saso.gov.sa",
        "key_regulations": [
            "SABER Platform - Product Conformity",
            "SASO GSO Standards",
            "Saudi Quality Mark"
        ]
    },
    "ISO": {
        "name": "ISO/IEC 17025",
        "full_name": "ISO/IEC 17025:2017 - Laboratory Competence",
        "description": "International standard for testing and calibration laboratory competence",
        "website": "https://www.iso.org",
        "key_regulations": [
            "ISO/IEC 17025:2017 General Requirements",
            "ILAC MRA - Mutual Recognition Arrangement"
        ]
    }
}


# High-risk ingredients that trigger additional testing
HIGH_RISK_INGREDIENTS = {
    "preservatives": [
        "formaldehyde", "formalin", "quaternium-15", "dmdm hydantoin",
        "imidazolidinyl urea", "diazolidinyl urea", "methylisothiazolinone",
        "methylchloroisothiazolinone", "paraben", "phenoxyethanol"
    ],
    "fragrances": [
        "fragrance", "parfum", "perfume", "essential oil", "limonene",
        "linalool", "citronellol", "geraniol", "eugenol"
    ],
    "colorants": [
        "ci ", "pigment", "dye", "color", "tartrazine", "azo"
    ],
    "actives": [
        "retinol", "aha", "bha", "salicylic acid", "glycolic acid",
        "lactic acid", "vitamin c", "ascorbic acid", "niacinamide"
    ],
    "sunscreen": [
        "spf", "uv filter", "titanium dioxide", "zinc oxide",
        "avobenzone", "octinoxate", "oxybenzone"
    ],
    "steroids": [
        "hydrocortisone", "betamethasone", "clobetasol", "triamcinolone"
    ],
    "antibiotics": [
        "penicillin", "tetracycline", "streptomycin", "chloramphenicol"
    ],
    "hormones": [
        "estrogen", "progesterone", "testosterone", "growth hormone"
    ]
}


# Allergen ingredients for food products
FOOD_ALLERGENS = [
    "gluten", "wheat", "barley", "rye", "oats",
    "milk", "dairy", "lactose", "casein", "whey",
    "egg", "albumin",
    "peanut", "groundnut",
    "tree nut", "almond", "cashew", "walnut", "pecan", "pistachio", "hazelnut",
    "soy", "soya", "soybean",
    "fish", "shellfish", "crustacean", "shrimp", "crab", "lobster",
    "sesame", "sesame seed",
    "sulfite", "sulphite",
    "mustard", "celery", "lupin", "mollusk"
]
