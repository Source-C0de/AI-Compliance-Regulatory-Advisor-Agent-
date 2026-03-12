import { 
  Building2, 
  Scale, 
  Microscope, 
  FileText,
  CheckCircle,
  AlertCircle,
  Info
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const regulatoryBodies = [
  {
    name: 'SFDA',
    fullName: 'Saudi Food and Drug Authority',
    description: 'The primary regulatory body for food, drugs, medical devices, and cosmetics in Saudi Arabia.',
    responsibilities: [
      'Product registration and approval',
      'Safety and quality standards',
      'Market surveillance',
      'Import/export regulation'
    ],
    keyStandards: ['GSO 1943/2016', 'SFDA.CO/GSO 2528', 'ISO 22716'],
    icon: Building2,
    color: 'emerald'
  },
  {
    name: 'SASO',
    fullName: 'Saudi Standards, Metrology and Quality Organization',
    description: 'Sets and enforces standards for product quality, safety, and conformity assessment.',
    responsibilities: [
      'Technical regulation development',
      'Product certification (SABER)',
      'Laboratory accreditation',
      'Quality mark issuance'
    ],
    keyStandards: ['SASO GSO Standards', 'SABER Platform', 'Quality Mark'],
    icon: Scale,
    color: 'blue'
  },
  {
    name: 'ISO/IEC 17025',
    fullName: 'International Laboratory Standard',
    description: 'The international standard for testing and calibration laboratory competence.',
    responsibilities: [
      'Laboratory competence requirements',
      'Test method validation',
      'Quality management systems',
      'International recognition'
    ],
    keyStandards: ['ISO/IEC 17025:2017', 'ILAC MRA'],
    icon: Microscope,
    color: 'purple'
  }
];

const productCategories = [
  {
    name: 'Cosmetics & Personal Care',
    regulations: ['GSO 1943/2016', 'ISO 22716 (GMP)', 'eCosma Registration'],
    tests: ['Microbiological', 'Heavy Metals', 'Stability', 'Challenge Test'],
    certificates: ['CoC', 'eCosma', 'GMP'],
    icon: '✨'
  },
  {
    name: 'Food & Beverages',
    regulations: ['SFDA Food Safety', 'HACCP', 'Codex Alimentarius'],
    tests: ['Pathogens', 'Pesticides', 'Nutritional', 'Heavy Metals'],
    certificates: ['CoC', 'Facility Registration'],
    icon: '🍽️'
  },
  {
    name: 'Pharmaceuticals',
    regulations: ['SFDA Drug Regulations', 'ICH Guidelines', 'GMP'],
    tests: ['Assay', 'Dissolution', 'Stability', 'Sterility'],
    certificates: ['Marketing Authorization', 'GMP Certificate'],
    icon: '💊'
  },
  {
    name: 'Perfumes & Fragrances',
    regulations: ['GSO 1943/2016', 'IFRA Standards'],
    tests: ['Heavy Metals', 'Alcohol Content', 'Stability'],
    certificates: ['CoC', 'IFRA Compliance'],
    icon: '🌸'
  },
  {
    name: 'Water & Beverages',
    regulations: ['SFDA Water Regulations', 'WHO Guidelines'],
    tests: ['Chemical', 'Microbiological', 'Physical'],
    certificates: ['SFDA Water License'],
    icon: '💧'
  },
  {
    name: 'Dietary Supplements',
    regulations: ['SFDA Supplement Regulations', 'GSO Standards'],
    tests: ['Assay', 'Heavy Metals', 'Microbiological'],
    certificates: ['Supplement Registration', 'CoC'],
    icon: '🌿'
  }
];

const complianceSteps = [
  {
    step: 1,
    title: 'Product Classification',
    description: 'Determine your product category and applicable regulations',
    icon: Info
  },
  {
    step: 2,
    title: 'Testing Requirements',
    description: 'Identify required tests based on product type and ingredients',
    icon: Microscope
  },
  {
    step: 3,
    title: 'Documentation',
    description: 'Prepare technical files, specifications, and certificates',
    icon: FileText
  },
  {
    step: 4,
    title: 'Registration',
    description: 'Register on SABER/eCosma and obtain necessary approvals',
    icon: CheckCircle
  },
  {
    step: 5,
    title: 'Import & Clearance',
    description: 'Obtain Certificate of Conformity for customs clearance',
    icon: AlertCircle
  }
];

export default function RegulationsSection() {
  return (
    <section id="regulations" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Saudi Regulatory Framework
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Understanding the key regulatory bodies and requirements for product compliance in Saudi Arabia
          </p>
        </div>

        {/* Regulatory Bodies */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-20">
          {regulatoryBodies.map((body, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-shadow">
              <CardHeader className={`bg-${body.color}-50 border-b border-${body.color}-100`}>
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 bg-${body.color}-100 rounded-lg flex items-center justify-center`}>
                    <body.icon className={`w-6 h-6 text-${body.color}-600`} />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{body.name}</CardTitle>
                    <CardDescription className="text-xs">{body.fullName}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-600 text-sm mb-4">{body.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Key Responsibilities</h4>
                  <ul className="space-y-1">
                    {body.responsibilities.map((resp, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full bg-${body.color}-400`}></div>
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Key Standards</h4>
                  <div className="flex flex-wrap gap-2">
                    {body.keyStandards.map((std, i) => (
                      <Badge key={i} variant="outline" className={`text-xs border-${body.color}-200 text-${body.color}-700`}>
                        {std}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Product Categories */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Requirements by Product Category
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map((cat, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{cat.icon}</span>
                  <h4 className="font-semibold text-gray-900">{cat.name}</h4>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Regulations</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {cat.regulations.map((reg, i) => (
                        <span key={i} className="text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded">
                          {reg}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Required Tests</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {cat.tests.map((test, i) => (
                        <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                          {test}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">Certificates</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {cat.certificates.map((cert, i) => (
                        <span key={i} className="text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Process */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Compliance Process Overview
          </h3>
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-200 via-teal-200 to-cyan-200"></div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {complianceSteps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                      <span className="text-white font-bold">{step.step}</span>
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">{step.title}</h4>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
