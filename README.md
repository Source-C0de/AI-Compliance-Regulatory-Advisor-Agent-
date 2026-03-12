# GreenLab AI Compliance & Regulatory Advisor Agent

A comprehensive full-stack AI-powered compliance analysis system for companies navigating Saudi Arabia's regulatory landscape under SFDA, SASO, and ISO/IEC 17025 standards.

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │  Hero       │  │  Compliance │  │  Analysis Results       │ │
│  │  Section    │  │  Form       │  │  Dashboard              │ │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘ │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐ │
│  │  Features   │  │ Regulations │  │  Chat Widget            │ │
│  │  Section    │  │  Section    │  │  (AI Advisor)           │ │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼ HTTP/REST API
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND (FastAPI)                          │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  API Endpoints                                          │   │
│  │  ├── POST /api/v1/analyze          (Full analysis)      │   │
│  │  ├── POST /api/v1/analyze/stream   (Streaming)          │   │
│  │  ├── GET  /api/v1/tests            (All tests)          │   │
│  │  ├── GET  /api/v1/certificates     (Certificates)       │   │
│  │  ├── GET  /api/v1/regulations      (Regulatory info)    │   │
│  │  └── POST /api/v1/chat             (AI Chat)            │   │
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  LangGraph Workflow Engine                              │   │
│  │                                                         │   │
│  │   ┌──────────┐    ┌──────────┐    ┌──────────┐         │   │
│  │   │ Initialize│───▶│ Category │───▶│Ingredient│         │   │
│  │   │          │    │ Analysis │    │ Analysis │         │   │
│  │   └──────────┘    └──────────┘    └─────┬────┘         │   │
│  │                                          │              │   │
│  │   ┌──────────┐    ┌──────────┐    ┌─────▼────┐         │   │
│  │   │ Compile  │◀───│   Risk   │◀───│Certificate│        │   │
│  │   │ Results  │    │ Assessment│    │ Analysis │         │   │
│  │   └──────────┘    └──────────┘    └──────────┘         │   │
│  │                                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  Regulatory Database                                    │   │
│  │  ├── 30+ Test Definitions                               │   │
│  │  ├── Certificate Requirements by Category               │   │
│  │  ├── High-Risk Ingredient Lists                         │   │
│  │  └── SFDA/SASO/ISO Framework Info                       │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+
- npm or yarn

### Backend Setup

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Start the server
python main.py
# OR
bash startup.sh
```

The API will be available at `http://localhost:8000`

API Documentation:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Frontend Setup

```bash
cd app

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The frontend will be available at `http://localhost:5173`

## 📡 API Endpoints

### Core Analysis
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/analyze` | Run full compliance analysis |
| POST | `/api/v1/analyze/stream` | Stream analysis progress (SSE) |

### Data Retrieval
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/tests` | Get all available tests |
| GET | `/api/v1/tests/{id}` | Get specific test details |
| GET | `/api/v1/certificates/{category}` | Get certificates by category |
| GET | `/api/v1/regulations` | Get regulatory frameworks |

### AI Features
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/chat` | Chat with AI compliance advisor |
| POST | `/api/v1/ingredients/analyze` | Analyze ingredient list |

### System
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/health` | Health check |

## 🔬 Test Categories

### Microbiological Tests
- Microbial Limits Test (USP <61>)
- Pathogen Screening Panel
- Preservative Efficacy Test (Challenge Test)
- Sterility Testing
- Bacterial Endotoxins (LAL)

### Chemical Tests
- Heavy Metals Analysis (5/24 elements)
- Pesticide Residue Analysis
- Assay/Potency Testing
- Related Substances/Impurity Profile
- Residual Solvents
- Nutritional Analysis
- Allergen Detection
- Mycotoxin Analysis

### Physical Tests
- pH and Viscosity
- Dissolution Testing
- Disintegration Test
- Tablet Hardness and Friability
- Density and Specific Gravity

### Stability Tests
- Accelerated Stability (3 months)
- Long-term Stability (12 months)
- Photostability Testing
- Freeze-Thaw Stability

### Safety Tests
- SPF/In Vitro UVA Testing
- Eye Irritation Assessment
- Skin Irritation/Sensitization
- Packaging Compatibility

## 🏛️ Regulatory Frameworks

### SFDA (Saudi Food and Drug Authority)
- GSO 1943/2016 - Cosmetics Regulation
- SFDA Food Safety Regulations
- SFDA Drug Regulations
- eCosma - Electronic Cosmetics Registration

### SASO (Saudi Standards Organization)
- SABER Platform - Product Conformity
- SASO GSO Standards
- Saudi Quality Mark

### ISO/IEC 17025:2017
- Laboratory competence standard
- International recognition (ILAC MRA)

## 🧠 LangGraph Workflow

The AI compliance engine uses LangGraph to orchestrate a multi-step analysis workflow:

1. **Initialization** - Set up analysis state
2. **Category Analysis** - Determine base requirements by product type
3. **Ingredient Analysis** - Check for high-risk ingredients and allergens
4. **Certificate Analysis** - Determine required certificates
5. **Risk Assessment** - Calculate overall risk level
6. **Compile Results** - Generate final compliance report

Each step feeds into the next, building a comprehensive picture of compliance requirements.

## 📁 Project Structure

```
.
├── backend/                    # FastAPI Backend
│   ├── app/
│   │   ├── api/
│   │   │   └── endpoints.py    # API route handlers
│   │   ├── core/
│   │   │   └── config.py       # Configuration
│   │   ├── data/
│   │   │   └── regulatory_database.py  # Test & cert data
│   │   ├── graph/
│   │   │   └── compliance_graph.py     # LangGraph workflow
│   │   └── models/
│   │       └── schemas.py      # Pydantic models
│   ├── main.py                 # FastAPI app entry point
│   ├── requirements.txt        # Python dependencies
│   └── startup.sh              # Server startup script
│
├── app/                        # React Frontend
│   ├── src/
│   │   ├── lib/
│   │   │   ├── api.ts          # API client
│   │   │   └── complianceEngine.ts  # Local engine (fallback)
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ComplianceForm.tsx
│   │   │   ├── AnalysisResults.tsx
│   │   │   ├── FeaturesSection.tsx
│   │   │   ├── RegulationsSection.tsx
│   │   │   ├── ChatWidget.tsx
│   │   │   └── Footer.tsx
│   │   ├── types/
│   │   │   └── index.ts        # TypeScript types
│   │   └── App.tsx             # Main app component
│   └── package.json
│
└── README.md
```

## 🎯 Product Categories Supported

- ✅ Cosmetics & Personal Care
- ✅ Food & Beverages
- ✅ Pharmaceuticals
- ✅ Perfumes & Fragrances
- ✅ Water & Beverages
- ✅ Dietary Supplements
- ✅ Medical Devices

## 💰 Cost Estimation

The system provides accurate cost estimates based on:
- Test type and complexity
- Number of samples required
- Turnaround time
- Additional certifications needed

## 🔒 Security

- CORS configured for allowed origins
- Input validation with Pydantic
- No sensitive data stored in logs
- Environment-based configuration

## 🚢 Deployment

### Frontend (Static)
```bash
cd app
npm run build
# Deploy dist/ folder to CDN or static hosting
```

### Backend (Docker)
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## 📄 License

Copyright © 2024 GreenLab. All rights reserved.

## 🤝 Support

For support, contact:
- Email: info@greenlab.com.sa
- Phone: +966 11 XXX XXXX
- Website: https://greenlab.com.sa
