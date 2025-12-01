import React, { useState } from 'react';

const App = () => {

  const [task, setTask] = useState([]);
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTasks = [...task];
    copyTasks.push({ title, details });
    setTask(copyTasks);

    setTitle('');
    setDetails('');
  };

  const deleteNotes = (idx) => {
    const copyTasks = [...task];
    copyTasks.splice(idx, 1);
    setTask(copyTasks);
  };

  return (
    <div className="h-screen lg:flex bg-black text-white">

      {/* Left Input Form */}
      <form
        onSubmit={submitHandler}
        className="flex lg:w-1/2 items-start gap-4 flex-col p-10"
      >
        <input
          type="text"
          className="px-5 w-full py-2 border-2 outline-none rounded bg-white text-black"
          placeholder="Enter Notes heading"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="px-5 w-full h-20 py-2 border-2 outline-none rounded bg-white text-black"
          placeholder="Write Details"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

        <button className="bg-white active:bg-gray-200 w-full outline-none text-black px-5 py-2 rounded font-bold">
          Submit
        </button>
      </form>

      {/* Right Notes Section */}
      <div className="lg:w-1/2 lg:border-l-2 p-10">
        <h1 className="text-4xl font-bold">Recent Notes</h1>

        <div className="flex flex-wrap gap-5 mt-5 h-full bg-amber-200 overflow-auto">

          {task.map((elem, idx) => (
            <div
              key={idx}
              className='relative flex flex-col justify-between h-52 w-40 rounded-xl bg-cover shadow-lg overflow-hidden p-3 text-black  bg-amber-500'
            >

              {/* Title */}
              <h3 className="text-lg font-bold leading-tight break-words">
                {elem.title}
              </h3>

              {/* Details */}
              <p className="text-sm mt-2 text-gray-800 leading-tight break-words overflow-y-auto max-h-24 pr-1">
                {elem.details}
              </p>

              {/* Delete Button */}
              <button
                onClick={() => deleteNotes(idx)}
                className="w-full bg-red-500 hover:bg-red-600 active:scale-95 text-white text-xs py-1 font-bold mt-2 rounded"
              >
                Delete
              </button>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default App;
