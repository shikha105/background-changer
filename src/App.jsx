import { useState } from "react";
import "./App.css";
function App() {
  const [background, setBackground] = useState("bg-pink-200");
  return (
    <div
      className={`w-screen h-screen transition-colors duration-300 flex justify-center items-center ${background}`}
    >
      <p className="text-xl text-black">
        Click on the buttons to change the color
      </p>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-2.5 shadow-2xl  px-2 py-1.5 rounded-3xl">
          <button
            className="outline-1 px-4 py-1 rounded-full text-black shadow-lg "
            onClick={() => setBackground("bg-red-500")}
          >
            Red
          </button>
          <button
            className="outline-1 px-4 py-1 rounded-full text-black shadow-lg"
            onClick={() => setBackground("bg-green-500")}
          >
            Green
          </button>{" "}
          <button
            className="outline-1 px-4 py-1 rounded-full text-black shadow-l"
            onClick={() => setBackground("bg-yellow-400")}
          >
            Yellow
          </button>{" "}
        </div>
      </div>
    </div>
  );
}
export default App;
