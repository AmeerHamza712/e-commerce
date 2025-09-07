import React, { useEffect, useState } from "react";
import Darkbutton from "../assets/dark.png";
import lightbutton from "../assets/light.png";

export function DarkModde() {
  const [theme, setTheme] = useState("light");
  // useEffect(() => {
  //   let getTheme = localStorage.getItem("theme");
  //   setTheme(getTheme);
  // }, []);

  // 2️⃣ Reference to the <html> element
  let element = document.documentElement;

  // 3️⃣ Toggle theme using simple if/else
  const toggleTheme = () => {
    if (theme === "dark") {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  };

  // 4️⃣ Apply theme changes when "theme" updates
  useEffect(() => {
    localStorage.setItem("theme", theme);

    if (theme === "dark") {
      element.classList.add("dark");
    } else {
      element.classList.remove("dark");
    }
  }, [theme, element]);
  // React.useEffect(() => {
  //   localStorage.setItem("theme", theme);
  //   if (theme === "dark") {
  //     element.classList.add("dark"); // ✅ correct class for dark mode
  //   } else {
  //     element.classList.remove("dark"); // ✅ remove dark class for light mode
  //   }
  // }, [theme]);

  return (
    <div className="relative">
      {/* Light mode button (switch to dark) */}
      <img
        onClick={toggleTheme}
        src={lightbutton}
        alt="Light Mode"
        className={`w-12 absolute right-0 z-10 cursor-pointer transition-all duration-200 ${
          theme === "dark" ? "opacity-0" : "opacity-1"
        }`}
      />

      {/* Dark mode button (switch to light) */}
      <img
        onClick={toggleTheme}
        src={Darkbutton}
        alt="Dark Mode"
        className={`w-12 cursor-pointer transition-all duration-200`}
      />
    </div>
  );
}
