//finally///////////////////////////////////////////////////////////////////////////////////////////////////////
import React from "react";

const TaskCard = ({ task, updateTaskStatus }) => {
  if (!task) return null;

  return (
    <div className="min-w-[250px] bg-white rounded-xl p-4 flex flex-col justify-between shadow-lg">
      {/* Title */}
      <h2 className="text-lg font-bold text-gray-800">
        {task.title && task.title.trim() !== "" ? task.title : "Untitled Task"}
      </h2>

      {/* Description */}
      <p className="text-sm text-gray-600 mt-2">
        {task.description && task.description.trim() !== ""
          ? task.description
          : "No description provided"}
      </p>

      {/* Category */}
      {task.category && (
        <span className="mt-2 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
          #{task.category}
        </span>
      )}

      {/* Buttons */}
      <div className="flex gap-2 mt-3">
        <button
          onClick={() => updateTaskStatus(task.id, "completed")}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Complete
        </button>
        <button
          onClick={() => updateTaskStatus(task.id, "failed")}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Fail
        </button>
      </div>
    </div>
  );
};

export default TaskCard;

//////landmark///////
