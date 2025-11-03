//finally///////////////////////////////////////////////////////////////////////////////////////////////////////
import React from "react";

const AcceptTask = ({ data, employeeId, taskIndex, updateTaskStatus }) => {
  const title = data.taskTitle ?? data.title ?? "Untitled task";
  const description = data.taskDescription ?? data.description ?? "";
  const date = data.taskDate ?? data.date ?? "";
  const category = data.category ?? "General";

  return (
    <div className="flex-shrink-0 min-w-[260px] max-w-sm p-5 rounded-xl flex flex-col gap-2 bg-purple-400 text-white">
      <div className="flex justify-between items-center">
        <h3 className="bg-purple-600 text-sm px-3 py-1 rounded">{category}</h3>
        <h4 className="text-sm">{date}</h4>
      </div>

      <h2 className="mt-3 text-xl font-semibold">{title}</h2>
      <p className="text-sm text-purple-50">{description}</p>

      <div className="mt-4 flex gap-2">
        <button
          className="bg-green-600 hover:bg-green-700 rounded font-medium py-1 px-2 text-xs"
          onClick={() => updateTaskStatus(employeeId, taskIndex, "completed")}
        >
          Mark Completed
        </button>
        <button
          className="bg-red-600 hover:bg-red-700 rounded font-medium py-1 px-2 text-xs"
          onClick={() => updateTaskStatus(employeeId, taskIndex, "failed")}
        >
          Mark Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;

//////landmark///////
