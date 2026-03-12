import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Beaker, Package, Globe, AlertCircle, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';
import type { ProductFormData, ProductCategory } from '@/types';

interface ComplianceFormProps {
  onSubmit: (data: ProductFormData) => void;
}

const productCategories: { value: ProductCategory; label: string; icon: string; description: string }[] = [
  { 
    value: 'cosmetics', 
    label: 'Cosmetics & Personal Care', 
    icon: '✨',
    description: 'Skincare, haircare, makeup, personal hygiene products'
  },
  { 
    value: 'food', 
    label: 'Food & Beverages', 
    icon: '🍽️',
    description: 'Processed foods, beverages, ingredients'
  },
  { 
    value: 'pharmaceuticals', 
    label: 'Pharmaceuticals', 
    icon: '💊',
    description: 'Drugs, medicines, APIs, formulations'
  },
  { 
    value: 'perfumes', 
    label: 'Perfumes & Fragrances', 
    icon: '🌸',
    description: 'Perfumes, colognes, aromatic products'
  },
  { 
    value: 'water', 
    label: 'Water & Beverages', 
    icon: '💧',
    description: 'Bottled water, mineral water'
  },
  { 
    value: 'supplements', 
    label: 'Dietary Supplements', 
    icon: '🌿',
    description: 'Vitamins, minerals, herbal supplements'
  },
  { 
    value: 'medical-devices', 
    label: 'Medical Devices', 
    icon: '🏥',
    description: 'Medical equipment, diagnostic devices'
  },
];

export default function ComplianceForm({ onSubmit }: ComplianceFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<ProductFormData>({
    productType: 'cosmetics',
    productName: '',
    ingredients: '',
    targetMarket: 'Saudi Arabia',
    isImported: true,
    hasAnimalIngredients: false,
    isForChildren: false,
    isForSensitiveArea: false,
    containsPreservatives: false,
    hasFragrance: false,
  });

  const updateFormData = (field: keyof ProductFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.productType && formData.productName.trim();
      case 2:
        return formData.ingredients.trim().length > 5;
      case 3:
        return true;
      default:
        return false;
    }
  };

  return (
    <section id="compliance-form" className="py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Start Your Compliance Assessment
          </h2>
          <p className="text-gray-600">
            Tell us about your product and we'll generate a complete testing plan
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                    s === step 
                      ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
                      : s < step 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {s < step ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    s
                  )}
                </div>
                {s < 3 && (
                  <div className={`w-16 h-1 mx-2 rounded ${s < step ? 'bg-emerald-300' : 'bg-gray-200'}`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-16 mt-2 text-sm">
            <span className={step === 1 ? 'text-emerald-600 font-medium' : 'text-gray-400'}>Product Info</span>
            <span className={step === 2 ? 'text-emerald-600 font-medium' : 'text-gray-400'}>Ingredients</span>
            <span className={step === 3 ? 'text-emerald-600 font-medium' : 'text-gray-400'}>Details</span>
          </div>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100">
            <CardTitle className="flex items-center gap-2 text-emerald-900">
              {step === 1 && <Package className="w-5 h-5" />}
              {step === 2 && <Beaker className="w-5 h-5" />}
              {step === 3 && <Globe className="w-5 h-5" />}
              {step === 1 && 'Product Information'}
              {step === 2 && 'Ingredients & Formulation'}
              {step === 3 && 'Additional Details'}
            </CardTitle>
            <CardDescription className="text-emerald-700">
              {step === 1 && 'Select your product category and provide basic details'}
              {step === 2 && 'List all ingredients to help us determine specific test requirements'}
              {step === 3 && 'Answer a few questions to refine your compliance assessment'}
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="pt-6">
              {/* Step 1: Product Information */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-medium mb-3 block">Product Category</Label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {productCategories.map((cat) => (
                        <button
                          key={cat.value}
                          type="button"
                          onClick={() => updateFormData('productType', cat.value)}
                          className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                            formData.productType === cat.value
                              ? 'border-emerald-500 bg-emerald-50 shadow-md'
                              : 'border-gray-200 hover:border-emerald-300 hover:bg-gray-50'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span className="text-2xl">{cat.icon}</span>
                            <div>
                              <div className={`font-medium ${
                                formData.productType === cat.value ? 'text-emerald-900' : 'text-gray-900'
                              }`}>
                                {cat.label}
                              </div>
                              <div className="text-xs text-gray-500 mt-1">{cat.description}</div>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="productName" className="text-base font-medium mb-2 block">
                      Product Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="productName"
                      placeholder="e.g., Hydrating Face Cream SPF 30"
                      value={formData.productName}
                      onChange={(e) => updateFormData('productName', e.target.value)}
                      className="h-12"
                    />
                  </div>

                  <div>
                    <Label htmlFor="targetMarket" className="text-base font-medium mb-2 block">
                      Target Market
                    </Label>
                    <Select 
                      value={formData.targetMarket} 
                      onValueChange={(value) => updateFormData('targetMarket', value)}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Saudi Arabia">Saudi Arabia</SelectItem>
                        <SelectItem value="GCC Countries">GCC Countries</SelectItem>
                        <SelectItem value="Middle East">Middle East</SelectItem>
                        <SelectItem value="International">International</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Step 2: Ingredients */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="ingredients" className="text-base font-medium mb-2 block">
                      Ingredients List <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="ingredients"
                      placeholder={`Enter all ingredients separated by commas or new lines...\n\nExample:\nAqua, Glycerin, Niacinamide, Sodium Hyaluronate, Tocopherol, Phenoxyethanol`}
                      value={formData.ingredients}
                      onChange={(e) => updateFormData('ingredients', e.target.value)}
                      className="min-h-[200px] resize-none"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Include all ingredients including preservatives, fragrances, and active compounds
                    </p>
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-amber-800">
                      <p className="font-medium mb-1">Why we need this information</p>
                      <p>Our AI analyzes your ingredients against SFDA restricted and prohibited substances lists, identifies potential allergens, and determines specific testing requirements based on your formulation.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Additional Details */}
              {step === 3 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <Checkbox
                        id="isImported"
                        checked={formData.isImported}
                        onCheckedChange={(checked) => updateFormData('isImported', checked)}
                      />
                      <div>
                        <Label htmlFor="isImported" className="font-medium cursor-pointer">
                          Imported Product
                        </Label>
                        <p className="text-sm text-gray-500">Product is manufactured outside Saudi Arabia</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <Checkbox
                        id="hasAnimalIngredients"
                        checked={formData.hasAnimalIngredients}
                        onCheckedChange={(checked) => updateFormData('hasAnimalIngredients', checked)}
                      />
                      <div>
                        <Label htmlFor="hasAnimalIngredients" className="font-medium cursor-pointer">
                          Contains Animal Ingredients
                        </Label>
                        <p className="text-sm text-gray-500">Any animal-derived components</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <Checkbox
                        id="isForChildren"
                        checked={formData.isForChildren}
                        onCheckedChange={(checked) => updateFormData('isForChildren', checked)}
                      />
                      <div>
                        <Label htmlFor="isForChildren" className="font-medium cursor-pointer">
                          For Children Under 3
                        </Label>
                        <p className="text-sm text-gray-500">Product intended for infants/children</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <Checkbox
                        id="isForSensitiveArea"
                        checked={formData.isForSensitiveArea}
                        onCheckedChange={(checked) => updateFormData('isForSensitiveArea', checked)}
                      />
                      <div>
                        <Label htmlFor="isForSensitiveArea" className="font-medium cursor-pointer">
                          For Sensitive Areas
                        </Label>
                        <p className="text-sm text-gray-500">Eye area, mucous membranes, etc.</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <Checkbox
                        id="containsPreservatives"
                        checked={formData.containsPreservatives}
                        onCheckedChange={(checked) => updateFormData('containsPreservatives', checked)}
                      />
                      <div>
                        <Label htmlFor="containsPreservatives" className="font-medium cursor-pointer">
                          Contains Preservatives
                        </Label>
                        <p className="text-sm text-gray-500">Parabens, phenoxyethanol, etc.</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <Checkbox
                        id="hasFragrance"
                        checked={formData.hasFragrance}
                        onCheckedChange={(checked) => updateFormData('hasFragrance', checked)}
                      />
                      <div>
                        <Label htmlFor="hasFragrance" className="font-medium cursor-pointer">
                          Contains Fragrance
                        </Label>
                        <p className="text-sm text-gray-500">Perfume, essential oils, fragrance blend</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>

            {/* Navigation Buttons */}
            <div className="px-6 pb-6 flex justify-between">
              {step > 1 ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  className="gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </Button>
              ) : (
                <div></div>
              )}

              {step < 3 ? (
                <Button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  disabled={!isStepValid()}
                  className="gap-2 bg-emerald-600 hover:bg-emerald-700"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  className="gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                >
                  <Sparkles className="w-4 h-4" />
                  Analyze Compliance
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </section>
  );
}
