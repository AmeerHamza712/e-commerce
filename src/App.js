import logo from "./logo.svg";
import "./App.css";
import { Navbar } from "./Components/Navbar/Navbar";
import { HeroSection } from "./Components/Hero/hero";
import { Category } from "./Components/Hero/Category";
import { Category2 } from "./Components/Hero/Category2";
import { Service } from "./Components/Services";
import { Banner } from "./Components/Banner/banner";
import headphones from "./Components/Hero/images/headphone.png";
import smartwatch from "./Components/Hero/images/smartwatch.png";
import { Product } from "./Components/Product/product";
import { Bannering2 } from "./Components/Banner/banner2";
import { Blog } from "./Components/Blog/bolg";
import { Partner } from "./Components/Partner/partner";
import { Footer } from "./Components/Footer/footer";
import { ToDo } from "./Components/toDoApp/toDo";
import { useEffect, useState } from "react";
import { PopUp } from "./Components/Popup/popUp";
import AOS from "aos";
import "aos/dist/aos.css";
function App() {
  {
    /**Animation from Aos */
  }
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
      offset: 100,
    });
    AOS.refresh();
  }, []);
  const BannerData = {
    discount: "30% OFF",
    title: "Fine Smile",
    date: " 10 Jan to 28 Jan",
    image: headphones,
    title2: "Air Solo Bass",
    title3: "Winter Sale",
    title4:
      "Lorem ipsum,dolor sit amet consectetur adipisicing elit.Eaque eeiciends",
  };
  const BannerData2 = {
    discount: "30% OFF",
    title: "Fine Smile",
    date: " 10 Jan to 28 Jan",
    image: smartwatch,
    title2: "Air Solo Bass",
    title3: "Winter Sale",
    title4:
      "Lorem ipsum,dolor sit amet consectetur adipisicing elit.Eaque eeiciends",
  };
  // function bus1() {
  //   return new Promise((res) => {
  //     setTimeout(() => {
  //       res("bus1 is on the way");
  //     }, 000);
  //   });
  // }

  // let getdata = () => {
  //   console.log("bus2 has reached..");
  //   console.log("bus3 has reached..");
  //   console.log("bus4 has reached..");
  // };

  // async function bus2() {
  //   let res = await bus1();
  //   console.log(res);
  //   getdata();
  // }

  // bus2();
  const [orderPopup, setOrderPopUp] = useState(false);
  let orderHandler = () => {
    setOrderPopUp(!orderPopup);
  };
  return (
    <div className="App  dark:bg-gray-900 dark:text-white">
      <Navbar orderPopup={orderPopup} orderHandler={orderHandler} />
      <HeroSection orderHandler={orderHandler} />
      <Category />
      <Category2 />
      <Service />
      <Banner data={BannerData} />
      <Product />
      <Bannering2 data={BannerData2} />
      <Blog />
      <Partner />
      <Footer />
      {/* <ToDo /> */}
      <PopUp orderHandler={orderHandler} />
    </div>
  );
}

export default App;
