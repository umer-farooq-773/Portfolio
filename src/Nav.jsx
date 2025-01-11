import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <div>
      <nav className="border-gray-200 bg-gray-900">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <div>
            <a
              href="https://flowbite.com/"
              className="flex items-center space-x-3 rtl:space-x-reverse"
            >
              <img
                src="https://flowbite.com/docs/images/logo.svg"
                className="h-8"
                alt="Flowbite Logo"
              />
              <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
                Umer Farooq
              </span>
            </a>
          </div>
          {/* Hamburger button for mobile */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white p-2 rounded-md focus:outline-none"
            >
              <span className="sr-only">Open menu</span>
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
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </button>
          </div>
          <div className="w-full md:w-auto md:block" data-aos="fade-right" data-aos-once="true">
            <ul
              className={`font-medium flex flex-col p-4 md:p-0 mt-4 border text-white border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700 ${
                isOpen ? "" : "hidden"
              } md:flex`}
            >
              <li>
                <Link
                  to="/"
                  className="block py-2 px-3 text-white hover:text-fuchsia-700 hover:decoration-2 hover:underline md:underline-offset-auto duration-500 delay-100 bg-purp rounded md:bg-transparent md:p-0"
                  aria-current="page"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="block py-2 px-3 text-white hover:text-fuchsia-700 hover:decoration-2 hover:underline md:underline-offset-auto duration-500 delay-100 bg-purp rounded md:bg-transparent md:p-0"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/skill"
                  className="block py-2 px-3 text-white hover:text-fuchsia-700 hover:decoration-2 hover:underline md:underline-offset-auto duration-500 delay-100 bg-purp rounded md:bg-transparent md:p-0"
                >
                  Skills
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="block py-2 px-3 text-white hover:text-fuchsia-700 hover:decoration-2 hover:underline md:underline-offset-auto duration-500 delay-100 bg-purp rounded md:bg-transparent md:p-0"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
