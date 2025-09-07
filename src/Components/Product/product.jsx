import React from "react";
import { Heading } from "../Shared/Heading";
import { ProductCard } from "./productCard";
import p1 from "../Hero/images/p1.jpg";
import p2 from "../Hero/images/p-2.jpg";
import p3 from "../Hero/images/p-3.jpg";
import p4 from "../Hero/images/p-4.jpg";
import p5 from "../Hero/images/p-5.jpg";
import p6 from "../Hero/images/p-4.jpg";
import p7 from "../Hero/images/p-7.jpg";
import p8 from "../Hero/images/p-7.jpg";
export function Product() {
  const productData = [
    {
      id: 1,
      img: p1,
      title: "Boat Headphone",
      price: "200",
      aosDelay: "0",
    },
    {
      id: 2,
      img: p2,
      title: "Boat Headphone",
      price: "200",
      aosDelay: "200",
    },
    {
      id: 3,
      img: p3,
      title: "Boat Headphone",
      price: "200",
      aosDelay: "400",
    },
    {
      id: 4,
      img: p4,
      title: "Boat Headphone",
      price: "200",
      aosDelay: "600",
    },
  ];
  const productData2 = [
    {
      id: 5,
      img: p5,
      title: "Boat Headphone",
      price: "200",
      aosDelay: "1200",
    },
    {
      id: 6,
      img: p6,
      title: "Boat Headphone",
      price: "200",
      aosDelay: "1400",
    },
    {
      id: 7,
      img: p7,
      title: "Boat Headphone",
      price: "200",
      aosDelay: "1600",
    },
    {
      id: 8,
      img: p8,
      title: " Headphone",
      price: "200",
      aosDelay: "1800",
    },
  ];
  return (
    <div className="w-full">
      <div className="max-w-[1170px] mx-auto p-[20px]">
        <Heading title="Our Product" subTitle="Explore Our Product" />

        <ProductCard data={productData} />
        <ProductCard data={productData2} />
      </div>
    </div>
  );
}
