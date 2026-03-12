import { 
  Brain, 
  Shield, 
  Clock, 
  FileCheck, 
  TrendingUp, 
  Globe,
  Zap,
  Lock
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Analysis',
    description: 'Our advanced algorithm analyzes your product against thousands of regulatory requirements to identify exactly which tests you need.',
    color: 'from-purple-500 to-indigo-600'
  },
  {
    icon: Shield,
    title: 'SFDA & SASO Compliant',
    description: 'Stay compliant with Saudi Food and Drug Authority and Saudi Standards Organization requirements.',
    color: 'from-emerald-500 to-teal-600'
  },
  {
    icon: Clock,
    title: 'Instant Results',
    description: 'Get your compliance assessment in seconds, not days. No waiting for manual review.',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    icon: FileCheck,
    title: 'Complete Documentation',
    description: 'Receive detailed reports with regulatory references, test requirements, and certificate guidance.',
    color: 'from-orange-500 to-amber-600'
  },
  {
    icon: TrendingUp,
    title: 'Cost Optimization',
    description: 'Get accurate cost estimates and timeline projections to plan your compliance budget effectively.',
    color: 'from-pink-500 to-rose-600'
  },
  {
    icon: Globe,
    title: 'Multi-Market Support',
    description: 'Assess compliance for Saudi Arabia, GCC countries, and international markets.',
    color: 'from-violet-500 to-purple-600'
  },
  {
    icon: Zap,
    title: 'Real-Time Updates',
    description: 'Our database is continuously updated with the latest regulatory changes and requirements.',
    color: 'from-yellow-500 to-orange-600'
  },
  {
    icon: Lock,
    title: 'Secure & Confidential',
    description: 'Your product formulations and data are protected with enterprise-grade security.',
    color: 'from-gray-500 to-slate-600'
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Our AI Compliance Advisor
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Built specifically for companies navigating Saudi Arabia's regulatory landscape, 
            our AI advisor saves time, reduces costs, and ensures compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-transparent hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
              10,000+
            </div>
            <div className="text-gray-600">Products Analyzed</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
              500+
            </div>
            <div className="text-gray-600">Regulatory Standards</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
              99.5%
            </div>
            <div className="text-gray-600">Accuracy Rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
              24h
            </div>
            <div className="text-gray-600">Average Turnaround</div>
          </div>
        </div>
      </div>
    </section>
  );
}
