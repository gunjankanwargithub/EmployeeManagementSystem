// // // //finally///////////////////////////////////////////////////////////////////////////////////////////////////////
// // // import React from "react";
// // // import Header from "../other/Header";
// // // import TaskListNumbers from "../other/TaskListNumbers";
// // // import TaskList from "../TaskList/TaskList";

// // // const EmployeeDashboard = ({ changeUser, data, updateTaskStatus }) => {
// // //   if (!data) return <div>Loading...</div>;

// // //   return (
// // //     <div className="p-10 bg-[#1C1C1C] min-h-screen">
// // //       <Header changeUser={changeUser} data={data} />
// // //       <TaskListNumbers data={data} />

// // //       {/* ✅ pass ALL tasks, not just new ones */}
// // //       <TaskList
// // //         data={data}
// // //         employeeId={data.id}
// // //         updateTaskStatus={updateTaskStatus}
// // //       />
// // //     </div>
// // //   );
// // // };

// // // export default EmployeeDashboard;

// // ///
// // import React, { useState } from "react";
// // import Header from "../other/Header";
// // import TaskListNumbers from "../other/TaskListNumbers";
// // import TaskList from "../TaskList/TaskList";

// // const EmployeeDashboard = ({ changeUser, data, updateTaskStatus }) => {
// //   if (!data) return <div>Loading...</div>;

// //   // Filter tasks by status
// //   const [filter, setFilter] = useState("All");

// //   const filteredTasks = data.tasks.filter((task) => {
// //     if (filter === "All") return true;
// //     if (filter === "New") return task.newTask;
// //     if (filter === "Active") return task.active;
// //     if (filter === "Completed") return task.completed;
// //     if (filter === "Failed") return task.failed;
// //     return true;
// //   });

// //   const filters = ["All", "New", "Active", "Completed", "Failed"];

// //   return (
// //     <div className="p-10 bg-[#1C1C1C] min-h-screen">
// //       <Header changeUser={changeUser} data={data} />
// //       <TaskListNumbers data={data} />

// //       {/* Filter Buttons */}
// //       <div className="flex gap-3 mt-6 flex-wrap">
// //         {filters.map((f) => (
// //           <button
// //             key={f}
// //             onClick={() => setFilter(f)}
// //             className={`px-4 py-1 rounded-full font-medium transition ${
// //               filter === f
// //                 ? "bg-emerald-500 text-white"
// //                 : "bg-gray-700 text-gray-300 hover:bg-gray-600"
// //             }`}
// //           >
// //             {f}
// //           </button>
// //         ))}
// //       </div>

// //       {/* Task List */}
// //       <div
// //         id="tasklist"
// //         className="flex gap-6 overflow-x-auto mt-8 py-2"
// //         style={{ paddingBottom: "10px" }}
// //       >
// //         <TaskList
// //           data={{ tasks: filteredTasks }}
// //           employeeId={data.id}
// //           updateTaskStatus={updateTaskStatus}
// //         />
// //       </div>
// //     </div>
// //   );
// // };

// // export default EmployeeDashboard;

// /////////////
// import React, { useState } from "react";
// import Header from "../other/Header";
// import TaskListNumbers from "../other/TaskListNumbers";
// import TaskList from "../TaskList/TaskList";

// const EmployeeDashboard = ({ changeUser, data, updateTaskStatus }) => {
//   if (!data) return <div>Loading...</div>;

//   // Default to an empty array if tasks are missing
//   const tasks = Array.isArray(data.tasks) ? data.tasks : [];

//   const [filter, setFilter] = useState("All");

//   const filteredTasks = tasks.filter((task) => {
//     if (filter === "All") return true;
//     if (filter === "New") return task.newTask;
//     if (filter === "Active") return task.active;
//     if (filter === "Completed") return task.completed;
//     if (filter === "Failed") return task.failed;
//     return true;
//   });

//   const filters = ["All", "New", "Active", "Completed", "Failed"];

//   return (
//     <div className="p-10 bg-[#1C1C1C] min-h-screen">
//       <Header changeUser={changeUser} data={data} />
//       <TaskListNumbers data={data} />

//       {/* Filter Buttons */}
//       <div className="flex gap-3 mt-6 flex-wrap">
//         {filters.map((f) => (
//           <button
//             key={f}
//             onClick={() => setFilter(f)}
//             className={`px-4 py-1 rounded-full font-medium transition ${
//               filter === f
//                 ? "bg-emerald-500 text-white"
//                 : "bg-gray-700 text-gray-300 hover:bg-gray-600"
//             }`}
//           >
//             {f}
//           </button>
//         ))}
//       </div>

//       {/* Task List */}
//       <div
//         id="tasklist"
//         className="flex gap-6 overflow-x-auto mt-8 py-2"
//         style={{ paddingBottom: "10px" }}
//       >
//         <TaskList
//           data={{ tasks: filteredTasks }}
//           employeeId={data.id}
//           updateTaskStatus={updateTaskStatus}
//         />
//       </div>
//     </div>
//   );
// };

// export default EmployeeDashboard;

/////////////
import React, { useState } from "react";
import Header from "../other/Header";
import TaskListNumbers from "../other/TaskListNumbers";
import TaskList from "../TaskList/TaskList";

const EmployeeDashboard = ({ changeUser, data, updateTaskStatus }) => {
  if (!data) return <div>Loading...</div>;

  // Ensure tasks is always an array
  const tasks = Array.isArray(data.tasks) ? data.tasks : [];

  const [filter, setFilter] = useState("All");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "All") return true;
    if (filter === "New") return task.newTask;
    if (filter === "Active") return task.active;
    if (filter === "Completed") return task.completed;
    if (filter === "Failed") return task.failed;
    return true;
  });

  const filters = ["All", "New", "Active", "Completed", "Failed"];

  return (
    <div className="p-10 bg-[#1C1C1C] min-h-screen">
      <Header changeUser={changeUser} data={data} />
      <TaskListNumbers data={data} />

      {/* Filter Buttons */}
      <div className="flex gap-3 mt-6 flex-wrap">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1 rounded-full font-medium transition ${
              filter === f
                ? "bg-emerald-500 text-white"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task List */}
      {filteredTasks.length > 0 ? (
        <div
          id="tasklist"
          className="flex gap-6 overflow-x-auto mt-8 py-2"
          style={{ paddingBottom: "10px" }}
        >
          <TaskList
            data={{ tasks: filteredTasks }}
            employeeId={data.id}
            updateTaskStatus={updateTaskStatus}
          />
        </div>
      ) : (
        <div className="text-center text-gray-400 mt-10 text-lg italic">
          No tasks yet — enjoy your day ☕
        </div>
      )}
    </div>
  );
};

export default EmployeeDashboard;

//////landmark///////
