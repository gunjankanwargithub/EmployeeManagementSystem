// import React from "react";

// const NewTask = ({ employeeId, tasks = [], updateTaskStatus }) => {
//   if (!tasks.length) {
//     return (
//       <div className="text-center text-gray-400 mt-6 text-lg">
//         No new tasks assigned
//       </div>
//     );
//   }

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
//       {tasks.map((task, index) => {
//         const {
//           taskTitle,
//           title,
//           taskDescription,
//           description,
//           taskDate,
//           date,
//           category,
//         } = task;

//         return (
//           <div
//             key={index}
//             className="bg-[#2C2C2C] text-white rounded-2xl p-5 shadow-lg flex flex-col justify-between"
//           >
//             <div>
//               <span className="inline-block bg-yellow-500 px-3 py-1 rounded-full text-sm font-semibold">
//                 New Task
//               </span>
//               <h3 className="text-lg font-bold mt-3">
//                 {taskTitle || title || "Untitled Task"}
//               </h3>
//               <p className="text-sm text-gray-300 mt-1">
//                 {taskDescription || description || "No description"}
//               </p>
//               <p className="text-xs text-gray-400 mt-2">
//                 📅 {taskDate || date || "No Date"} | 🏷 {category || "General"}
//               </p>
//             </div>

//             <div className="mt-4 flex gap-2">
//               <button
//                 onClick={() => updateTaskStatus(employeeId, index, "active")}
//                 className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded-lg text-sm"
//               >
//                 Accept
//               </button>
//               <button
//                 onClick={() => updateTaskStatus(employeeId, index, "failed")}
//                 className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg text-sm"
//               >
//                 Reject
//               </button>
//               <button
//                 onClick={() => updateTaskStatus(employeeId, index, "completed")}
//                 className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded-lg text-sm"
//               >
//                 Complete
//               </button>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default NewTask;

////finally///////////////////////////////////////////////////////////////////////////////////////////////////////
import React from "react";

const NewTask = ({ employeeId, tasks = [], updateTaskStatus }) => {
  if (!tasks.length)
    return (
      <div className="text-center text-gray-400 mt-6 text-lg">
        No new tasks assigned
      </div>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
      {tasks.map((task, index) => (
        <div
          key={index}
          className="bg-[#2C2C2C] text-white rounded-2xl p-5 shadow-lg flex flex-col justify-between"
        >
          <div>
            <span className="inline-block bg-yellow-500 px-3 py-1 rounded-full text-sm font-semibold">
              New Task
            </span>
            <h3 className="text-lg font-bold mt-3">
              {task.taskTitle ?? task.title ?? "Untitled Task"}
            </h3>
            <p className="text-sm text-gray-300 mt-1">
              {task.taskDescription ?? task.description ?? "No description"}
            </p>
            <p className="text-xs text-gray-400 mt-2">
              📅 {task.taskDate ?? task.date ?? "No Date"} | 🏷{" "}
              {task.category ?? "General"}
            </p>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => updateTaskStatus(employeeId, index, "active")}
              className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded-lg text-sm"
            >
              Accept
            </button>
            <button
              onClick={() => updateTaskStatus(employeeId, index, "failed")}
              className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-lg text-sm"
            >
              Reject
            </button>
            <button
              onClick={() => updateTaskStatus(employeeId, index, "completed")}
              className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded-lg text-sm"
            >
              Complete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NewTask;

//////landmark///////
