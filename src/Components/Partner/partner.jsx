import React from "react";
import b1 from "../Hero/images/br-1.png";
import b2 from "../Hero/images/br-2.png";
import b3 from "../Hero/images/br-3.png";
import b4 from "../Hero/images/br-4.png";
import b5 from "../Hero/images/br-5.png";
export function Partner() {
  return (
    <div className="py-5 hidden md:block bg-gray-200 dark:bg-white/20">
      <div className="max-w-[1170px] mx-auto">
        <div
          data-aos="zoom-out"
          className="grid md:grid-cols-5 
        place-items-center opacity-50
        "
        >
          <img src={b1} alt="" className="w-[80px] " />
          <img src={b2} alt="" className="w-[80px]" />
          <img src={b3} alt="" className="w-[80px]" />
          <img src={b4} alt="" className="w-[80px]" />
          <img src={b5} alt="" className="w-[80px]" />
        </div>
      </div>
    </div>
  );
}
