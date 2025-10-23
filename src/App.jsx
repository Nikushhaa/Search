import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [dark, setDark] = useState(true);
  const [value, setValue] = useState("ALL");
  const [array, setArray] = useState([
    { text: "NOTE1", marked: true },
    { text: "NOTE2", marked: false },
    { text: "NOTE3", marked: true },
  ]);

  function ChangeTheme() {
    setDark(!dark);
  }

  function ChangeMark(clickedDiv) {
    setArray(
      array.map((item, index) =>
        clickedDiv === index ? { ...item, marked: !item.marked } : item
      )
    );
  }

  function NewItem(event) {
    if (event.key === "Enter") {
      setArray([...array, { text: event.target.value, marked: false }]);
      event.target.value = "";
    }
  }

  function FilterItem() {}

  return (
    <main className={dark ? "mainClass" : "mainClassDark"}>
      <h1 className={dark ? "header" : "headerDark"}>TODO LIST</h1>
      <div className="box">
        <input
          onKeyDown={NewItem}
          placeholder="Add note..."
          className="inputClass"
        />
        <select
          value={value}
          onChange={function (event) {
            console.log(event);
          }}
        >
          <option value="ALL">All</option>
          <option value="COMPLETED">Complete</option>
          <option value="INCOMPLETED">Incomplete</option>
        </select>
        <button onClick={ChangeTheme} className="buttonClass">
          <img src={dark ? "Moon.svg" : "Sun.svg"} alt="theme icon" />
        </button>
      </div>

      <div className="box2">
        {array.map((item, index) => (
          <div key={index} className="itemDiv">
            <div
              onClick={() => ChangeMark(index)}
              className={item.marked ? "checkBoxMarked" : "checkBox"}
            ></div>
            <span className={dark ? "itemText" : "itemTextDark"}>
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}

// useEffect(() => {
//   const test1 = array.filter((item) => {
//     if (value === "ALL") {
//       return true;
//     } else if (value === "COMPLETED") {
//       return item.marked === true;
//     } else if (value === "INCOMPLETED") {
//       return item.marked === false;
//     }
//     return false;
//   });

//   setFilteredArray(test1);
// }, [value, array]);