import React from "react";

export function Heading({ title, subTitle }) {
  return (
    <div className="flex flex-col items-center justify-center pb-[50px]">
      <h1 className="font-bold text-4xl">{title}</h1>
      <p className="text-xs text-gray-600">{subTitle}</p>
    </div>
  );
}
