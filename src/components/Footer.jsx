import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGem } from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-teal-900 to-teal-700 text-white py-4 mt-10">
      <div className="max-w-7xl mx-auto px-4 text-center text-sm md:text-base flex justify-center items-center space-x-2">
        <FontAwesomeIcon icon={faGem} className="text-orange-400" />
        <span>© 2025 MyBrand. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
