import React, { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submithandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];

    copyTask.push({ title, details });
    setTask(copyTask);
    console.log(copyTask);

    setTitle("");
    setDetails("");
  };

  const deletenote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };
  return (
    <div className="h-screen lg:flex text-white  w-full  bg-black">
      <form
        onSubmit={(e) => {
          submithandler(e);
        }}
        className="flex  lg:w-1/2 p-10 gap-4 flex-col items-start  "
      >
        <input
          className="outline-none w-full  bg-purple-950 rounded px-15 py-3"
          type="text"
          placeholder="Enter Notes Heading"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <textarea
          className="outline-none w-full bg-gray-800 rounded px-5 py-2 h-32
           resize-none "
          type="text"
          placeholder="Enter Details"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />
        <button className="bg-white w-full rounded text-black p-1">
          Add Notes
        </button>
      </form>
      <div className=" overflow-auto lg:border-l-2 h-full bg-gray-900 gap-5 lg:w-1/2 flex-wrap p-10">
        <h1 className="font-bold text-2xl font-mono  ">Recent Notes</h1>
        <div className="flex items-start flex-wrap gap-5 mt-5">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="flex justify-between flex-col items-start relative h-52 bg-cover bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] w-40 rounded-xl  pt-9 px-4 pb-2 text-black"
              >
                <div>
                  <h3 className="leading-tight text-xl font-bold">
                    {elem.title}
                  </h3>
                  <p className="mt-4 leading-tight font-medium text-gray-500">
                    {elem.details}
                  </p>
                </div>
                <button
                  onClick={() => {
                    deletenote(idx);
                  }}
                  className="w-full outline-none  bg-red-700 cursor-pointer active:scale-95 text-white rounded "
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
