import React from "react";
import image4 from "../Hero/images/earphone.png";
import image5 from "../Hero/images/watch.png";
import image6 from "../Hero/images/macbook.png";
export function Category() {
  return (
    <div className="w-full py-5">
      <div className="max-w-[480px] lg:max-w-[1170px] sm:max-w-[800px] mx-auto ">
        <div className="grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/**Column 1  */}
          <div
            className="py-4  pl-5 bg-gradient-to-br from-black/90 to-black/70
              h-[300px] flex items-end text-white rounded-3xl relative"
          >
            <div className="mb-[50px] ">
              <div className=" text-left">
                <p className="text-gray-400">Enjoy</p>
                <p className="text-2xl font-semibold">With</p>
                <p
                  className="text-4xl xl:text-5xl font-bold
                opacity-20
                "
                >
                  Earphone
                </p>
              </div>
            </div>

            <img
              src={image4}
              alt="earphone"
              className="w-[250px] absolute bottom-0 right-0"
            />
          </div>

          {/**Column 2  */}

          <div
            className="py-4  pl-5 bg-gradient-to-br from-green-500/90 to-green-500/70
              h-[300px] flex items-end text-white rounded-3xl relative"
          >
            <div className="mb-[50px] ">
              <div className=" text-left">
                <p className="text-gray-400">Enjoy</p>
                <p className="text-2xl font-semibold">With</p>
                <p
                  className="text-4xl xl:text-5xl font-bold
                opacity-20
                "
                >
                  MacBook
                </p>
              </div>
            </div>

            <img
              src={image5}
              alt="earphone"
              className="w-[350px] right-0 absolute sm:-translate-y-1/3 "
            />
          </div>

          {/**Column 3  */}
          <div
            className="col-span-1 sm:col-span-2 py-4 pl-5 bg-gradient-to-br from-red-600/90 to-red-600/80
              h-[300px] flex items-end text-white rounded-3xl relative"
          >
            <div className="mb-[50px]">
              <div className=" text-left">
                <p className="text-gray-400">Enjoy</p>
                <p className="text-2xl font-semibold">With</p>
                <p
                  className=" text-4xl xl:text-5xl font-bold
                opacity-20
                "
                >
                  Earphone
                </p>
              </div>
            </div>

            <img
              src={image6}
              alt="earphone"
              className="
              
              w-[250px] absolute right-0 top-1/2 -translate-y-1/2"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
