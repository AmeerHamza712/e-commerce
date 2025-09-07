import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faMicrosoft,
  faSearchengin,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { DarkModde } from "../DarkMode";
import { faCheckCircle } from "@fortawesome/free-regular-svg-icons";
export function Navbar({ orderHandler }) {
  const MenuLinks = [
    {
      id: 1,
      links: "/",
      value: "Home",
    },
    {
      id: 2,
      links: "/about",
      value: "About",
    },
    {
      id: 1,
      links: "/gallery",
      value: "Gallery",
    },
  ];
  const SubMenuLinks = [
    {
      id: 1,
      links: "/#",
      name: "Shopping",
    },
    {
      id: 2,
      links: "/#",
      name: "Market",
    },
    {
      id: 1,
      links: "/#",
      name: "Add to Cart",
    },
  ];

  return (
    <div className="w-full dark:bg-gray-800 dark:text-white">
      <div className="max-w-[1170px] mx-auto px-[20px]">
        <nav className="flex justify-between items-center d">
          {/**logo */}
          <div className="flex gap-[10px] items-center justify-center">
            <a
              href="#"
              className="text-red-500 text-[25px] font-semibold tracking-widest"
            >
              ESHOP
            </a>
            {/**Nav Menu */}
            <div className="hidden sm:block">
              <ul className="flex gap-[2px] ">
                {MenuLinks.map((data, indes) => {
                  return (
                    <li>
                      <a
                        href={data.links}
                        className="px-4 inline-block font-semibold
                       hover:text-black text-gray-400
                      dark:hover:text-white duration-300
                      "
                      >
                        {data.value}
                      </a>
                    </li>
                  );
                })}
                <li className="relative group">
                  <a
                    href=""
                    className="flex  items-center gap-2 text-gray-400
                  hover:text-white font-semibold duration-1200
                  "
                  >
                    Quick Links
                    <span>
                      <FontAwesomeIcon
                        icon={faChevronDown}
                        className="group-hover:rotate-180"
                      />
                    </span>
                  </a>
                  <div
                    className="absolute z-[99999] hidden group-hover:block w-[200px]
                  rounded-md shadow-md bg-white dark:bg-gray-600 dark:text-white
                  "
                  >
                    <ul className="space-y-2">
                      {SubMenuLinks.map((data, index) => {
                        return (
                          <li className="hover:bg-red-300">
                            <a
                              href={data.links}
                              className="text-gray-400 hover:text-black
                            dark:hover:text-white duration-200 w-full
                            "
                            >
                              {data.name}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          {/**Navbar Right section */}
          <div className="flex items-center justify-center gap-4">
            {/* Search Bar section */}
            <div className="relative group hidden sm:block">
              <input
                type="text"
                placeholder="Search"
                name=""
                id=""
                className="search-bar "
              />
              <FontAwesomeIcon
                icon={faSearchengin}
                className="absolute top-1/2 right-3 -translate-y-1/2 group-hover:text-red-500  "
              />
            </div>
            {/* Shipping Card button */}
            <button className="relative p-3">
              <FontAwesomeIcon icon={faCartShopping} onClick={orderHandler} />

              <div
                className="absolute bg-red-600 text-white flex items-center
            top-[5px] right-0 text-xs
            justify-center w-4 h-4 rounded-full "
              >
                4
              </div>
            </button>
            {/**Dark and Light Mode Button */}
            <div>
              <DarkModde />
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
