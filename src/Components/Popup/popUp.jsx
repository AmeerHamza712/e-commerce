import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCross } from "@fortawesome/free-solid-svg-icons";
export function PopUp({ orderPopup, setOrderPopUp }) {
  return (
    <>
      {orderPopup && (
        <div>
          <div className="w-screen h-screen bg-black/70 fixed top-0 left-0 z-50">
            <div
              className="w-[300px] rounded-lg  bg-white/70  pb-[40px] px-[20px]
          fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 dark:bg-gray-800
        "
            >
              {/** header Content*/}
              <div className="flex justify-between px-[5px]">
                <h1 className="pt-[20px] pb-[20px]">Order Now</h1>
                <span className="font-bold text-lg pb-[20px] pt-[20px]">
                  &times;
                </span>
              </div>
              {/** Form Content */}
              <div className="flex flex-col  space-y-3 justify-center items-center">
                <input
                  type="text"
                  placeholder="Name"
                  name=""
                  id=""
                  className="formInput"
                />
                <input
                  type="text"
                  placeholder="Email"
                  name=""
                  id=""
                  className="formInput"
                />
                <input
                  type="text"
                  placeholder="Password"
                  name=""
                  id=""
                  className="formInput"
                />
                <div>
                  <button
                    className="px-[20px] py-[5px]
              rounded-full
              text-white bg-red-500"
                  >
                    Order Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
