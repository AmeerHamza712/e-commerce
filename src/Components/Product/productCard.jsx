import React from "react";
export function ProductCard({ data }) {
  return (
    <div className="">
      <div className="">
        <div>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 
          place-items-center pb-[20px] pt-[50px] gap-4
          md:grid-cols-4"
          >
            {data.map((value) => {
              return (
                <div
                  data-aos="fade-up"
                  data-aos-delay={value.aosDelay}
                  className="group mb-[20px]"
                >
                  {/** image Content */}
                  <div className="relative ">
                    <img
                      src={value.img}
                      alt=""
                      className="h-[180px] w-[260px] rounded-md object-cover"
                    />
                    {/** Hover Content */}
                    <div
                      className="hidden group-hover:flex absolute top-1/2 -translate-x-1/2  -translate-y-1/2  left-1/2
                 w-full h-full items-center justify-center  group-hover:backdrop-blur-md duration-200
   "
                    >
                      <button
                        className="bg-red-500 w-full rounded-full px-[10px] py-[10px] text-white font-semibold
                      z-[100000]
                    "
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>

                  {/** Text Content */}
                  <div className="flex flex-col items-start">
                    <p className="font-bold">{value.title}</p>
                    <p className="font-bold">${value.price}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
