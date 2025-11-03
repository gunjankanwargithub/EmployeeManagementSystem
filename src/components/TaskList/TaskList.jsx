// // // import React from "react";

// // // const TaskList = ({ data, employeeId, updateTaskStatus }) => {
// // //   if (!data?.tasks?.length) {
// // //     return (
// // //       <div className="text-center text-gray-400 mt-10 text-lg">
// // //         No tasks available
// // //       </div>
// // //     );
// // //   }

// // //   const statusColors = {
// // //     "New Task": "bg-yellow-500",
// // //     Active: "bg-blue-500",
// // //     Completed: "bg-green-600",
// // //     Failed: "bg-red-600",
// // //   };

// // //   return (
// // //     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
// // //       {data.tasks.map((task, index) => {
// // //         // ✅ derive status safely
// // //         let status = "Active";
// // //         if (task.completed) status = "Completed";
// // //         else if (task.failed) status = "Failed";
// // //         else if (task.newTask) status = "New Task";

// // //         return (
// // //           <div
// // //             key={index}
// // //             className="bg-[#2C2C2C] text-white rounded-2xl p-5 shadow-lg flex flex-col justify-between"
// // //           >
// // //             <div>
// // //               <span
// // //                 className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusColors[status]}`}
// // //               >
// // //                 {status}
// // //               </span>
// // //               <h2 className="text-xl font-bold mt-3">
// // //                 {task.taskTitle ?? task.title ?? "Untitled Task"}
// // //               </h2>
// // //               <p className="text-gray-300 mt-1">
// // //                 {task.taskDescription ?? task.description ?? ""}
// // //               </p>
// // //               <p className="text-sm text-gray-400 mt-2">
// // //                 📅 {task.taskDate ?? task.date ?? "No Date"} | 🏷{" "}
// // //                 {task.category ?? "General"}
// // //               </p>
// // //             </div>

// // //             <div className="mt-4 flex gap-2">
// // //               {!task.completed && (
// // //                 <button
// // //                   onClick={() =>
// // //                     updateTaskStatus(employeeId, index, "completed")
// // //                   }
// // //                   className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded-lg text-sm"
// // //                 >
// // //                   Mark Completed
// // //                 </button>
// // //               )}
// // //               {!task.failed && (
// // //                 <button
// // //                   onClick={() => updateTaskStatus(employeeId, index, "failed")}
// // //                   className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-sm"
// // //                 >
// // //                   Mark Failed
// // //                 </button>
// // //               )}
// // //             </div>
// // //           </div>
// // //         );
// // //       })}
// // //     </div>
// // //   );
// // // };

// // // export default TaskList;

// // ////finally///////////////////////////////////////////////////////////////////////////////////////////////////////
// // import React from "react";

// // const TaskList = ({ data, employeeId, updateTaskStatus }) => {
// //   if (!data?.tasks?.length)
// //     return (
// //       <div className="text-gray-400 mt-10 text-center">No tasks available</div>
// //     );

// //   const statusColors = {
// //     "New Task": "bg-yellow-500",
// //     Active: "bg-blue-500",
// //     Completed: "bg-green-600",
// //     Failed: "bg-red-600",
// //   };

// //   return (
// //     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
// //       {data.tasks.map((task, index) => {
// //         let status = task.completed
// //           ? "Completed"
// //           : task.failed
// //           ? "Failed"
// //           : task.newTask
// //           ? "New Task"
// //           : "Active";

// //         return (
// //           <div
// //             key={index}
// //             className="bg-[#2C2C2C] text-white rounded-2xl p-5 shadow-lg flex flex-col justify-between"
// //           >
// //             <div>
// //               <span
// //                 className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusColors[status]}`}
// //               >
// //                 {status}
// //               </span>
// //               <h2 className="text-xl font-bold mt-3">
// //                 {task.taskTitle ?? task.title ?? "Untitled Task"}
// //               </h2>
// //               <p className="text-gray-300 mt-1">
// //                 {task.taskDescription ?? task.description ?? ""}
// //               </p>
// //               <p className="text-sm text-gray-400 mt-2">
// //                 📅 {task.taskDate ?? task.date ?? "No Date"} | 🏷{" "}
// //                 {task.category ?? "General"}
// //               </p>
// //             </div>
// //             <div className="mt-4 flex gap-2">
// //               {!task.completed && (
// //                 <button
// //                   onClick={() =>
// //                     updateTaskStatus(employeeId, index, "completed")
// //                   }
// //                   className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded-lg text-sm"
// //                 >
// //                   Mark Completed
// //                 </button>
// //               )}
// //               {!task.failed && (
// //                 <button
// //                   onClick={() => updateTaskStatus(employeeId, index, "failed")}
// //                   className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-sm"
// //                 >
// //                   Mark Failed
// //                 </button>
// //               )}
// //             </div>
// //           </div>
// //         );
// //       })}
// //     </div>
// //   );
// // };

// // export default TaskList;

// ///
// import React from "react";

// const TaskList = ({ data, employeeId, updateTaskStatus }) => {
//   if (!data?.tasks?.length)
//     return (
//       <div className="text-gray-400 mt-10 text-center text-lg">
//         No tasks available
//       </div>
//     );

//   const statusColors = {
//     "New Task": "bg-yellow-500 text-black",
//     Active: "bg-blue-500 text-white",
//     Completed: "bg-green-600 text-white",
//     Failed: "bg-red-600 text-white",
//   };

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
//       {data.tasks.map((task, index) => {
//         let status = task.completed
//           ? "Completed"
//           : task.failed
//           ? "Failed"
//           : task.newTask
//           ? "New Task"
//           : "Active";

//         return (
//           <div
//             key={index}
//             className="bg-[#2C2C2C] text-white rounded-2xl p-5 shadow-lg flex flex-col justify-between"
//           >
//             {/* Task Header */}
//             <div>
//               <span
//                 className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusColors[status]}`}
//               >
//                 {status}
//               </span>

//               <h2 className="text-xl font-bold mt-3">
//                 {task.taskTitle ?? "Untitled Task"}
//               </h2>
//               <p className="text-gray-300 mt-1">
//                 {task.taskDescription ?? "No description"}
//               </p>
//               <p className="text-sm text-gray-400 mt-2">
//                 📅 {task.taskDate ?? "No Date"} | 🏷 {task.category ?? "General"}
//               </p>
//             </div>

//             {/* Action Buttons */}
//             <div className="mt-4 flex gap-2 flex-wrap">
//               {!task.completed && !task.failed && (
//                 <button
//                   onClick={() =>
//                     updateTaskStatus(employeeId, index, "completed")
//                   }
//                   className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded-lg text-sm transition"
//                 >
//                   Mark Completed
//                 </button>
//               )}

//               {!task.completed && !task.failed && (
//                 <button
//                   onClick={() => updateTaskStatus(employeeId, index, "failed")}
//                   className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-sm transition"
//                 >
//                   Mark Failed
//                 </button>
//               )}

//               {!task.completed && !task.failed && !task.active && (
//                 <button
//                   onClick={() => updateTaskStatus(employeeId, index, "active")}
//                   className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-lg text-sm transition"
//                 >
//                   Accept Task
//                 </button>
//               )}
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default TaskList;

//
import React from "react";

const TaskList = ({ data, employeeId, updateTaskStatus }) => {
  if (!data?.tasks?.length)
    return (
      <div className="text-gray-400 mt-10 text-center">No tasks available</div>
    );

  const statusColors = {
    "New Task": "bg-yellow-500",
    Active: "bg-blue-500",
    Completed: "bg-green-600",
    Failed: "bg-red-600",
  };

  return (
    <div className="flex gap-6 overflow-x-auto py-2" id="tasklist">
      {data.tasks.map((task, index) => {
        let status = task.completed
          ? "Completed"
          : task.failed
          ? "Failed"
          : task.newTask
          ? "New Task"
          : "Active";

        return (
          <div
            key={index}
            className="flex-shrink-0 w-[280px] bg-[#2C2C2C] text-white rounded-2xl p-5 shadow-lg flex flex-col justify-between hover:scale-105 transition-transform"
          >
            <div>
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusColors[status]}`}
              >
                {status}
              </span>
              <h2 className="text-xl font-bold mt-3">
                {task.taskTitle ?? task.title ?? "Untitled Task"}
              </h2>
              <p className="text-gray-300 mt-1">
                {task.taskDescription ?? task.description ?? "No description"}
              </p>
              <p className="text-sm text-gray-400 mt-2">
                📅 {task.taskDate ?? task.date ?? "No Date"} | 🏷{" "}
                {task.category ?? "General"}
              </p>
            </div>
            <div className="mt-4 flex gap-2">
              {!task.completed && (
                <button
                  onClick={() =>
                    updateTaskStatus(employeeId, index, "completed")
                  }
                  className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded-lg text-sm transition"
                >
                  Mark Completed
                </button>
              )}
              {!task.failed && (
                <button
                  onClick={() => updateTaskStatus(employeeId, index, "failed")}
                  className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg text-sm transition"
                >
                  Mark Failed
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskList;

//////landmark///////
