import React, { useState } from "react";

export function ToDo() {
  let [toDo, setToDo] = useState("");
  let [data, setData] = useState([]);
  let [chekList, setCheckList] = useState([]);

  let change = (event) => {
    setToDo(event.target.value);
  };

  let changeData = (event) => {
    event.preventDefault();
    if (toDo.trim() !== "") {
      if (data.includes(toDo)) {
        alert("record already  exist");
      } else {
        setData([...data, toDo]);
        setToDo("");
      }
    } else {
      alert("please enter some thing..");
    }
  };

  let deleteItem = (indexNumber) => {
    let deleted = data.filter((data, index) => index !== indexNumber);
    setData(deleted);

    // also remove from checklist if deleted
    setCheckList(chekList.filter((id) => id !== indexNumber));
  };

  let toggleList = (indexNumber) => {
    if (chekList.includes(indexNumber)) {
      let mark = chekList.filter((id) => id !== indexNumber);
      setCheckList(mark);
    } else {
      setCheckList([...chekList, indexNumber]);
    }
  };

  return (
    <div className="bg-indigo-500 min-h-screen py-10">
      {/* Heading */}
      <h1 className="text-center text-3xl sm:text-4xl text-cyan-400 font-bold uppercase">
        ToDo App
      </h1>

      {/* Form Section */}
      <div className="max-w-[450px] sm:max-w-[950px] mx-auto pt-10">
        <form
          className="flex gap-[10px] items-center justify-center  flex-col sm:flex-row "
          onSubmit={changeData}
        >
          <input
            type="text"
            onChange={change}
            value={toDo}
            placeholder="Enter your task..."
            className="w-full sm:basis-[80%]  h-[50px] px-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
          <button
            type="submit"
            className="w-full sm:basis-[20%] h-[50px] px-6 bg-cyan-400 text-white font-semibold rounded-lg hover:bg-cyan-500 transition"
          >
            Add
          </button>
        </form>

        {/* Tasks List */}
        <div className="pt-6">
          <ul>
            {data.map((task, index) => {
              return (
                <li
                  onClick={() => toggleList(index)}
                  key={index}
                  className={`bg-black text-white py-3 mb-[10px] px-[10px] flex
                     justify-between items-center rounded-lg cursor-pointer relative text-lg
                     ${
                       chekList.includes(index)
                         ? "line-through bg-red-600 text-yellow-400"
                         : ""
                     }
                  `}
                >
                  {task}
                  <span
                    className="text-2xl cursor-pointer absolute right-[10px]"
                    onClick={(event) => {
                      event.stopPropagation(); // prevent triggering toggle when deleting
                      deleteItem(index);
                    }}
                  >
                    &times;
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
