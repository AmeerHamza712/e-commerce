import React from "react";

export function Bannering2({ data }) {
  return (
    <div className="min-h-[300px]  flex items-center justify-center py-[30px] mb-[30px]">
      <div className="container bg-green-500 max-w-[1170px] rounded-[30px] ">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-center  ">
          {/**first Column */}
          <div className="p-6 sm:p-8  text-white text-left ">
            <p className="text-sm">{data.discount}</p>
            <h1 className="text-4xl lg:text-7xl uppercase font-bold">
              {data.title}
            </h1>
            <p className="text-sm">{data.date}</p>
          </div>
          {/**second Column */}
          <div className="h-full flex flex-col items-center">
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
            <p className="font-bold text-md">{data.title2}</p>
            <h1 className="text-3xl sm:text-4xl font-bold">{data.title3}</h1>
            <p>{data.title4}</p>
            <button className="bg-gray-300 text-green-500 px-[30px] py-[7px] rounded-full">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
