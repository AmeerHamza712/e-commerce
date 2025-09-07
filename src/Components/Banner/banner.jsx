import React from "react";

export function Banner({ data }) {
  return (
    <div className="min-h-[300px]  flex items-center justify-center py-[30px] mb-[30px]">
      <div className="container bg-red-600 max-w-[1170px] rounded-[30px] ">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-center  ">
          {/**first Column */}
          <div className="p-6 sm:p-8  text-white text-left ">
            <p data-aos="slide-right" className="text-sm">
              {data.discount}
            </p>
            <h1
              data-aos="zoom-out"
              className="text-4xl lg:text-7xl uppercase font-bold"
            >
              {data.title}
            </h1>
            <p data-aos="fade-up" className="text-sm">
              {data.date}
            </p>
          </div>
          {/**second Column */}
          <div data-aos="zoom-in" className="h-full flex flex-col items-center">
            <img
              src={data.image}
              alt=""
              className="scale-125 
            w-[250px] md:w-[350px] mx-auto drop-shadow-2xl object-cover
            "
            />
          </div>
          {/**third Column */}
          <div
            className="flex flex-col items-start
          gap-4 p-6 sm:p-8 text-left justify-center
           text-white"
          >
            <p data-aos="zoom-out" className="font-bold text-md">
              {data.title2}
            </p>
            <h1 data-aos="fade-up" className="text-3xl sm:text-4xl font-bold">
              {data.title3}
            </h1>
            <p data-aos="fade-up">{data.title4}</p>
            <button
              data-aos="fade-up"
              className="bg-gray-300 text-red-500 px-[30px] py-[7px] rounded-full"
            >
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
