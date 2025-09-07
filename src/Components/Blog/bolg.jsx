import React from "react";
import { Heading } from "../Shared/Heading";
import img1 from "../Hero/images/blog-1.jpg";
import img2 from "../Hero/images/blog-2.jpg";
import img3 from "../Hero/images/blog-3.jpg";
export function Blog() {
  const BlogData = [
    {
      title: "How to choose perfect ",
      subtitle:
        "minima facere deserunt vero illo betae eius dollor conseuentur",
      published: "June 20, 2025 by Alee",
      image: img1,
      aosDelay: "0",
    },
    {
      title: "How to choose perfect watch",
      subtitle:
        "minima facere deserunt vero illo betae eius dollor conseuentur",
      published: "June 20, 2025 by Alee",
      image: img2,
      aosDelay: "200",
    },
    {
      title: "How to choose perfect watch",
      subtitle:
        "minima facere deserunt vero illo betae eius dollor conseuentur",
      published: "June 20, 2025 by Alee",
      image: img3,
      aosDelay: "400",
    },
  ];
  return (
    <div className="p-[20px] mt-[50px]">
      <div class="max-w-[1170px] mx-auto">
        <Heading title="Recent News " subTitle="Explore Our Blogs" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {BlogData.map((data) => {
            return (
              <div data-aos="fade-up">
                {/**image Column */}
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={data.image}
                    alt=""
                    className="h-[220px] w-full object-cover rounded-2xl
                    hover:scale-105 duration-300
                    "
                  />
                </div>
                {/**Content Column */}
                <div className="space-y-2 flex flex-col items-start text-left">
                  <p className="text-xs text-gray-500 pt-[5px] dark:text-gray-400">
                    {data.published}
                  </p>
                  <p className="font-bold line-clamp-1">{data.title}</p>
                  <p className="line-clamp-2 text-gray-500 dark:text-gray-400">
                    {data.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
