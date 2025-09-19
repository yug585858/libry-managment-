
import React from "react";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaTwitter } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-10 pb-4 mt-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Useful Links */}
          <div>
            <h5 className="font-bold mb-3 text-primary">Useful Links</h5>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-primary transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition">Services</a></li>
              <li><a href="#" className="hover:text-primary transition">Gallery</a></li>
              <li><a href="#" className="hover:text-primary transition">Testimonials</a></li>
            </ul>
          </div>
          {/* Pages */}
          <div>
            <h5 className="font-bold mb-3 text-primary">Pages</h5>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li><a href="#" className="hover:text-primary transition">Home</a></li>
              <li><a href="#" className="hover:text-primary transition">About</a></li>
              <li><a href="#" className="hover:text-primary transition">Videos</a></li>
              <li><a href="#" className="hover:text-primary transition">Contact Us</a></li>
            </ul>
          </div>
          {/* Contact */}
          <div>
            <h5 className="font-bold mb-3 text-primary">Contact</h5>
            <p className="text-gray-600 text-sm mb-1">+91 1111111111</p>
            <p className="text-gray-600 text-sm">sample@example.com</p>
          </div>
          {/* Social Media */}
          <div>
            <h5 className="font-bold mb-3 text-primary">Connect</h5>
            <div className="flex gap-3 mt-2">
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-primary text-white rounded-full hover:bg-primary-dark transition"><FaFacebookF /></a>
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-primary text-white rounded-full hover:bg-primary-dark transition"><FaLinkedinIn /></a>
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-primary text-white rounded-full hover:bg-primary-dark transition"><FaInstagram /></a>
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-primary text-white rounded-full hover:bg-primary-dark transition"><FaTwitter /></a>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-gray-100 pt-4">
          <p className="text-gray-500 text-xs">© 2025 Library. All Rights Reserved.</p>
          <div className="flex flex-wrap gap-2 text-xs text-gray-400 mt-2 md:mt-0">
            <span>English</span>
            <span>हिंदी</span>
            <span>मराठी</span>
            <span>বাংলা</span>
            <span>தமிழ்</span>
            <span>ગુજરાતી</span>
            <span>ಕನ್ನಡ</span>
            <span>മലയാളം</span>
            <span>తెలుగు</span>
            <span>ਪੰਜਾਬੀ</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
