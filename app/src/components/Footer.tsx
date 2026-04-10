import { Linkedin, Instagram, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#27272A]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold text-white mb-2">WOGOM</h3>
            <p className="text-[#71717A] text-sm mb-4">Clarity. Credit. Growth.</p>
            <p className="text-[#71717A] text-xs">
              © {new Date().getFullYear()} WOGOM. All rights reserved.
            </p>
          </div>

          {/* Products Column */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Products
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#system" className="text-[#71717A] hover:text-accent-blue text-sm transition-colors">
                  WOGOM Marketplace
                </a>
              </li>
              <li>
                <a href="#system" className="text-[#71717A] hover:text-accent-blue text-sm transition-colors">
                  WoFi
                </a>
              </li>
              <li>
                <a href="#system" className="text-[#71717A] hover:text-accent-blue text-sm transition-colors">
                  Brandverse
                </a>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-[#71717A] hover:text-accent-blue text-sm transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-[#71717A] hover:text-accent-blue text-sm transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-[#71717A] hover:text-accent-blue text-sm transition-colors">
                  Press
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="mailto:hello@wogom.com" 
                  className="text-[#71717A] hover:text-accent-blue text-sm transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  hello@wogom.com
                </a>
              </li>
              <li className="flex gap-4">
                <a 
                  href="#" 
                  className="text-[#71717A] hover:text-accent-blue transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="text-[#71717A] hover:text-accent-blue transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#27272A] flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-6">
            <a href="#" className="text-[#71717A] hover:text-accent-blue text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#71717A] hover:text-accent-blue text-xs transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
