import React from 'react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-green-200 text-green-950 p-8">
      <div className="container mx-auto text-center">
        <h2 className=" text-green-950 text-2xl font-bold mb-4">Contact Us</h2>
        <p className=" text-green-950mb-4">
          Have questions or want to learn more about our AI solutions?
        </p>
        <a
          href="mailto:info@ai-agriculture.com"
          className="bg-green-950 hover:bg-green-600 text-white font-semibold py-2 px-4 "
        >
          Get in Touch
        </a>
        <p className="mt-8 text-sm">&copy; 2025 AI in Agriculture. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
