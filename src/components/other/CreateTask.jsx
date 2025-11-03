// // // // import { useState } from "react";

// // // // const CreateTask = ({ employees = [], addTask }) => {
// // // //   const [employeeId, setEmployeeId] = useState("");
// // // //   const [title, setTitle] = useState("");
// // // //   const [description, setDescription] = useState("");
// // // //   const [date, setDate] = useState("");
// // // //   const [category, setCategory] = useState("");

// // // //   const resetForm = () => {
// // // //     setEmployeeId("");
// // // //     setTitle("");
// // // //     setDescription("");
// // // //     setDate("");
// // // //     setCategory("");
// // // //   };

// // // //   const handleSubmit = (e) => {
// // // //     e.preventDefault();
// // // //     if (!employeeId) {
// // // //       alert("Please select an employee");
// // // //       return;
// // // //     }

// // // //     addTask(Number(employeeId), { title, description, date, category });
// // // //     resetForm();
// // // //   };

// // // //   return (
// // // //     <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
// // // //       <h2 className="text-xl font-semibold mb-4 text-white">Create New Task</h2>

// // // //       <form onSubmit={handleSubmit} className="flex flex-col gap-4">
// // // //         {/* Employee Selection */}
// // // //         <label className="text-gray-300 text-sm font-medium" htmlFor="employee">
// // // //           Assign to:
// // // //         </label>
// // // //         <select
// // // //           id="employee"
// // // //           value={employeeId}
// // // //           onChange={(e) => setEmployeeId(e.target.value)}
// // // //           className="p-2 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
// // // //           required
// // // //         >
// // // //           <option value="">Select Employee</option>
// // // //           {employees.map((emp) => (
// // // //             <option key={emp.id} value={emp.id}>
// // // //               {emp.firstName} ({emp.email})
// // // //             </option>
// // // //           ))}
// // // //         </select>

// // // //         {/* Title */}
// // // //         <label className="text-gray-300 text-sm font-medium" htmlFor="title">
// // // //           Task Title:
// // // //         </label>
// // // //         <input
// // // //           id="title"
// // // //           type="text"
// // // //           placeholder="Enter task title"
// // // //           value={title}
// // // //           onChange={(e) => setTitle(e.target.value)}
// // // //           required
// // // //           className="p-2 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
// // // //         />

// // // //         {/* Description */}
// // // //         <label
// // // //           className="text-gray-300 text-sm font-medium"
// // // //           htmlFor="description"
// // // //         >
// // // //           Description:
// // // //         </label>
// // // //         <textarea
// // // //           id="description"
// // // //           placeholder="Enter task description"
// // // //           value={description}
// // // //           onChange={(e) => setDescription(e.target.value)}
// // // //           required
// // // //           className="p-2 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
// // // //         />

// // // //         {/* Date */}
// // // //         <label className="text-gray-300 text-sm font-medium" htmlFor="date">
// // // //           Due Date:
// // // //         </label>
// // // //         <input
// // // //           id="date"
// // // //           type="date"
// // // //           value={date}
// // // //           onChange={(e) => setDate(e.target.value)}
// // // //           required
// // // //           className="p-2 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
// // // //         />

// // // //         {/* Category */}
// // // //         <label className="text-gray-300 text-sm font-medium" htmlFor="category">
// // // //           Category:
// // // //         </label>
// // // //         <select
// // // //           id="category"
// // // //           value={category}
// // // //           onChange={(e) => setCategory(e.target.value)}
// // // //           className="p-2 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
// // // //           required
// // // //         >
// // // //           <option value="">Select Category</option>
// // // //           <option value="Work">Work</option>
// // // //           <option value="Personal">Personal</option>
// // // //           <option value="Urgent">Urgent</option>
// // // //           <option value="Other">Other</option>
// // // //         </select>

// // // //         {/* Submit Button */}
// // // //         <button
// // // //           type="submit"
// // // //           className="bg-blue-600 hover:bg-blue-700 p-2 rounded-lg mt-2 text-white font-medium transition duration-200"
// // // //         >
// // // //           Assign Task
// // // //         </button>
// // // //       </form>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default CreateTask;

// // // ////finally///////////////////////////////////////////////////////////////////////////////////////////////////////
// // // import { useState } from "react";

// // // const CreateTask = ({ employees = [], addTask }) => {
// // //   const [employeeId, setEmployeeId] = useState("");
// // //   const [title, setTitle] = useState("");
// // //   const [description, setDescription] = useState("");
// // //   const [date, setDate] = useState("");
// // //   const [category, setCategory] = useState("");

// // //   const resetForm = () => {
// // //     setEmployeeId("");
// // //     setTitle("");
// // //     setDescription("");
// // //     setDate("");
// // //     setCategory("");
// // //   };

// // //   const handleSubmit = (e) => {
// // //     e.preventDefault();
// // //     if (!employeeId) {
// // //       alert("Please select an employee");
// // //       return;
// // //     }

// // //     addTask(Number(employeeId), { title, description, date, category });
// // //     resetForm();
// // //   };

// // //   return (
// // //     <div className="bg-gray-900 p-6 rounded-lg shadow-lg mb-6">
// // //       <h2 className="text-xl font-semibold mb-4 text-white">Create New Task</h2>
// // //       <form onSubmit={handleSubmit} className="flex flex-col gap-4">
// // //         <select
// // //           value={employeeId}
// // //           onChange={(e) => setEmployeeId(e.target.value)}
// // //           className="p-2 rounded bg-gray-800 text-white focus:outline-none"
// // //           required
// // //         >
// // //           <option value="">Select Employee</option>
// // //           {employees.map((emp) => (
// // //             <option key={emp.id} value={emp.id}>
// // //               {emp.firstName} ({emp.email})
// // //             </option>
// // //           ))}
// // //         </select>

// // //         <input
// // //           type="text"
// // //           placeholder="Task Title"
// // //           value={title}
// // //           onChange={(e) => setTitle(e.target.value)}
// // //           className="p-2 rounded bg-gray-800 text-white focus:outline-none"
// // //           required
// // //         />
// // //         <textarea
// // //           placeholder="Task Description"
// // //           value={description}
// // //           onChange={(e) => setDescription(e.target.value)}
// // //           className="p-2 rounded bg-gray-800 text-white focus:outline-none"
// // //           required
// // //         />
// // //         <input
// // //           type="date"
// // //           value={date}
// // //           onChange={(e) => setDate(e.target.value)}
// // //           className="p-2 rounded bg-gray-800 text-white focus:outline-none"
// // //           required
// // //         />
// // //         <select
// // //           value={category}
// // //           onChange={(e) => setCategory(e.target.value)}
// // //           className="p-2 rounded bg-gray-800 text-white focus:outline-none"
// // //           required
// // //         >
// // //           <option value="">Select Category</option>
// // //           <option value="Work">Work</option>
// // //           <option value="Personal">Personal</option>
// // //           <option value="Urgent">Urgent</option>
// // //           <option value="Other">Other</option>
// // //         </select>

// // //         <button className="bg-blue-600 hover:bg-blue-700 p-2 rounded text-white font-medium">
// // //           Assign Task
// // //         </button>
// // //       </form>
// // //     </div>
// // //   );
// // // };

// // // export default CreateTask;

// // //
// // import { useState } from "react";

// // const CreateTask = ({ employees = [], addTask }) => {
// //   const [employeeId, setEmployeeId] = useState("");
// //   const [title, setTitle] = useState("");
// //   const [description, setDescription] = useState("");
// //   const [date, setDate] = useState("");
// //   const [category, setCategory] = useState("");

// //   const resetForm = () => {
// //     setEmployeeId("");
// //     setTitle("");
// //     setDescription("");
// //     setDate("");
// //     setCategory("");
// //   };

// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     if (!employeeId) return alert("Please select an employee");

// //     addTask(Number(employeeId), { title, description, date, category });
// //     resetForm();
// //   };

// //   return (
// //     <div className="bg-gray-900 p-6 rounded-lg shadow-lg mb-6">
// //       <h2 className="text-xl font-semibold mb-4 text-white">Create New Task</h2>
// //       <form onSubmit={handleSubmit} className="flex flex-col gap-4">
// //         <select
// //           value={employeeId}
// //           onChange={(e) => setEmployeeId(e.target.value)}
// //           className="p-2 rounded bg-gray-800 text-white focus:outline-none"
// //           required
// //         >
// //           <option value="">Select Employee</option>
// //           {employees.map((emp) => (
// //             <option key={emp.id} value={emp.id}>
// //               {emp.firstName} ({emp.email})
// //             </option>
// //           ))}
// //         </select>

// //         <input
// //           type="text"
// //           placeholder="Task Title"
// //           value={title}
// //           onChange={(e) => setTitle(e.target.value)}
// //           className="p-2 rounded bg-gray-800 text-white focus:outline-none"
// //           required
// //         />
// //         <textarea
// //           placeholder="Task Description"
// //           value={description}
// //           onChange={(e) => setDescription(e.target.value)}
// //           className="p-2 rounded bg-gray-800 text-white focus:outline-none"
// //           required
// //         />
// //         <input
// //           type="date"
// //           value={date}
// //           onChange={(e) => setDate(e.target.value)}
// //           className="p-2 rounded bg-gray-800 text-white focus:outline-none"
// //           required
// //         />
// //         <select
// //           value={category}
// //           onChange={(e) => setCategory(e.target.value)}
// //           className="p-2 rounded bg-gray-800 text-white focus:outline-none"
// //           required
// //         >
// //           <option value="">Select Category</option>
// //           <option value="Work">Work</option>
// //           <option value="Personal">Personal</option>
// //           <option value="Urgent">Urgent</option>
// //           <option value="Other">Other</option>
// //         </select>

// //         <button className="bg-blue-600 hover:bg-blue-700 p-2 rounded text-white font-medium">
// //           Assign Task
// //         </button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default CreateTask;

// ///
// import { useState } from "react";

// const CreateTask = ({ employees = [], addTask }) => {
//   const [employeeId, setEmployeeId] = useState("");
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [date, setDate] = useState("");
//   const [category, setCategory] = useState("");

//   const resetForm = () => {
//     setEmployeeId("");
//     setTitle("");
//     setDescription("");
//     setDate("");
//     setCategory("");
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!employeeId) {
//       alert("Please select an employee");
//       return;
//     }

//     addTask(Number(employeeId), {
//       taskTitle: title,
//       taskDescription: description,
//       taskDate: date,
//       category,
//     });

//     resetForm();
//   };

//   return (
//     <div className="bg-gray-900 p-6 rounded-xl shadow-lg mb-6">
//       <h2 className="text-xl font-semibold mb-4 text-white">Assign New Task</h2>
//       <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//         <select
//           value={employeeId}
//           onChange={(e) => setEmployeeId(e.target.value)}
//           className="p-2 rounded bg-gray-800 text-white"
//           required
//         >
//           <option value="">Select Employee</option>
//           {employees.map((emp) => (
//             <option key={emp.id} value={emp.id}>
//               {emp.firstName} ({emp.email})
//             </option>
//           ))}
//         </select>

//         <input
//           type="text"
//           placeholder="Task Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="p-2 rounded bg-gray-800 text-white"
//           required
//         />
//         <textarea
//           placeholder="Task Description"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           className="p-2 rounded bg-gray-800 text-white"
//           required
//         />
//         <input
//           type="date"
//           value={date}
//           onChange={(e) => setDate(e.target.value)}
//           className="p-2 rounded bg-gray-800 text-white"
//           required
//         />
//         <select
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//           className="p-2 rounded bg-gray-800 text-white"
//           required
//         >
//           <option value="">Select Category</option>
//           <option value="Work">Work</option>
//           <option value="Personal">Personal</option>
//           <option value="Urgent">Urgent</option>
//           <option value="Other">Other</option>
//         </select>

//         <button className="bg-blue-600 hover:bg-blue-700 p-2 rounded text-white font-medium transition">
//           Assign Task
//         </button>
//       </form>
//     </div>
//   );
// };

// export default CreateTask;

///
import React, { useState } from "react";

const CreateTask = ({ employees = [], addTask }) => {
  const [employeeId, setEmployeeId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");

  const resetForm = () => {
    setEmployeeId("");
    setTitle("");
    setDescription("");
    setDate("");
    setCategory("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!employeeId) {
      alert("Please select an employee");
      return;
    }

    addTask(Number(employeeId), { title, description, date, category });
    resetForm();
  };

  return (
    <div className="bg-gray-900 p-7 rounded-2xl shadow-lg mb-6 w-full max-w-[1400px] mx-auto">
      <h2 className="text-2xl font-semibold mb-4 text-white">
        Assign New Task
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <select
          value={employeeId}
          onChange={(e) => setEmployeeId(e.target.value)}
          className="p-3 rounded bg-gray-800 text-white focus:outline-none"
          required
        >
          <option value="">Select Employee</option>
          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.firstName} ({emp.email})
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="p-3 rounded bg-gray-800 text-white focus:outline-none"
          required
        />
        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="p-3 rounded bg-gray-800 text-white focus:outline-none"
          required
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="p-3 rounded bg-gray-800 text-white focus:outline-none"
          required
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-3 rounded bg-gray-800 text-white focus:outline-none"
          required
        >
          <option value="">Select Category</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Urgent">Urgent</option>
          <option value="Other">Other</option>
        </select>

        <button className="bg-blue-600 hover:bg-blue-700 p-3 rounded text-white font-medium transition">
          Assign Task
        </button>
      </form>
    </div>
  );
};

export default CreateTask;

//////landmark///////
