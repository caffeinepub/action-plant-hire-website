import { Phone, Mail, Globe, MapPin } from 'lucide-react';
import { SiFacebook, SiInstagram } from 'react-icons/si';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'action-plant-hire'
  );

  return (
    <footer className="bg-cat-black text-white border-t-4 border-cat-yellow">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <img src="/assets/Action.png" alt="Action Plant Hire" className="h-16 w-auto mb-4" />
            <h3 className="text-xl font-bold text-cat-yellow mb-2">Action Plant Hire Pty Ltd</h3>
            <p className="text-gray-300 text-sm mb-4">
              Brisbane's Leading Bob Cat, Excavator & Skid Loader Hire Company
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-cat-yellow hover:text-cat-orange transition-colors duration-300"
                aria-label="Facebook"
              >
                <SiFacebook className="h-6 w-6" />
              </a>
              <a
                href="#"
                className="text-cat-yellow hover:text-cat-orange transition-colors duration-300"
                aria-label="Instagram"
              >
                <SiInstagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-bold text-cat-yellow mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="tel:0408721114"
                className="flex items-center text-gray-300 hover:text-cat-yellow transition-colors duration-300"
              >
                <Phone className="h-5 w-5 mr-3 text-cat-yellow" />
                <span>Mobile: 0408 721 114</span>
              </a>
              <a
                href="tel:0732778955"
                className="flex items-center text-gray-300 hover:text-cat-yellow transition-colors duration-300"
              >
                <Phone className="h-5 w-5 mr-3 text-cat-yellow" />
                <span>Landline: 07-3277-8955</span>
              </a>
              <a
                href="mailto:laurence@actionmachineryhire.com.au"
                className="flex items-center text-gray-300 hover:text-cat-yellow transition-colors duration-300"
              >
                <Mail className="h-5 w-5 mr-3 text-cat-yellow" />
                <span className="break-all">laurence@actionmachineryhire.com.au</span>
              </a>
              <a
                href="https://www.actionplanthire.com.au"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-gray-300 hover:text-cat-yellow transition-colors duration-300"
              >
                <Globe className="h-5 w-5 mr-3 text-cat-yellow" />
                <span>www.actionplanthire.com.au</span>
              </a>
            </div>
          </div>

          {/* Service Area */}
          <div>
            <h4 className="text-lg font-bold text-cat-yellow mb-4">Service Area</h4>
            <div className="flex items-start text-gray-300">
              <MapPin className="h-5 w-5 mr-3 text-cat-yellow mt-1 flex-shrink-0" />
              <div>
                <p className="font-semibold">Brisbane & Surrounding Areas</p>
                <p className="text-sm mt-2">
                  Servicing all Brisbane suburbs including Sunnybank Hills and surrounding regions
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Action Plant Hire Pty Ltd. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Built with <span className="text-cat-yellow">❤</span> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cat-yellow hover:text-cat-orange transition-colors duration-300 font-semibold"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
