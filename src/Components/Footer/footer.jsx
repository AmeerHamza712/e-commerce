import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationArrow,
  faMobileAlt,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faInstagram,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
export function Footer() {
  const Links = [
    {
      link: "/",
      val: "Home",
    },
    {
      link: "/about",
      val: "About",
    },
    {
      link: "/contact",
      val: "Contact",
    },
    {
      link: "/blogs",
      val: "Blogs",
    },
  ];
  const QuickLinks = [
    {
      link: "/",
      val: "Home",
    },
    {
      link: "/about",
      val: "About",
    },
    {
      link: "/contact",
      val: "Contact",
    },
    {
      link: "/blogs",
      val: "Blogs",
    },
  ];
  return (
    <div>
      <div className="max-w-[1170px] mx-auto">
        <div className="grid  grid-cols-1 md:grid-cols-3">
          {/** Column 1 */}
          <div
            className="py-8 px-4 text-left
            space-y-3
          "
          >
            <a
              href="#"
              className="text-red-500 text-[25px] font-semibold tracking-widest"
            >
              ESHOP
            </a>
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vero
            </p>
            <h1>Made with by Codding Journey</h1>
            <a
              href=""
              className="px-[20px] py-[8px] bg-red-500
              rounded-full inline-block
              text-white"
            >
              Visit our Youtube Channel
            </a>
          </div>
          {/** Column 2*/}
          <div className="col-span-2 grid grid-cols-2 sm:grid-cols-3">
            <div className="py-8 px-4">
              <h1 className="font-bold text-2xl">Important Links</h1>
              <ul className="space-y-3">
                {Links.map((data) => {
                  return (
                    <li
                      href={data.link}
                      className="text-gray-400
                    hover:text-black duration-700
                    cursor-pointer dark:hover:text-white
                    "
                    >
                      {data.val}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="py-8 px-4">
              <h1 className="font-bold text-2xl">Important Links</h1>
              <ul className="space-y-3">
                {QuickLinks.map((data) => {
                  return (
                    <li
                      href={data.link}
                      className="text-gray-400
                    hover:text-black duration-700
                    cursor-pointer dark:hover:text-white
                    "
                    >
                      {data.val}
                    </li>
                  );
                })}
              </ul>
            </div>
            {/** Address 3 */}
            <div className=" py-8 px-4 col-span-2 sm:col-auto">
              <div className="space-y-4">
                <h1 className="font-bold text-2xl">Address</h1>
                <div className="flex items-center gap-3 justify-center">
                  <FontAwesomeIcon icon={faLocationArrow} />
                  <p>Sargodha ,Pakistan </p>
                </div>
                <div className="flex  items-center gap-3 justify-center">
                  <FontAwesomeIcon icon={faMobileAlt} />
                  <p>+03057971881</p>
                </div>
                <div className="flex gap-3 items-center justify-center">
                  <a
                    href=""
                    className="text-3xl hover:text-red-700 duration-400"
                  >
                    <FontAwesomeIcon icon={faInstagram} />
                  </a>
                  <a
                    href=""
                    className="text-3xl hover:text-red-700 duration-400"
                  >
                    <FontAwesomeIcon icon={faFacebook} />
                  </a>
                  <a
                    href=""
                    className="text-3xl hover:text-red-700 duration-400"
                  >
                    <FontAwesomeIcon icon={faLinkedin} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
