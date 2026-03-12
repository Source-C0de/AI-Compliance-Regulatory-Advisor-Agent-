import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  DollarSign, 
  FileText, 
  Shield, 
  ArrowLeft,
  Download,
  Share2,
  Mail,
  Beaker,
  FlaskConical,
  Microscope,
  Thermometer,
  AlertOctagon
} from 'lucide-react';
import type { ComplianceResult, TestRequirement } from '@/types';
import { 
  getProductCategoryLabel, 
  getTestCategoryColor, 
  getPriorityColor
} from '@/lib/complianceEngine';

interface AnalysisResultsProps {
  result: ComplianceResult;
  onReset: () => void;
}

const categoryIcons: Record<string, React.ReactNode> = {
  microbiological: <Microscope className="w-5 h-5" />,
  chemical: <FlaskConical className="w-5 h-5" />,
  physical: <Beaker className="w-5 h-5" />,
  stability: <Thermometer className="w-5 h-5" />,
  safety: <AlertOctagon className="w-5 h-5" />,
  regulatory: <FileText className="w-5 h-5" />
};

export default function AnalysisResults({ result, onReset }: AnalysisResultsProps) {
  const [activeTab, setActiveTab] = useState('tests');

  const mandatoryTests = result.requiredTests.filter(t => t.priority === 'mandatory');
  const recommendedTests = result.requiredTests.filter(t => t.priority === 'recommended');
  const optionalTests = result.requiredTests.filter(t => t.priority === 'optional');

  return (
    <section className="py-12 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={onReset} className="mb-4 -ml-4 text-gray-600">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Start New Assessment
          </Button>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Compliance Assessment Results
              </h1>
              <p className="text-gray-600">
                {getProductCategoryLabel(result.productType)} • {result.requiredTests.length} tests identified
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <Share2 className="w-4 h-4" />
                Share
              </Button>
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Export PDF
              </Button>
              <Button className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                <Mail className="w-4 h-4" />
                Request Quote
              </Button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-emerald-700 font-medium">Total Tests</p>
                  <p className="text-3xl font-bold text-emerald-900">{result.requiredTests.length}</p>
                </div>
                <div className="w-12 h-12 bg-emerald-200 rounded-full flex items-center justify-center">
                  <Beaker className="w-6 h-6 text-emerald-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-blue-700 font-medium">Est. Cost</p>
                  <p className="text-3xl font-bold text-blue-900">${result.totalEstimatedCost.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-blue-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-purple-700 font-medium">Timeline</p>
                  <p className="text-3xl font-bold text-purple-900">{result.totalEstimatedDays}+ days</p>
                </div>
                <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-purple-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-amber-50 to-amber-100 border-amber-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-amber-700 font-medium">Risk Level</p>
                  <p className="text-xl font-bold text-amber-900 capitalize">{result.riskLevel}</p>
                </div>
                <div className="w-12 h-12 bg-amber-200 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-amber-700" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-flex">
            <TabsTrigger value="tests" className="gap-2">
              <Beaker className="w-4 h-4" />
              Required Tests
            </TabsTrigger>
            <TabsTrigger value="certificates" className="gap-2">
              <Shield className="w-4 h-4" />
              Certificates
            </TabsTrigger>
            <TabsTrigger value="actions" className="gap-2">
              <CheckCircle className="w-4 h-4" />
              Action Items
            </TabsTrigger>
          </TabsList>

          {/* Tests Tab */}
          <TabsContent value="tests" className="space-y-6">
            {/* Mandatory Tests */}
            {mandatoryTests.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Badge className="bg-red-500 text-white">Mandatory</Badge>
                  <span className="text-sm text-gray-600">{mandatoryTests.length} tests required by regulation</span>
                </div>
                <div className="grid gap-4">
                  {mandatoryTests.map((test) => (
                    <TestCard key={test.id} test={test} />
                  ))}
                </div>
              </div>
            )}

            {/* Recommended Tests */}
            {recommendedTests.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Badge className="bg-yellow-500 text-white">Recommended</Badge>
                  <span className="text-sm text-gray-600">{recommendedTests.length} tests for comprehensive compliance</span>
                </div>
                <div className="grid gap-4">
                  {recommendedTests.map((test) => (
                    <TestCard key={test.id} test={test} />
                  ))}
                </div>
              </div>
            )}

            {/* Optional Tests */}
            {optionalTests.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Badge className="bg-gray-400 text-white">Optional</Badge>
                  <span className="text-sm text-gray-600">{optionalTests.length} additional tests available</span>
                </div>
                <div className="grid gap-4">
                  {optionalTests.map((test) => (
                    <TestCard key={test.id} test={test} />
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          {/* Certificates Tab */}
          <TabsContent value="certificates">
            <div className="grid gap-4">
              {result.certificates.map((cert, index) => (
                <Card key={index} className={cert.isMandatory ? 'border-red-200 bg-red-50/30' : ''}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          cert.isMandatory ? 'bg-red-100' : 'bg-gray-100'
                        }`}>
                          <Shield className={`w-6 h-6 ${cert.isMandatory ? 'text-red-600' : 'text-gray-600'}`} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-gray-900">{cert.name}</h3>
                            {cert.isMandatory && (
                              <Badge variant="destructive" className="text-xs">Required</Badge>
                            )}
                          </div>
                          <p className="text-gray-600 text-sm mb-2">{cert.description}</p>
                          <div className="flex flex-wrap gap-4 text-sm">
                            <span className="text-gray-500">
                              <span className="font-medium">Issued by:</span> {cert.issuingBody}
                            </span>
                            <span className="text-gray-500">
                              <span className="font-medium">Validity:</span> {cert.validityPeriod}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Regulatory Frameworks */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Applicable Regulatory Frameworks</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {result.regulatoryFrameworks.map((framework, index) => (
                    <Badge key={index} variant="secondary" className="px-3 py-1 text-sm">
                      {framework}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Action Items Tab */}
          <TabsContent value="actions">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  Recommended Action Items
                </CardTitle>
                <CardDescription>
                  Follow these steps to ensure full compliance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {result.actionItems.map((item, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                      <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-semibold text-emerald-700">{index + 1}</span>
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Important Notes */}
            {result.notes.length > 0 && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    Important Notes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {result.notes.map((note, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border border-amber-100">
                        <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span className="text-amber-800 text-sm">{note}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

function TestCard({ test }: { test: TestRequirement }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="overflow-hidden transition-all duration-200 hover:shadow-md">
      <CardContent className="p-0">
        <div 
          className="p-5 cursor-pointer"
          onClick={() => setExpanded(!expanded)}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getTestCategoryColor(test.category)}`}>
                {categoryIcons[test.category] || <Beaker className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{test.name}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">{test.description}</p>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <Badge className={getPriorityColor(test.priority)}>
                    {test.priority}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {test.category}
                  </Badge>
                  <span className="text-sm text-gray-500 flex items-center gap-1">
                    <DollarSign className="w-3 h-3" />
                    {test.estimatedCost}
                  </span>
                  <span className="text-sm text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {test.estimatedDays} days
                  </span>
                </div>
              </div>
            </div>
            <div className="text-gray-400">
              <svg 
                className={`w-5 h-5 transition-transform ${expanded ? 'rotate-180' : ''}`} 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {expanded && (
          <div className="px-5 pb-5 pt-0 border-t border-gray-100 bg-gray-50/50">
            <div className="pt-4 space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Why This Test is Required</h4>
                <p className="text-sm text-gray-600">{test.whyRequired}</p>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Regulatory Basis</h4>
                <div className="flex flex-wrap gap-2">
                  {test.regulatoryBasis.map((basis, index) => (
                    <Badge key={index} variant="outline" className="text-xs bg-white">
                      {basis}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Applicable Standards</h4>
                <div className="flex flex-wrap gap-2">
                  {test.applicableStandards.map((standard, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {standard}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
