import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store/taskSlice";

const AddTask = () => {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (description.trim() === "") return;
    dispatch(addTask(description.trim()));
    setDescription("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center bg-[#f0ece4] border border-gray-200 rounded-2xl px-4 py-3 shadow-sm"
    >
      {/* Bouton + */}
      <button
        type="submit"
        className="flex items-center justify-center w-8 h-8 bg-orange-500 hover:bg-orange-600 
                   text-white rounded-xl mr-4 flex-shrink-0 transition-colors duration-200 shadow-md"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="size-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 4.5v15m7.5-7.5h-15"
          />
        </svg>
      </button>

      {/* Input */}
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add a task..."
        className="flex-1 bg-transparent outline-none text-gray-500 placeholder-gray-400 text-base"
      />
    </form>
  );
};

export default AddTask;
