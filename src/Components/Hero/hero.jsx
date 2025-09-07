import React from "react";
import Slider from "react-slick";
import image1 from "../Hero/images/headphone.png";
import image2 from "../Hero/images/macbook.png";
import image3 from "../Hero/images/vr.png";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
export function HeroSection() {
  var settings = {
    dots: true,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };
  const HeroData = [
    {
      id: 1,
      img: image1,
      subtitle: "Beats Solo",
      title: "Wireless",
      title2: "Headphone",
      description:
        "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Assumenda, cupiditate.",
    },
    {
      id: 2,
      img: image2,
      subtitle: "Beats Solo",
      title: "Wireless",
      title2: "Virtual",
      description:
        "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Assumenda, cupiditate.",
    },
    {
      id: 3,
      img: image3,
      subtitle: "Beats Solo",
      title: "Branded",
      title2: "Laptops",
      description:
        "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Assumenda, cupiditate.",
    },
  ];
  return (
    <div className="w-full">
      <div
        className="max-w-[480px] overflow-hidden min-h-[450px] flex justify-center items-center
        rounded-3xl sm:min-h-[500px]  sm:max-w-[800px] lg:max-w-[1170px] mx-auto
      hero-bg-color 
      "
      >
        <div className="w-full [pb-0]">
          <Slider {...settings}>
            {HeroData.map((data, index) => {
              return (
                <div key={index}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 overflow-hidden ">
                    {/**Content Section */}
                    <div
                      className="flex flex-col pl-[50px] justify-center
                     gap-2  order-2 sm:order-1 items-start
                    sm:text-left relative z-10  lg:text-left
                    "
                    >
                      <h1
                        data-aos="zoom-out"
                        data-aos-duration="500"
                        data-aos-once="true"
                        className="text text-xl font-bold"
                      >
                        {data.subtitle}
                      </h1>
                      <h2
                        data-aos="zoom-out"
                        data-aos-duration="500"
                        data-aos-once="true"
                        className="text-3xl sm:text-4xl lg:text-left lg:text-5xl font-bold"
                      >
                        {data.title}
                      </h2>
                      <h3
                        data-aos="zoom-out"
                        data-aos-duration="500"
                        data-aos-once="true"
                        className="text-5xl sm:text-6xl lg:text-7xl font-bold
                      dark:text-white  text-white uppercase dark:opacity-[0.05]
                      "
                      >
                        {data.title2}
                      </h3>
                      <div
                        data-aos="fade-up"
                        data-aos-offset="0"
                        data-aos-duration="500"
                        data-aos-delay="300"
                      >
                        <button
                          className="px-[20px] py-[8px] rounded-full
                        bg-red-500 text-white mt-[30px]
                        "
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                    {/** Image Section */}
                    <div className="order-1 sm:order-2">
                      <div data-aos="zoom-in" data-aos-once="true">
                        <img
                          src={data.img}
                          alt=""
                          className="w-[300px] h-[300px] sm:h-[450px] 
                          sm:scale-105 lg:scale-110 object-contain relative z-[555]
                          mx-auto drop-shadow-[-8px_4px_6px_rgba(0,0,0,0.4)]
                          "
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Slider>
        </div>
      </div>
    </div>
  );
}
