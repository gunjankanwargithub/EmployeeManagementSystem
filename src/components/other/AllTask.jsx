// // // // // // // import React, { useContext } from "react";
// // // // // // // import { AuthContext } from "../../context/AuthProvider";

// // // // // // // const AllTask = () => {
// // // // // // //   const [userData, setUserData] = useContext(AuthContext);

// // // // // // //   return (
// // // // // // //     <div className="bg-[#1c1c1c] p-5 rounded mt-5">
// // // // // // //       <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded">
// // // // // // //         <h2 className="text-lg font-medium w-1/5">Employee Name</h2>
// // // // // // //         <h3 className="text-lg font-medium w-1/5">New Task</h3>
// // // // // // //         <h5 className="text-lg font-medium w-1/5">Active Task</h5>
// // // // // // //         <h5 className="text-lg font-medium w-1/5">Completed</h5>
// // // // // // //         <h5 className="text-lg font-medium w-1/5">Failed</h5>
// // // // // // //       </div>
// // // // // // //       <div className="">
// // // // // // //         {userData.map(function (elem, idx) {
// // // // // // //           return (
// // // // // // //             <div
// // // // // // //               key={idx}
// // // // // // //               className="border-2 border-emerald-500 mb-2 py-2 px-4 flex justify-between rounded"
// // // // // // //             >
// // // // // // //               <h2 className="text-lg font-medium  w-1/5">{elem.firstName}</h2>
// // // // // // //               <h3 className="text-lg font-medium w-1/5 text-blue-400">
// // // // // // //                 {elem.taskCounts.newTask}
// // // // // // //               </h3>
// // // // // // //               <h5 className="text-lg font-medium w-1/5 text-yellow-400">
// // // // // // //                 {elem.taskCounts.active}
// // // // // // //               </h5>
// // // // // // //               <h5 className="text-lg font-medium w-1/5 text-white">
// // // // // // //                 {elem.taskCounts.completed}
// // // // // // //               </h5>
// // // // // // //               <h5 className="text-lg font-medium w-1/5 text-red-600">
// // // // // // //                 {elem.taskCounts.failed}
// // // // // // //               </h5>
// // // // // // //             </div>
// // // // // // //           );
// // // // // // //         })}
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default AllTask;

// // // // // // //
// // // // // // // import React, { useContext } from "react";
// // // // // // // import { AuthContext } from "../../context/AuthProvider";

// // // // // // // const AllTask = () => {
// // // // // // //   const { employees } = useContext(AuthContext);

// // // // // // //   return (
// // // // // // //     <div className="bg-[#1c1c1c] p-5 rounded mt-5">
// // // // // // //       <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded">
// // // // // // //         <h2 className="text-lg font-medium w-1/5">Employee Name</h2>
// // // // // // //         <h3 className="text-lg font-medium w-1/5">New Task</h3>
// // // // // // //         <h5 className="text-lg font-medium w-1/5">Active Task</h5>
// // // // // // //         <h5 className="text-lg font-medium w-1/5">Completed</h5>
// // // // // // //         <h5 className="text-lg font-medium w-1/5">Failed</h5>
// // // // // // //       </div>

// // // // // // //       <div>
// // // // // // //         {employees?.map((elem) => (
// // // // // // //           <div
// // // // // // //             key={elem.id}
// // // // // // //             className="border-2 border-emerald-500 mb-2 py-2 px-4 flex justify-between rounded"
// // // // // // //           >
// // // // // // //             <h2 className="text-lg font-medium w-1/5">{elem.firstName}</h2>
// // // // // // //             <h3 className="text-lg font-medium w-1/5 text-blue-400">
// // // // // // //               {elem.taskCounts.newTask}
// // // // // // //             </h3>
// // // // // // //             <h5 className="text-lg font-medium w-1/5 text-yellow-400">
// // // // // // //               {elem.taskCounts.active}
// // // // // // //             </h5>
// // // // // // //             <h5 className="text-lg font-medium w-1/5 text-white">
// // // // // // //               {elem.taskCounts.completed}
// // // // // // //             </h5>
// // // // // // //             <h5 className="text-lg font-medium w-1/5 text-red-600">
// // // // // // //               {elem.taskCounts.failed}
// // // // // // //             </h5>
// // // // // // //           </div>
// // // // // // //         ))}
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default AllTask;

// // // // // // //
// // // // // // // src/components/other/AllTask.jsx
// // // // // // // import React from "react";

// // // // // // // const AllTask = ({ employees = [] }) => {
// // // // // // //   return (
// // // // // // //     <div className="bg-[#1c1c1c] p-5 rounded mt-5">
// // // // // // //       <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded">
// // // // // // //         <h2 className="text-lg font-medium w-1/5">Employee Name</h2>
// // // // // // //         <h3 className="text-lg font-medium w-1/5">New Task</h3>
// // // // // // //         <h5 className="text-lg font-medium w-1/5">Active Task</h5>
// // // // // // //         <h5 className="text-lg font-medium w-1/5">Completed</h5>
// // // // // // //         <h5 className="text-lg font-medium w-1/5">Failed</h5>
// // // // // // //       </div>

// // // // // // //       <div>
// // // // // // //         {employees.map((elem) => (
// // // // // // //           <div
// // // // // // //             key={elem.id}
// // // // // // //             className="border-2 border-emerald-500 mb-2 py-2 px-4 flex justify-between rounded"
// // // // // // //           >
// // // // // // //             <h2 className="text-lg font-medium w-1/5">{elem.firstName}</h2>
// // // // // // //             <h3 className="text-lg font-medium w-1/5 text-blue-400">
// // // // // // //               {elem.taskCounts?.newTask ?? 0}
// // // // // // //             </h3>
// // // // // // //             <h5 className="text-lg font-medium w-1/5 text-yellow-400">
// // // // // // //               {elem.taskCounts?.active ?? 0}
// // // // // // //             </h5>
// // // // // // //             <h5 className="text-lg font-medium w-1/5 text-white">
// // // // // // //               {elem.taskCounts?.completed ?? 0}
// // // // // // //             </h5>
// // // // // // //             <h5 className="text-lg font-medium w-1/5 text-red-600">
// // // // // // //               {elem.taskCounts?.failed ?? 0}
// // // // // // //             </h5>
// // // // // // //           </div>
// // // // // // //         ))}
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default AllTask;

// // // // // // //
// // // // // // // const AllTask = ({ employees = [] }) => {
// // // // // // //   return (
// // // // // // //     <div className="bg-[#1c1c1c] p-5 rounded mt-5">
// // // // // // //       {/* Header Row */}
// // // // // // //       <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded">
// // // // // // //         <h2 className="text-lg font-medium w-1/5">Employee Name</h2>
// // // // // // //         <h3 className="text-lg font-medium w-1/5">New Task</h3>
// // // // // // //         <h5 className="text-lg font-medium w-1/5">Active Task</h5>
// // // // // // //         <h5 className="text-lg font-medium w-1/5">Completed</h5>
// // // // // // //         <h5 className="text-lg font-medium w-1/5">Failed</h5>
// // // // // // //       </div>

// // // // // // //       {/* Employee Rows */}
// // // // // // //       {employees.map((emp) => (
// // // // // // //         <div
// // // // // // //           key={emp.id}
// // // // // // //           className="border-2 border-emerald-500 mb-2 py-2 px-4 flex justify-between rounded"
// // // // // // //         >
// // // // // // //           <h2 className="text-lg font-medium w-1/5">{emp.firstName}</h2>
// // // // // // //           <h3 className="text-lg font-medium w-1/5 text-blue-400">
// // // // // // //             {emp.taskCounts?.newTask ?? 0}
// // // // // // //           </h3>
// // // // // // //           <h5 className="text-lg font-medium w-1/5 text-yellow-400">
// // // // // // //             {emp.taskCounts?.active ?? 0}
// // // // // // //           </h5>
// // // // // // //           <h5 className="text-lg font-medium w-1/5 text-white">
// // // // // // //             {emp.taskCounts?.completed ?? 0}
// // // // // // //           </h5>
// // // // // // //           <h5 className="text-lg font-medium w-1/5 text-red-600">
// // // // // // //             {emp.taskCounts?.failed ?? 0}
// // // // // // //           </h5>
// // // // // // //         </div>
// // // // // // //       ))}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default AllTask;

// // // // // // /////finally///////////////////////////////////////////////////////////////////////////////////////////////////////
// // // // // // import React from "react";

// // // // // // const AllTask = ({ employees = [] }) => {
// // // // // //   return (
// // // // // //     <div className="bg-[#1c1c1c] p-5 rounded mt-5">
// // // // // //       <div className="bg-red-400 mb-2 py-2 px-4 flex justify-between rounded">
// // // // // //         <h2 className="text-lg font-medium w-1/5">Employee Name</h2>
// // // // // //         <h3 className="text-lg font-medium w-1/5">New Task</h3>
// // // // // //         <h5 className="text-lg font-medium w-1/5">Active Task</h5>
// // // // // //         <h5 className="text-lg font-medium w-1/5">Completed</h5>
// // // // // //         <h5 className="text-lg font-medium w-1/5">Failed</h5>
// // // // // //       </div>

// // // // // //       {employees.map((emp) => (
// // // // // //         <div
// // // // // //           key={emp.id}
// // // // // //           className="border-2 border-emerald-500 mb-2 py-2 px-4 flex justify-between rounded"
// // // // // //         >
// // // // // //           <h2 className="text-lg font-medium w-1/5">{emp.firstName}</h2>
// // // // // //           <h3 className="text-lg font-medium w-1/5 text-blue-400">
// // // // // //             {emp.taskCounts?.newTask ?? 0}
// // // // // //           </h3>
// // // // // //           <h5 className="text-lg font-medium w-1/5 text-yellow-400">
// // // // // //             {emp.taskCounts?.active ?? 0}
// // // // // //           </h5>
// // // // // //           <h5 className="text-lg font-medium w-1/5 text-white">
// // // // // //             {emp.taskCounts?.completed ?? 0}
// // // // // //           </h5>
// // // // // //           <h5 className="text-lg font-medium w-1/5 text-red-600">
// // // // // //             {emp.taskCounts?.failed ?? 0}
// // // // // //           </h5>
// // // // // //         </div>
// // // // // //       ))}
// // // // // //     </div>
// // // // // //   );
// // // // // // };

// // // // // // export default AllTask;

// // // // // ///
// // // // // import React from "react";

// // // // // const AllTask = ({ employees = [] }) => {
// // // // //   return (
// // // // //     <div className="bg-[#1C1C1C] p-5 rounded-xl mt-5 shadow-lg">
// // // // //       {/* Header Row */}
// // // // //       <div className="bg-red-500 mb-2 py-2 px-4 flex justify-between rounded text-white font-semibold">
// // // // //         <span className="w-1/5">Employee Name</span>
// // // // //         <span className="w-1/5">New Task</span>
// // // // //         <span className="w-1/5">Active Task</span>
// // // // //         <span className="w-1/5">Completed</span>
// // // // //         <span className="w-1/5">Failed</span>
// // // // //       </div>

// // // // //       {/* Employee Rows */}
// // // // //       {employees.map((emp) => (
// // // // //         <div
// // // // //           key={emp.id}
// // // // //           className="border-2 border-emerald-500 mb-2 py-2 px-4 flex justify-between rounded bg-gray-900 text-white"
// // // // //         >
// // // // //           <span className="w-1/5">{emp.firstName}</span>
// // // // //           <span className="w-1/5 text-blue-400">
// // // // //             {emp.taskCounts?.newTask ?? 0}
// // // // //           </span>
// // // // //           <span className="w-1/5 text-yellow-400">
// // // // //             {emp.taskCounts?.active ?? 0}
// // // // //           </span>
// // // // //           <span className="w-1/5 text-green-400">
// // // // //             {emp.taskCounts?.completed ?? 0}
// // // // //           </span>
// // // // //           <span className="w-1/5 text-red-400">
// // // // //             {emp.taskCounts?.failed ?? 0}
// // // // //           </span>
// // // // //         </div>
// // // // //       ))}
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default AllTask;

// // // // //
// // // // import React from "react";

// // // // const AllTask = ({ employees = [] }) => {
// // // //   if (!employees.length)
// // // //     return (
// // // //       <div className="text-gray-400 mt-10 text-center">No employees found</div>
// // // //     );

// // // //   return (
// // // //     <div className="mt-5 flex flex-wrap gap-5">
// // // //       {employees.map((emp) => (
// // // //         <div
// // // //           key={emp.id}
// // // //           className="flex-shrink-0 w-[300px] bg-[#2C2C2C] rounded-2xl p-5 shadow-lg hover:scale-105 transition-transform"
// // // //         >
// // // //           {/* Employee Info */}
// // // //           <div className="flex items-center gap-3 mb-4">
// // // //             <div className="bg-emerald-500 rounded-full w-10 h-10 flex items-center justify-center font-bold text-white">
// // // //               {emp.firstName[0]}
// // // //             </div>
// // // //             <h2 className="text-lg font-semibold">{emp.firstName}</h2>
// // // //           </div>

// // // //           {/* Task Counts */}
// // // //           <div className="flex flex-wrap gap-2">
// // // //             <div className="px-3 py-1 rounded-full bg-blue-400 text-white text-sm font-medium">
// // // //               New: {emp.taskCounts?.newTask ?? 0}
// // // //             </div>
// // // //             <div className="px-3 py-1 rounded-full bg-yellow-400 text-black text-sm font-medium">
// // // //               Active: {emp.taskCounts?.active ?? 0}
// // // //             </div>
// // // //             <div className="px-3 py-1 rounded-full bg-green-400 text-white text-sm font-medium">
// // // //               Completed: {emp.taskCounts?.completed ?? 0}
// // // //             </div>
// // // //             <div className="px-3 py-1 rounded-full bg-red-400 text-white text-sm font-medium">
// // // //               Failed: {emp.taskCounts?.failed ?? 0}
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       ))}
// // // //     </div>
// // // //   );
// // // // };

// // // // export default AllTask;

// // // //
// // // import React from "react";

// // // const AllTask = ({ employees = [] }) => {
// // //   return (
// // //     <div className="bg-[#1c1c1c] p-6 rounded-lg mt-6 w-full">
// // //       {/* Header */}
// // //       <div className="grid grid-cols-5 gap-4 bg-emerald-600 py-3 px-4 rounded-lg mb-3">
// // //         <h2 className="text-lg font-semibold text-white">Employee</h2>
// // //         <h3 className="text-lg font-semibold text-white text-center">New</h3>
// // //         <h3 className="text-lg font-semibold text-white text-center">Active</h3>
// // //         <h3 className="text-lg font-semibold text-white text-center">
// // //           Completed
// // //         </h3>
// // //         <h3 className="text-lg font-semibold text-white text-center">Failed</h3>
// // //       </div>

// // //       {/* Employees */}
// // //       {employees.map((emp) => (
// // //         <div
// // //           key={emp.id}
// // //           className="grid grid-cols-5 gap-4 py-3 px-4 mb-2 rounded-lg bg-[#2c2c2c] shadow-md"
// // //         >
// // //           <h2 className="text-lg font-medium text-white">{emp.firstName}</h2>
// // //           <h3 className="text-lg font-medium text-blue-400 text-center">
// // //             {emp.taskCounts?.newTask ?? 0}
// // //           </h3>
// // //           <h3 className="text-lg font-medium text-yellow-400 text-center">
// // //             {emp.taskCounts?.active ?? 0}
// // //           </h3>
// // //           <h3 className="text-lg font-medium text-green-400 text-center">
// // //             {emp.taskCounts?.completed ?? 0}
// // //           </h3>
// // //           <h3 className="text-lg font-medium text-red-500 text-center">
// // //             {emp.taskCounts?.failed ?? 0}
// // //           </h3>
// // //         </div>
// // //       ))}
// // //     </div>
// // //   );
// // // };

// // // export default AllTask;

// // ///
// // import React from "react";

// // const AllTask = ({ employees = [] }) => {
// //   return (
// //     <div className="bg-[#1c1c1c] p-6 rounded-lg mt-6 w-full max-h-[80vh] overflow-y-auto">
// //       {/* Header */}
// //       <div className="grid grid-cols-5 gap-4 bg-emerald-600 py-3 px-4 rounded-lg mb-3 sticky top-0 z-10">
// //         <h2 className="text-lg font-semibold text-white">Employee</h2>
// //         <h3 className="text-lg font-semibold text-white text-center">New</h3>
// //         <h3 className="text-lg font-semibold text-white text-center">Active</h3>
// //         <h3 className="text-lg font-semibold text-white text-center">
// //           Completed
// //         </h3>
// //         <h3 className="text-lg font-semibold text-white text-center">Failed</h3>
// //       </div>

// //       {/* Employees */}
// //       {employees.map((emp) => (
// //         <div
// //           key={emp.id}
// //           className="grid grid-cols-5 gap-4 py-3 px-4 mb-2 rounded-lg bg-[#2c2c2c] shadow-md"
// //         >
// //           <h2 className="text-lg font-medium text-white">{emp.firstName}</h2>
// //           <h3 className="text-lg font-medium text-blue-400 text-center">
// //             {emp.taskCounts?.newTask ?? 0}
// //           </h3>
// //           <h3 className="text-lg font-medium text-yellow-400 text-center">
// //             {emp.taskCounts?.active ?? 0}
// //           </h3>
// //           <h3 className="text-lg font-medium text-green-400 text-center">
// //             {emp.taskCounts?.completed ?? 0}
// //           </h3>
// //           <h3 className="text-lg font-medium text-red-500 text-center">
// //             {emp.taskCounts?.failed ?? 0}
// //           </h3>
// //         </div>
// //       ))}
// //     </div>
// //   );
// // };

// // export default AllTask;

// ////
// import React from "react";

// const AllTask = ({ employees = [] }) => {
//   if (!employees.length)
//     return (
//       <div className="text-gray-400 mt-6 text-center text-lg">
//         No employees available
//       </div>
//     );

//   return (
//     <div className="flex flex-col gap-6 w-full max-w-2xl mx-auto">
//       {employees.map((emp) => (
//         <div
//           key={emp.id}
//           className="bg-gray-900 rounded-2xl shadow-md p-6 flex flex-col gap-3"
//         >
//           <h2 className="text-xl font-semibold text-white">{emp.firstName}</h2>

//           <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-3">
//             <div className="bg-gray-800 text-white rounded-lg p-3 text-center">
//               <h3 className="text-sm font-medium">New Task</h3>
//               <p className="text-lg font-bold">
//                 {emp.taskCounts?.newTask ?? 0}
//               </p>
//             </div>
//             <div className="bg-gray-800 text-white rounded-lg p-3 text-center">
//               <h3 className="text-sm font-medium">Active</h3>
//               <p className="text-lg font-bold">{emp.taskCounts?.active ?? 0}</p>
//             </div>
//             <div className="bg-gray-800 text-white rounded-lg p-3 text-center">
//               <h3 className="text-sm font-medium">Completed</h3>
//               <p className="text-lg font-bold">
//                 {emp.taskCounts?.completed ?? 0}
//               </p>
//             </div>
//             <div className="bg-gray-800 text-white rounded-lg p-3 text-center">
//               <h3 className="text-sm font-medium">Failed</h3>
//               <p className="text-lg font-bold">{emp.taskCounts?.failed ?? 0}</p>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default AllTask;

import React from "react";

const AllTask = ({ employees = [] }) => {
  if (!employees.length)
    return (
      <div className="text-gray-400 mt-6 text-center text-lg">
        No employees available
      </div>
    );

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1400px] mx-auto">
      {employees.map((emp) => (
        <div
          key={emp.id}
          className="bg-gray-900 rounded-2xl shadow-lg p-7 flex flex-col gap-4"
        >
          <h2 className="text-xl font-semibold text-white">{emp.firstName}</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-3">
            <div className="bg-gray-800 text-white rounded-lg p-4 text-center">
              <h3 className="text-sm font-medium">New Task</h3>
              <p className="text-lg font-bold">
                {emp.taskCounts?.newTask ?? 0}
              </p>
            </div>
            <div className="bg-gray-800 text-white rounded-lg p-4 text-center">
              <h3 className="text-sm font-medium">Active</h3>
              <p className="text-lg font-bold">{emp.taskCounts?.active ?? 0}</p>
            </div>
            <div className="bg-gray-800 text-white rounded-lg p-4 text-center">
              <h3 className="text-sm font-medium">Completed</h3>
              <p className="text-lg font-bold">
                {emp.taskCounts?.completed ?? 0}
              </p>
            </div>
            <div className="bg-gray-800 text-white rounded-lg p-4 text-center">
              <h3 className="text-sm font-medium">Failed</h3>
              <p className="text-lg font-bold">{emp.taskCounts?.failed ?? 0}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AllTask;

//////landmark///////
