import React from 'react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-white border-t border-gray-100 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-xl font-semibold text-gray-900 mb-1">IELTS Pro</h3>
            <p className="text-gray-500">Your partner in IELTS success.</p>
          </div>
          <div className="flex flex-row items-center space-x-6 mb-6 md:mb-0">
            <a href="#home" className="text-gray-600 hover:text-indigo-600">Home</a>
            <a href="#features" className="text-gray-600 hover:text-indigo-600">Features</a>
            <a href="#testimonials" className="text-gray-600 hover:text-indigo-600">Testimonials</a>
          </div>
          <div className="text-sm text-gray-500">
            <p>Email: <a href="mailto:info@ieltspro.com" className="text-indigo-600 hover:underline">info@ieltspro.com</a></p>
            <p>Phone: +1 (123) 456-7890</p>
          </div>
        </div>
        <div className="mt-8 text-center text-gray-400">
          <p>&copy; 2025 IELTS Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;