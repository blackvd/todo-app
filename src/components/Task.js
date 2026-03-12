import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTask, editTask, toggleTask } from "../store/taskSlice";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.description);

  const handleEditSave = (e) => {
    e.preventDefault();
    if (editValue.trim() === "") return;
    dispatch(editTask({ id: task.id, description: editValue.trim() }));
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setEditValue(task.description);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`flex items-center justify-between px-4 py-3 rounded-2xl shadow-sm
        ${task.isDone ? "bg-transparent" : "bg-[#f0ece4] border border-gray-200"}`}
    >
      {/* Checkbox + Description */}
      <div className="flex items-center gap-4 flex-1">
        {/* Bouton toggle */}
        <button
          onClick={() => dispatch(toggleTask(task.id))}
          className={`w-5 h-5 rounded-full border-1 flex items-center justify-center flex-shrink-0
            transition-colors duration-200
            ${
              task.isDone
                ? "bg-gray-500 border-gray-500"
                : "border-orange-500 bg-transparent hover:bg-orange-50"
            }`}
        >
          {task.isDone && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </button>

        {/* Texte ou input édition */}
        {isEditing ? (
          <form onSubmit={handleEditSave} className="flex-1">
            <input
              autoFocus
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleEditSave}
              className="w-full bg-transparent border-b border-gray-400 outline-none 
                         text-gray-800 text-base pb-0.5"
            />
          </form>
        ) : (
          <span
            className={`text-base ${
              task.isDone ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {task.description}
          </span>
        )}
      </div>

      {/* Actions (edit / delete) — visibles uniquement si non complétée */}
      {!task.isDone && (
        <div className="flex items-center gap-3 ml-4">
          {/* Bouton Edit */}
          <button
            onClick={() => setIsEditing(true)}
            className="text-gray-400 hover:text-orange-500 transition-colors duration-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"
              />
            </svg>
          </button>

          {/* Bouton Delete */}
          <button
            onClick={() => dispatch(deleteTask(task.id))}
            className="text-gray-400 hover:text-red-500 transition-colors duration-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default Task;
