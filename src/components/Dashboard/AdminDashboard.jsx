// // import React from "react";
// // import Header from "../other/Header";
// // import CreateTask from "../other/CreateTask";
// // import AllTask from "../other/AllTask";

// // const AdminDashboard = ({ changeUser, employees, addTask }) => {
// //   // Create a fake "admin" data so Header displays correctly
// //   const adminData = { firstName: "Admin" };

// //   return (
// //     <div className="h-screen w-full p-7">
// //       <Header changeUser={changeUser} data={adminData} />
// //       <CreateTask employees={employees} addTask={addTask} />
// //       <AllTask employees={employees} />
// //     </div>
// //   );
// // };

// // export default AdminDashboard;

// ////finally///////////////////////////////////////////////////////////////////////////////////////////////////////
// import React from "react";
// import Header from "../other/Header";
// import CreateTask from "../other/CreateTask";
// import AllTask from "../other/AllTask";

// const AdminDashboard = ({ changeUser, employees, addTask }) => {
//   const adminData = { firstName: "Admin" };

//   return (
//     <div className="p-7 min-h-screen bg-[#1C1C1C]">
//       <Header changeUser={changeUser} data={adminData} />
//       <CreateTask employees={employees} addTask={addTask} />
//       <AllTask employees={employees} />
//     </div>
//   );
// };

// export default AdminDashboard;

///
import React, { useContext } from "react";
import Header from "../other/Header";
import CreateTask from "../other/CreateTask";
import AllTask from "../other/AllTask";
import { AuthContext } from "../../context/AuthProvider";

const AdminDashboard = () => {
  const { handleLogout, employees, assignTask } = useContext(AuthContext);

  const adminData = { firstName: "Admin" };

  return (
    <div className="p-7 min-h-screen bg-[#1C1C1C]">
      <Header changeUser={handleLogout} data={adminData} />
      <CreateTask employees={employees} addTask={assignTask} />
      <AllTask employees={employees} />
    </div>
  );
};

export default AdminDashboard;

//////landmark///////
