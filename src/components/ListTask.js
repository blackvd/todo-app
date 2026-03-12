import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

const ListTask = () => {
  const tasks = useSelector((state) => state.tasks.tasks);

  const pendingTasks = tasks.filter((task) => !task.isDone);
  const completedTasks = tasks.filter((task) => task.isDone);

  return (
    <div className="mt-6 space-y-2">
      {/* Tâches en cours */}
      <div className="space-y-2">
        {pendingTasks.map((task) => (
          <Task key={task.id} task={task} />
        ))}
      </div>

      {/* Section Completed */}
      {completedTasks.length > 0 && (
        <div className="mt-6">
          {/* Header Completed */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
              Completed
            </span>
            <span className="text-xs font-semibold text-gray-400">
              — {completedTasks.length}
            </span>
          </div>

          {/* Tâches complétées */}
          <div className="space-y-2 pl-2">
            {completedTasks.map((task) => (
              <Task key={task.id} task={task} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ListTask