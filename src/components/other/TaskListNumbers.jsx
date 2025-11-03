// const TaskListNumbers = ({ data }) => {
//   if (!data?.taskCounts) return null; // safety check

//   const taskStats = [
//     {
//       label: "New Task",
//       value: data.taskCounts.newTask,
//       color: "bg-blue-400",
//       text: "text-white",
//     },
//     {
//       label: "Completed Task",
//       value: data.taskCounts.completed,
//       color: "bg-green-400",
//       text: "text-white",
//     },
//     {
//       label: "Accepted Task",
//       value: data.taskCounts.active,
//       color: "bg-yellow-400",
//       text: "text-black",
//     },
//     {
//       label: "Failed Task",
//       value: data.taskCounts.failed,
//       color: "bg-red-400",
//       text: "text-white",
//     },
//   ];

//   return (
//     <div className="flex mt-10 justify-between gap-5 flex-wrap">
//       {taskStats.map((task, idx) => (
//         <div
//           key={idx}
//           className={`rounded-xl w-[45%] py-6 px-9 shadow-md ${task.color}`}
//         >
//           <h2 className={`text-3xl font-bold ${task.text}`}>{task.value}</h2>
//           <h3 className={`text-xl mt-0.5 font-medium ${task.text}`}>
//             {task.label}
//           </h3>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default TaskListNumbers;

////finally///////////////////////////////////////////////////////////////////////////////////////////////////////
import React from "react";

const TaskListNumbers = ({ data }) => {
  if (!data?.taskCounts) return null;

  const taskStats = [
    {
      label: "New Task",
      value: data.taskCounts.newTask,
      color: "bg-blue-400",
      text: "text-white",
    },
    {
      label: "Active Task",
      value: data.taskCounts.active,
      color: "bg-yellow-400",
      text: "text-black",
    },
    {
      label: "Completed Task",
      value: data.taskCounts.completed,
      color: "bg-green-400",
      text: "text-white",
    },
    {
      label: "Failed Task",
      value: data.taskCounts.failed,
      color: "bg-red-400",
      text: "text-white",
    },
  ];

  return (
    <div className="flex gap-5 flex-wrap mt-10">
      {taskStats.map((task, idx) => (
        <div
          key={idx}
          className={`rounded-xl w-[45%] py-6 px-9 shadow-md ${task.color}`}
        >
          <h2 className={`text-3xl font-bold ${task.text}`}>{task.value}</h2>
          <h3 className={`text-xl mt-0.5 font-medium ${task.text}`}>
            {task.label}
          </h3>
        </div>
      ))}
    </div>
  );
};

export default TaskListNumbers;

//////landmark///////
