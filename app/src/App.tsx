import { useState, useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import HeroSection from '@/sections/HeroSection';
import ComplianceForm from '@/sections/ComplianceForm';
import AnalysisResults from '@/sections/AnalysisResults';
import FeaturesSection from '@/sections/FeaturesSection';
import RegulationsSection from '@/sections/RegulationsSection';
import Footer from '@/sections/Footer';
import ChatWidget from '@/sections/ChatWidget';
import type { ProductFormData, ComplianceResult, AnalysisProgress } from '@/types';
import { analyzeProduct } from '@/lib/api';

function App() {
  const [currentStep, setCurrentStep] = useState<'form' | 'analyzing' | 'results'>('form');
  const [result, setResult] = useState<ComplianceResult | null>(null);
  const [progress, setProgress] = useState<AnalysisProgress | null>(null);
  const [isBackendConnected, setIsBackendConnected] = useState<boolean | null>(null);

  // Check backend health on mount
  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'}/health`);
        if (response.ok) {
          setIsBackendConnected(true);
        } else {
          setIsBackendConnected(false);
        }
      } catch {
        setIsBackendConnected(false);
      }
    };
    checkHealth();
  }, []);

  const handleFormSubmit = async (data: ProductFormData) => {
    setCurrentStep('analyzing');
    setProgress({
      status: 'started',
      currentStep: 'Initializing Analysis',
      progress: 0,
      message: 'Starting compliance analysis...'
    });

    try {
      // Simulate progress updates
      const progressSteps = [
        { step: 'Initializing Analysis', progress: 5 },
        { step: 'Analyzing Product Category', progress: 15 },
        { step: 'Analyzing Ingredients', progress: 35 },
        { step: 'Determining Certificate Requirements', progress: 55 },
        { step: 'Assessing Risk Level', progress: 70 },
        { step: 'Compiling Final Results', progress: 90 },
      ];

      for (const step of progressSteps) {
        setProgress({
          status: 'analyzing',
          currentStep: step.step,
          progress: step.progress,
          message: `Processing: ${step.step}...`
        });
        await new Promise(resolve => setTimeout(resolve, 400));
      }

      // Call the actual API
      const analysisResult = await analyzeProduct(data);
      setResult(analysisResult);
      
      setProgress({
        status: 'completed',
        currentStep: 'Analysis Complete',
        progress: 100,
        message: 'Analysis completed successfully!'
      });

      setCurrentStep('results');
    } catch (err) {
      console.error('Analysis failed:', err);
      setProgress({
        status: 'error',
        currentStep: 'Error',
        progress: 0,
        message: err instanceof Error ? err.message : 'Analysis failed'
      });
      setCurrentStep('form');
    }
  };

  const handleReset = () => {
    setCurrentStep('form');
    setResult(null);
    setProgress(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Toaster position="top-center" />
      
      {/* Backend Status Banner */}
      {isBackendConnected === false && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm text-amber-800">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            Backend connection unavailable. Using fallback mode.
          </div>
        </div>
      )}
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">GL</span>
              </div>
              <span className="font-semibold text-gray-900">GreenLab</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm text-gray-600 hover:text-emerald-600 transition-colors">Features</a>
              <a href="#regulations" className="text-sm text-gray-600 hover:text-emerald-600 transition-colors">Regulations</a>
              <a href="#contact" className="text-sm text-gray-600 hover:text-emerald-600 transition-colors">Contact</a>
            </nav>
            <div className="flex items-center gap-2">
              <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full font-medium">
                SFDA Approved
              </span>
              <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full font-medium">
                ISO 17025
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {currentStep === 'form' && (
          <>
            <HeroSection />
            <ComplianceForm onSubmit={handleFormSubmit} />
            <FeaturesSection />
            <RegulationsSection />
          </>
        )}
        
        {currentStep === 'analyzing' && (
          <div className="min-h-[80vh] flex items-center justify-center">
            <div className="text-center max-w-md mx-auto px-4">
              <div className="relative w-24 h-24 mx-auto mb-8">
                <div className="absolute inset-0 border-4 border-emerald-100 rounded-full"></div>
                <div 
                  className="absolute inset-0 border-4 border-emerald-500 rounded-full border-t-transparent animate-spin"
                  style={{ animationDuration: '1s' }}
                ></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-10 h-10 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Analyzing Your Product</h2>
              <p className="text-gray-600 mb-6">
                {progress?.message || 'Processing your compliance requirements...'}
              </p>
              
              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div 
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress?.progress || 0}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-500">{progress?.progress || 0}% Complete</p>
              
              {/* Analysis Steps */}
              <div className="mt-8 flex flex-wrap justify-center gap-2">
                {['SFDA', 'SASO', 'ISO 17025'].map((framework, i) => (
                  <span 
                    key={framework}
                    className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                      (progress?.progress || 0) > (i + 1) * 25
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {framework}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {currentStep === 'results' && result && (
          <AnalysisResults result={result} onReset={handleReset} />
        )}
      </main>

      {/* Chat Widget */}
      <ChatWidget />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
