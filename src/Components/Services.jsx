import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCarSide,
  faCartShopping,
  faHeadphonesAlt,
  faWallet,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";
export function Service() {
  const ServicesData = [
    {
      id: 1,
      icon: (
        <FontAwesomeIcon
          icon={faCarSide}
          className="text-xl  md:text-4xl text-red-600"
        />
      ),
      title: "Free Shipping",
      description: "Free Shipping on All Order",
    },
    {
      id: 1,
      icon: (
        <FontAwesomeIcon
          icon={faCheckCircle}
          className="text-xl  md:text-4xl text-red-600"
        />
      ),
      title: "Free Shipping",
      description: "Free Shipping on All Order",
    },
    {
      id: 1,
      icon: (
        <FontAwesomeIcon
          icon={faHeadphonesAlt}
          className="text-xl   md:text-4xl text-red-600"
        />
      ),
      title: "Free Shipping",
      description: "Free Shipping on All Order",
    },
    {
      id: 1,
      icon: (
        <FontAwesomeIcon
          icon={faWallet}
          className="text-xl   md:text-4xl text-red-600"
        />
      ),
      title: "Free Shipping",
      description: "Free Shipping on All Order",
    },
  ];
  return (
    <div className="w-full py-[50px]">
      <div className="max-w-[480px] lg:max-w-[1170px] sm:max-w-[800px] mx-auto  ">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 items-center">
          {ServicesData.map((data) => {
            return (
              <div className="flex  gap-[10px] items-center justify-center ">
                <span>{data.icon}</span>
                <div className=" flex flex-col items-start">
                  <p className="text-black font-bold text-md">{data.title}</p>
                  <h2 className="text-sm">{data.description}</h2>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
