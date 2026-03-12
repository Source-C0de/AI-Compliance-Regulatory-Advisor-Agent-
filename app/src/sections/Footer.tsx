import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Twitter,
  ExternalLink,
  Shield,
  Award,
  CheckCircle
} from 'lucide-react';

const quickLinks = [
  { name: 'About GreenLab', href: '#' },
  { name: 'Our Services', href: '#' },
  { name: 'Accreditations', href: '#' },
  { name: 'Careers', href: '#' },
  { name: 'Contact Us', href: '#contact' },
];

const services = [
  { name: 'Food Testing', href: '#' },
  { name: 'Cosmetics Testing', href: '#' },
  { name: 'Pharmaceutical Testing', href: '#' },
  { name: 'Water Analysis', href: '#' },
  { name: 'Microbiological Testing', href: '#' },
];

const resources = [
  { name: 'SFDA Guidelines', href: 'https://www.sfda.gov.sa' },
  { name: 'SABER Platform', href: 'https://saber.sa' },
  { name: 'SASO Standards', href: 'https://www.saso.gov.sa' },
  { name: 'ISO 17025', href: '#' },
  { name: 'FAQs', href: '#' },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">GL</span>
              </div>
              <span className="text-xl font-bold">GreenLab</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm">
              Leading laboratory and technical consulting company in Saudi Arabia, 
              providing comprehensive testing services under ISO/IEC 17025 and SFDA supervision.
            </p>
            
            {/* Accreditations */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>SFDA Approved Laboratory</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <Award className="w-4 h-4 text-emerald-400" />
                <span>ISO/IEC 17025:2017 Accredited</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>SASO Recognized Testing Body</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-400 hover:text-emerald-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a 
                    href={service.href}
                    className="text-gray-400 hover:text-emerald-400 transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Resources</h3>
            <ul className="space-y-3">
              {resources.map((resource) => (
                <li key={resource.name}>
                  <a 
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-emerald-400 transition-colors inline-flex items-center gap-1"
                  >
                    {resource.name}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Address</p>
                <p className="text-gray-300">Riyadh, Kingdom of Saudi Arabia</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="text-gray-300">+966 11 XXX XXXX</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-gray-300">info@greenlab.com.sa</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} GreenLab. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-500 hover:text-emerald-400 transition-colors text-sm">
                Terms of Service
              </a>
              <div className="flex items-center gap-3">
                <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-emerald-400 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
