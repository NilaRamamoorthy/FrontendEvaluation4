import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGem } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-gradient-to-r from-teal-900 to-teal-700 shadow-md fixed w-full z-10">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center py-4">
        {/* Logo with FontAwesome Icon */}
        <div className="flex items-center text-white font-bold text-xl space-x-2">
          <FontAwesomeIcon icon={faGem} className="text-orange-400" />
          <span>MyBrand</span>
        </div>

        {/* Desktop Links */}
      {/* Desktop Links */}
<ul className="hidden md:flex space-x-8">
  {links.map((link) => (
    <li key={link.name} className="group"> {/* Add group here */}
      <Link
        to={link.path}
        className={`cursor-pointer relative text-white font-medium transition-colors duration-300
          ${location.pathname === link.path ? "text-yellow-400 font-semibold" : "hover:text-yellow-300"}
        `}
      >
        {link.name}
        <span
          className={`absolute left-0 -bottom-1 h-0.5 bg-yellow-400 transition-all duration-300
            ${location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"}
          `}
        ></span>
      </Link>
    </li>
  ))}
</ul>


        {/* Mobile Menu */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {isOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <ul
        className={`md:hidden bg-gradient-to-r from-green-700 to-green-500 overflow-hidden transition-max-height duration-500 ease-in-out ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        {links.map((link, index) => (
          <li
            key={link.name}
            className={`cursor-pointer text-white py-3 px-6 border-b border-green-600 transition-all duration-300
              ${location.pathname === link.path ? "text-yellow-400 font-semibold" : "hover:text-yellow-300"}
              ${isOpen ? `animate-slide-in` : ""}
            `}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <Link
              to={link.path}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
