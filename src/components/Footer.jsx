import React from 'react'
import { logo, facebook, instagram, linkedin, twitter } from '../assets'
import styles from '../style'

const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <img src={logo} alt='Mayur Sales Corporation' className='w-[100px] h-[30px] object-contain mr-4'/>
              <div>
                <h3 className="font-poppins font-bold text-xl text-white">
                  MAYUR SALES CORP.
                </h3>
                <p className="font-poppins font-medium text-sm text-dimWhite">
                  FRP Raw Materials Specialist
                </p>
              </div>
            </div>
            <p className="font-poppins font-normal text-[15px] text-dimWhite mb-6 max-w-md">
              Your trusted partner for high-quality FRP raw materials. We provide resin, hardener, pigments, brushes, and all essential materials for your industrial needs with unmatched quality and service.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-secondary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+917719074791" className="font-poppins font-medium text-[15px] text-white hover:text-secondary transition-colors">
                  +91 77190 74791
                </a>
              </div>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-secondary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:kotwal_gulab@rediffmail.com" className="font-poppins font-medium text-[15px] text-white hover:text-secondary transition-colors">
                  kotwal_gulab@rediffmail.com
                </a>
              </div>
              <div className="flex items-start">
                <svg className="w-5 h-5 text-secondary mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="font-poppins font-medium text-[15px] text-white">
                  Plot No. 364, Shop No. 3, Nanekarwadi<br />
                  Pune-Nashik Highway, Opp. Hotel Nilam Executive<br />
                  Chakan - 410 501, Maharashtra
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-bold text-[18px] text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="font-poppins font-normal text-[15px] text-dimWhite hover:text-secondary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="font-poppins font-normal text-[15px] text-dimWhite hover:text-secondary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#owner" className="font-poppins font-normal text-[15px] text-dimWhite hover:text-secondary transition-colors">
                  Our Owner
                </a>
              </li>
              <li>
                <a href="#products" className="font-poppins font-normal text-[15px] text-dimWhite hover:text-secondary transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="#contact" className="font-poppins font-normal text-[15px] text-dimWhite hover:text-secondary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-poppins font-bold text-[18px] text-white mb-6">
              Our Products
            </h4>
            <ul className="space-y-3">
              <li>
                <span className="font-poppins font-normal text-[15px] text-dimWhite">
                  Resin & Hardener
                </span>
              </li>
              <li>
                <span className="font-poppins font-normal text-[15px] text-dimWhite">
                  Pigments & Colorants
                </span>
              </li>
              <li>
                <span className="font-poppins font-normal text-[15px] text-dimWhite">
                  Brushes & Tools
                </span>
              </li>
              <li>
                <span className="font-poppins font-normal text-[15px] text-dimWhite">
                  Mat & Fabric
                </span>
              </li>
              <li>
                <span className="font-poppins font-normal text-[15px] text-dimWhite">
                  Accelerator
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Business Hours & Social Media */}
        <div className="mt-12 pt-8 border-t border-gray-600">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Business Hours */}
            <div>
              <h4 className="font-poppins font-bold text-[18px] text-white mb-4">
                Business Hours
              </h4>
              <div className="space-y-2">
                <p className="font-poppins font-normal text-[15px] text-dimWhite">
                  Monday - Saturday: 9:00 AM – 7:00 PM
                </p>
                <p className="font-poppins font-normal text-[15px] text-dimWhite">
                  Sunday: Closed
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-poppins font-bold text-[18px] text-white mb-4">
                Follow Us
              </h4>
              <div className="flex space-x-4">
                <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-secondary bg-opacity-20 rounded-full flex items-center justify-center hover:bg-secondary hover:bg-opacity-30 transition-all duration-300">
                  <img src={facebook} alt="Facebook" className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-secondary bg-opacity-20 rounded-full flex items-center justify-center hover:bg-secondary hover:bg-opacity-30 transition-all duration-300">
                  <img src={instagram} alt="Instagram" className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-secondary bg-opacity-20 rounded-full flex items-center justify-center hover:bg-secondary hover:bg-opacity-30 transition-all duration-300">
                  <img src={linkedin} alt="LinkedIn" className="w-5 h-5" />
                </a>
                <a href="https://www.twitter.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-secondary bg-opacity-20 rounded-full flex items-center justify-center hover:bg-secondary hover:bg-opacity-30 transition-all duration-300">
                  <img src={twitter} alt="Twitter" className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-primary bg-opacity-90 border-t border-gray-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-poppins font-normal text-[14px] text-dimWhite mb-2 md:mb-0">
              © 2025 Mayur Sales Corporation. All Rights Reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#privacy" className="font-poppins font-normal text-[14px] text-dimWhite hover:text-secondary transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="font-poppins font-normal text-[14px] text-dimWhite hover:text-secondary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer