import React from "react";

const Contact = () => {
  return (
    <div className="pt-20 px-6 md:px-12 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Contact Us</h1>
      <p className="text-gray-700 text-lg mb-4">
        Get in touch via email or phone:
      </p>
      <ul className="text-gray-700 space-y-1">
        <li>Email: contact@mywebsite.com</li>
        <li>Phone: +1 234 567 8900</li>
      </ul>
    </div>
  );
};

export default Contact;
