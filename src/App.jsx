// // // // // // // // // import React, { useState, useEffect } from "react";
// // // // // // // // // import Login from "./components/Auth/Login";
// // // // // // // // // import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
// // // // // // // // // import AdminDashboard from "./components/Dashboard/AdminDashboard";
// // // // // // // // // import {
// // // // // // // // //   getLocalStorage,
// // // // // // // // //   saveEmployees,
// // // // // // // // //   seedLocalStorage,
// // // // // // // // // } from "./utils/localStorage";

// // // // // // // // // const App = () => {
// // // // // // // // //   const [user, setUser] = useState(null);
// // // // // // // // //   const [employees, setEmployees] = useState([]);

// // // // // // // // //   useEffect(() => {
// // // // // // // // //     seedLocalStorage(); // ✅ ensure we have data
// // // // // // // // //     const { employees } = getLocalStorage();
// // // // // // // // //     setEmployees(employees || []);
// // // // // // // // //   }, []);

// // // // // // // // //   const handleLogin = (email, password) => {
// // // // // // // // //     if (email === "admin@me.com" && password === "123") {
// // // // // // // // //       setUser({ role: "admin" });
// // // // // // // // //     } else {
// // // // // // // // //       const employee = employees.find(
// // // // // // // // //         (e) => e.email === email && e.password === password
// // // // // // // // //       );
// // // // // // // // //       if (employee) setUser({ role: "employee", data: employee });
// // // // // // // // //       else alert("Invalid Credentials");
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   const changeUser = () => setUser(null);

// // // // // // // // //   const updateTaskStatus = (employeeId, taskIndex, newStatus) => {
// // // // // // // // //     setEmployees((prev) => {
// // // // // // // // //       const updatedEmployees = prev.map((emp) => {
// // // // // // // // //         if (emp.id !== employeeId) return emp;

// // // // // // // // //         const updatedTasks = emp.tasks.map((task, idx) => {
// // // // // // // // //           if (idx !== taskIndex) return task;

// // // // // // // // //           const next = {
// // // // // // // // //             ...task,
// // // // // // // // //             active: false,
// // // // // // // // //             newTask: false,
// // // // // // // // //             completed: false,
// // // // // // // // //             failed: false,
// // // // // // // // //           };
// // // // // // // // //           if (newStatus === "active") next.active = true;
// // // // // // // // //           if (newStatus === "newTask") next.newTask = true;
// // // // // // // // //           if (newStatus === "completed") next.completed = true;
// // // // // // // // //           if (newStatus === "failed") next.failed = true;
// // // // // // // // //           return next;
// // // // // // // // //         });

// // // // // // // // //         return {
// // // // // // // // //           ...emp,
// // // // // // // // //           tasks: updatedTasks,
// // // // // // // // //           taskCounts: {
// // // // // // // // //             newTask: updatedTasks.filter((t) => t.newTask).length,
// // // // // // // // //             active: updatedTasks.filter((t) => t.active).length,
// // // // // // // // //             completed: updatedTasks.filter((t) => t.completed).length,
// // // // // // // // //             failed: updatedTasks.filter((t) => t.failed).length,
// // // // // // // // //           },
// // // // // // // // //         };
// // // // // // // // //       });

// // // // // // // // //       saveEmployees(updatedEmployees); // ✅ persist
// // // // // // // // //       return updatedEmployees;
// // // // // // // // //     });
// // // // // // // // //   };

// // // // // // // // //   const addTask = (employeeId, task) => {
// // // // // // // // //     setEmployees((prev) => {
// // // // // // // // //       const updatedEmployees = prev.map((emp) => {
// // // // // // // // //         if (emp.id !== employeeId) return emp;

// // // // // // // // //         const updatedTasks = [
// // // // // // // // //           ...emp.tasks,
// // // // // // // // //           {
// // // // // // // // //             // standardize keys so Employee UI can read them
// // // // // // // // //             taskTitle: task.taskTitle ?? task.title ?? "Untitled task",
// // // // // // // // //             taskDescription: task.taskDescription ?? task.description ?? "",
// // // // // // // // //             taskDate: task.taskDate ?? task.date ?? "",
// // // // // // // // //             category: task.category ?? "General",
// // // // // // // // //             newTask: true,
// // // // // // // // //             active: false,
// // // // // // // // //             completed: false,
// // // // // // // // //             failed: false,
// // // // // // // // //           },
// // // // // // // // //         ];

// // // // // // // // //         return {
// // // // // // // // //           ...emp,
// // // // // // // // //           tasks: updatedTasks,
// // // // // // // // //           taskCounts: {
// // // // // // // // //             newTask: updatedTasks.filter((t) => t.newTask).length,
// // // // // // // // //             active: updatedTasks.filter((t) => t.active).length,
// // // // // // // // //             completed: updatedTasks.filter((t) => t.completed).length,
// // // // // // // // //             failed: updatedTasks.filter((t) => t.failed).length,
// // // // // // // // //           },
// // // // // // // // //         };
// // // // // // // // //       });

// // // // // // // // //       saveEmployees(updatedEmployees); // ✅ persist
// // // // // // // // //       return updatedEmployees;
// // // // // // // // //     });
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <>
// // // // // // // // //       {!user ? (
// // // // // // // // //         <Login handleLogin={handleLogin} />
// // // // // // // // //       ) : user.role === "admin" ? (
// // // // // // // // //         <AdminDashboard
// // // // // // // // //           changeUser={changeUser}
// // // // // // // // //           employees={employees}
// // // // // // // // //           setEmployees={setEmployees}
// // // // // // // // //           addTask={addTask}
// // // // // // // // //         />
// // // // // // // // //       ) : (
// // // // // // // // //         <EmployeeDashboard
// // // // // // // // //           changeUser={changeUser}
// // // // // // // // //           data={employees.find((emp) => emp.id === user.data.id)}
// // // // // // // // //           updateTaskStatus={updateTaskStatus}
// // // // // // // // //         />
// // // // // // // // //       )}
// // // // // // // // //     </>
// // // // // // // // //   );
// // // // // // // // // };

// // // // // // // // // export default App;

// // // // // // // // ///
// // // // // // // // import { useState, useContext } from "react";
// // // // // // // // import Login from "./components/Auth/Login";
// // // // // // // // import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
// // // // // // // // import AdminDashboard from "./components/Dashboard/AdminDashboard";
// // // // // // // // import { AuthContext } from "./context/AuthProvider";

// // // // // // // // const App = () => {
// // // // // // // //   const [user, setUser] = useState(null);
// // // // // // // //   const { employees, updateTaskStatus, assignTask } = useContext(AuthContext);

// // // // // // // //   const handleLogin = (email, password) => {
// // // // // // // //     if (email === "admin@me.com" && password === "123")
// // // // // // // //       setUser({ role: "admin" });
// // // // // // // //     else {
// // // // // // // //       const employee = employees.find(
// // // // // // // //         (e) => e.email === email && e.password === password
// // // // // // // //       );
// // // // // // // //       if (employee) setUser({ role: "employee", data: employee });
// // // // // // // //       else alert("Invalid Credentials");
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   const changeUser = () => setUser(null);

// // // // // // // //   return (
// // // // // // // //     <>
// // // // // // // //       {!user ? (
// // // // // // // //         <Login handleLogin={handleLogin} />
// // // // // // // //       ) : user.role === "admin" ? (
// // // // // // // //         <AdminDashboard
// // // // // // // //           changeUser={changeUser}
// // // // // // // //           employees={employees}
// // // // // // // //           addTask={assignTask}
// // // // // // // //         />
// // // // // // // //       ) : (
// // // // // // // //         <EmployeeDashboard
// // // // // // // //           changeUser={changeUser}
// // // // // // // //           data={employees.find((e) => e.id === user.data.id)}
// // // // // // // //           updateTaskStatus={updateTaskStatus}
// // // // // // // //         />
// // // // // // // //       )}
// // // // // // // //     </>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default App;

// // // // // // // //

// // // // // // // import React, { useContext, useEffect, useState } from "react";
// // // // // // // import { AuthContext } from "./context/AuthProvider";
// // // // // // // import Login from "./components/Auth/Login";
// // // // // // // import AdminDashboard from "./components/Dashboard/AdminDashboard";
// // // // // // // import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";

// // // // // // // const App = () => {
// // // // // // //   const { employees, updateTaskStatus, assignTask } = useContext(AuthContext);
// // // // // // //   const [currentUser, setCurrentUser] = useState(null);

// // // // // // //   useEffect(() => {
// // // // // // //     const saved = JSON.parse(localStorage.getItem("loggedInUser") || "null");
// // // // // // //     if (saved) setCurrentUser(saved);
// // // // // // //   }, []);

// // // // // // //   const handleLogin = (email, password) => {
// // // // // // //     const admin = JSON.parse(localStorage.getItem("admin") || "[]").find(
// // // // // // //       (a) => a.email === email && a.password === password
// // // // // // //     );
// // // // // // //     if (admin) {
// // // // // // //       setCurrentUser({ type: "admin", email });
// // // // // // //       localStorage.setItem(
// // // // // // //         "loggedInUser",
// // // // // // //         JSON.stringify({ type: "admin", email })
// // // // // // //       );
// // // // // // //       return;
// // // // // // //     }

// // // // // // //     const emp = employees.find(
// // // // // // //       (e) => e.email === email && e.password === password
// // // // // // //     );
// // // // // // //     if (emp) {
// // // // // // //       setCurrentUser({ type: "employee", id: emp.id });
// // // // // // //       localStorage.setItem(
// // // // // // //         "loggedInUser",
// // // // // // //         JSON.stringify({ type: "employee", id: emp.id })
// // // // // // //       );
// // // // // // //       return;
// // // // // // //     }

// // // // // // //     alert("Invalid credentials");
// // // // // // //   };

// // // // // // //   const changeUser = () => {
// // // // // // //     localStorage.removeItem("loggedInUser");
// // // // // // //     setCurrentUser(null);
// // // // // // //   };

// // // // // // //   if (!currentUser) return <Login handleLogin={handleLogin} />;

// // // // // // //   if (currentUser.type === "admin") {
// // // // // // //     return (
// // // // // // //       <AdminDashboard
// // // // // // //         changeUser={changeUser}
// // // // // // //         employees={employees}
// // // // // // //         addTask={assignTask}
// // // // // // //       />
// // // // // // //     );
// // // // // // //   }

// // // // // // //   const empData = employees.find((e) => e.id === currentUser.id);
// // // // // // //   return (
// // // // // // //     <EmployeeDashboard
// // // // // // //       data={empData}
// // // // // // //       updateTaskStatus={updateTaskStatus}
// // // // // // //       changeUser={changeUser}
// // // // // // //     />
// // // // // // //   );
// // // // // // // };

// // // // // // // export default App;

// // // // // // ///
// // // // // // import React, { useEffect, useState, useContext } from "react";
// // // // // // import Login from "./components/Auth/Login";
// // // // // // import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
// // // // // // import AdminDashboard from "./components/Dashboard/AdminDashboard";
// // // // // // import { AuthContext } from "./context/AuthProvider";

// // // // // // const App = () => {
// // // // // //   const { employees, updateTaskStatus, assignTask } = useContext(AuthContext);
// // // // // //   const [user, setUser] = useState(null);

// // // // // //   // Check localStorage for logged-in user
// // // // // //   useEffect(() => {
// // // // // //     const storedUser = JSON.parse(
// // // // // //       localStorage.getItem("loggedInUser") || "null"
// // // // // //     );
// // // // // //     if (storedUser) setUser(storedUser);
// // // // // //   }, []);

// // // // // //   const handleLogin = (email, password) => {
// // // // // //     // Check admin first
// // // // // //     const adminData = JSON.parse(localStorage.getItem("admin") || "[]").find(
// // // // // //       (a) => a.email === email && a.password === password
// // // // // //     );

// // // // // //     if (adminData) {
// // // // // //       localStorage.setItem(
// // // // // //         "loggedInUser",
// // // // // //         JSON.stringify({ type: "admin", ...adminData })
// // // // // //       );
// // // // // //       setUser({ type: "admin", ...adminData });
// // // // // //       return;
// // // // // //     }

// // // // // //     // Check employees
// // // // // //     const empData = employees.find(
// // // // // //       (e) => e.email === email && e.password === password
// // // // // //     );
// // // // // //     if (empData) {
// // // // // //       localStorage.setItem(
// // // // // //         "loggedInUser",
// // // // // //         JSON.stringify({ type: "employee", ...empData })
// // // // // //       );
// // // // // //       setUser({ type: "employee", ...empData });
// // // // // //       return;
// // // // // //     }

// // // // // //     alert("Invalid credentials!");
// // // // // //   };

// // // // // //   const handleLogout = () => {
// // // // // //     localStorage.removeItem("loggedInUser");
// // // // // //     setUser(null);
// // // // // //   };

// // // // // //   if (!user) return <Login handleLogin={handleLogin} />;

// // // // // //   if (user.type === "admin") {
// // // // // //     return (
// // // // // //       <AdminDashboard
// // // // // //         changeUser={handleLogout}
// // // // // //         employees={employees}
// // // // // //         addTask={assignTask}
// // // // // //       />
// // // // // //     );
// // // // // //   }

// // // // // //   if (user.type === "employee") {
// // // // // //     return (
// // // // // //       <EmployeeDashboard
// // // // // //         changeUser={handleLogout}
// // // // // //         data={user}
// // // // // //         updateTaskStatus={updateTaskStatus}
// // // // // //       />
// // // // // //     );
// // // // // //   }

// // // // // //   return null;
// // // // // // };

// // // // // // export default App;

// // // // // ///
// // // // // import React, { useState, useEffect } from "react";
// // // // // import Login from "./components/Auth/Login";
// // // // // import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
// // // // // import AdminDashboard from "./components/Dashboard/AdminDashboard";
// // // // // import {
// // // // //   seedLocalStorage,
// // // // //   getLocalStorage,
// // // // //   saveEmployees,
// // // // // } from "./utils/localStorage";

// // // // // const App = () => {
// // // // //   const [user, setUser] = useState(null);
// // // // //   const [employees, setEmployees] = useState([]);

// // // // //   useEffect(() => {
// // // // //     seedLocalStorage();
// // // // //     const { employees } = getLocalStorage();
// // // // //     setEmployees(employees || []);
// // // // //   }, []);

// // // // //   const handleLogin = (email, password) => {
// // // // //     if (email === "admin@me.com" && password === "123") {
// // // // //       setUser({ role: "admin" });
// // // // //       localStorage.setItem("loggedInUser", "admin");
// // // // //     } else {
// // // // //       const employee = employees.find(
// // // // //         (e) => e.email === email && e.password === password
// // // // //       );
// // // // //       if (employee) {
// // // // //         setUser({ role: "employee", data: employee });
// // // // //         localStorage.setItem("loggedInUser", employee.id);
// // // // //       } else {
// // // // //         alert("Invalid Credentials");
// // // // //       }
// // // // //     }
// // // // //   };

// // // // //   const changeUser = () => {
// // // // //     setUser(null);
// // // // //     localStorage.removeItem("loggedInUser");
// // // // //   };

// // // // //   const updateTaskStatus = (employeeId, taskIndex, newStatus) => {
// // // // //     setEmployees((prev) => {
// // // // //       const updatedEmployees = prev.map((emp) => {
// // // // //         if (emp.id !== employeeId) return emp;

// // // // //         const updatedTasks = emp.tasks.map((task, idx) => {
// // // // //           if (idx !== taskIndex) return task;
// // // // //           const t = {
// // // // //             ...task,
// // // // //             active: false,
// // // // //             newTask: false,
// // // // //             completed: false,
// // // // //             failed: false,
// // // // //           };
// // // // //           if (newStatus === "active") t.active = true;
// // // // //           else if (newStatus === "newTask") t.newTask = true;
// // // // //           else if (newStatus === "completed") t.completed = true;
// // // // //           else if (newStatus === "failed") t.failed = true;
// // // // //           return t;
// // // // //         });

// // // // //         return {
// // // // //           ...emp,
// // // // //           tasks: updatedTasks,
// // // // //           taskCounts: {
// // // // //             newTask: updatedTasks.filter((t) => t.newTask).length,
// // // // //             active: updatedTasks.filter((t) => t.active).length,
// // // // //             completed: updatedTasks.filter((t) => t.completed).length,
// // // // //             failed: updatedTasks.filter((t) => t.failed).length,
// // // // //           },
// // // // //         };
// // // // //       });
// // // // //       saveEmployees(updatedEmployees);
// // // // //       return updatedEmployees;
// // // // //     });
// // // // //   };

// // // // //   const addTask = (employeeId, task) => {
// // // // //     setEmployees((prev) => {
// // // // //       const updatedEmployees = prev.map((emp) => {
// // // // //         if (emp.id !== employeeId) return emp;

// // // // //         const updatedTasks = [
// // // // //           ...emp.tasks,
// // // // //           {
// // // // //             taskTitle: task.title || "Untitled Task",
// // // // //             taskDescription: task.description || "",
// // // // //             taskDate: task.date || "",
// // // // //             category: task.category || "General",
// // // // //             newTask: true,
// // // // //             active: false,
// // // // //             completed: false,
// // // // //             failed: false,
// // // // //           },
// // // // //         ];

// // // // //         return {
// // // // //           ...emp,
// // // // //           tasks: updatedTasks,
// // // // //           taskCounts: {
// // // // //             newTask: updatedTasks.filter((t) => t.newTask).length,
// // // // //             active: updatedTasks.filter((t) => t.active).length,
// // // // //             completed: updatedTasks.filter((t) => t.completed).length,
// // // // //             failed: updatedTasks.filter((t) => t.failed).length,
// // // // //           },
// // // // //         };
// // // // //       });
// // // // //       saveEmployees(updatedEmployees);
// // // // //       return updatedEmployees;
// // // // //     });
// // // // //   };

// // // // //   return !user ? (
// // // // //     <Login handleLogin={handleLogin} />
// // // // //   ) : user.role === "admin" ? (
// // // // //     <AdminDashboard
// // // // //       changeUser={changeUser}
// // // // //       employees={employees}
// // // // //       addTask={addTask}
// // // // //     />
// // // // //   ) : (
// // // // //     <EmployeeDashboard
// // // // //       changeUser={changeUser}
// // // // //       data={employees.find((e) => e.id === user.data.id)}
// // // // //       updateTaskStatus={updateTaskStatus}
// // // // //     />
// // // // //   );
// // // // // };

// // // // // export default App;

// // // // //
// // // // import React, { useState, useEffect } from "react";
// // // // import Login from "./components/Auth/Login";
// // // // import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
// // // // import AdminDashboard from "./components/Dashboard/AdminDashboard";
// // // // import {
// // // //   seedLocalStorage,
// // // //   getLocalStorage,
// // // //   saveEmployees,
// // // // } from "./utils/localStorage";

// // // // const App = () => {
// // // //   const [user, setUser] = useState(null);
// // // //   const [employees, setEmployees] = useState([]);

// // // //   // Seed localStorage and load employees on mount
// // // //   useEffect(() => {
// // // //     seedLocalStorage();
// // // //     const { employees } = getLocalStorage();
// // // //     setEmployees(employees || []);
// // // //   }, []);

// // // //   // Persist employees whenever they change
// // // //   useEffect(() => {
// // // //     if (employees && employees.length) {
// // // //       saveEmployees(employees);
// // // //     }
// // // //   }, [employees]);

// // // //   // const handleLogin = (email, password) => {
// // // //   //   seedLocalStorage(); // ensure localStorage is ready
// // // //   //   const { employees } = getLocalStorage();

// // // //   //   if (email.toLowerCase() === "admin@me.com" && password === "123") {
// // // //   //     setUser({ role: "admin" });
// // // //   //     localStorage.setItem("loggedInUser", "admin");
// // // //   //   } else {
// // // //   //     const employee = employees.find(
// // // //   //       (e) =>
// // // //   //         e.email.toLowerCase() === email.toLowerCase() &&
// // // //   //         e.password === password
// // // //   //     );
// // // //   //     if (employee) {
// // // //   //       setUser({ role: "employee", data: employee });
// // // //   //       localStorage.setItem("loggedInUser", employee.id);
// // // //   //     } else {
// // // //   //       alert("Invalid Credentials");
// // // //   //     }
// // // //   //   }
// // // //   // };

// // // //   const handleLogin = (email, password) => {
// // // //     seedLocalStorage(); // ensure localStorage is ready
// // // //     const { employees, admin } = getLocalStorage();

// // // //     // Admin login
// // // //     if (email.toLowerCase() === "admin@me.com" && password === "123") {
// // // //       setUser({ role: "admin" });
// // // //       localStorage.setItem("loggedInUser", "admin");
// // // //       return;
// // // //     }

// // // //     // Employee login
// // // //     const employee = employees.find(
// // // //       (e) =>
// // // //         e.email.toLowerCase() === email.toLowerCase() && e.password === password
// // // //     );

// // // //     if (employee) {
// // // //       setUser({ role: "employee", data: employee });
// // // //       localStorage.setItem("loggedInUser", employee.id);
// // // //     } else {
// // // //       alert("Invalid Credentials");
// // // //     }
// // // //   };

// // // //   const changeUser = () => {
// // // //     setUser(null);
// // // //     localStorage.removeItem("loggedInUser");
// // // //   };

// // // //   const updateTaskStatus = (employeeId, taskIndex, newStatus) => {
// // // //     setEmployees((prev) =>
// // // //       prev.map((emp) => {
// // // //         if (emp.id !== employeeId) return emp;

// // // //         const updatedTasks = emp.tasks.map((task, idx) => {
// // // //           if (idx !== taskIndex) return task;

// // // //           const t = {
// // // //             ...task,
// // // //             active: false,
// // // //             newTask: false,
// // // //             completed: false,
// // // //             failed: false,
// // // //           };

// // // //           if (newStatus === "active") t.active = true;
// // // //           else if (newStatus === "newTask") t.newTask = true;
// // // //           else if (newStatus === "completed") t.completed = true;
// // // //           else if (newStatus === "failed") t.failed = true;

// // // //           return t;
// // // //         });

// // // //         const taskCounts = {
// // // //           newTask: updatedTasks.filter((t) => t.newTask).length,
// // // //           active: updatedTasks.filter((t) => t.active).length,
// // // //           completed: updatedTasks.filter((t) => t.completed).length,
// // // //           failed: updatedTasks.filter((t) => t.failed).length,
// // // //         };

// // // //         return { ...emp, tasks: updatedTasks, taskCounts };
// // // //       })
// // // //     );
// // // //   };

// // // //   const addTask = (employeeId, task) => {
// // // //     setEmployees((prev) =>
// // // //       prev.map((emp) => {
// // // //         if (emp.id !== employeeId) return emp;

// // // //         const updatedTasks = [
// // // //           ...emp.tasks,
// // // //           {
// // // //             taskTitle: task.title ?? "Untitled Task",
// // // //             taskDescription: task.description ?? "",
// // // //             taskDate: task.date ?? "",
// // // //             category: task.category ?? "General",
// // // //             newTask: true,
// // // //             active: false,
// // // //             completed: false,
// // // //             failed: false,
// // // //           },
// // // //         ];

// // // //         const taskCounts = {
// // // //           newTask: updatedTasks.filter((t) => t.newTask).length,
// // // //           active: updatedTasks.filter((t) => t.active).length,
// // // //           completed: updatedTasks.filter((t) => t.completed).length,
// // // //           failed: updatedTasks.filter((t) => t.failed).length,
// // // //         };

// // // //         return { ...emp, tasks: updatedTasks, taskCounts };
// // // //       })
// // // //     );
// // // //   };

// // // //   return (
// // // //     <>
// // // //       {!user ? (
// // // //         <Login handleLogin={handleLogin} />
// // // //       ) : user.role === "admin" ? (
// // // //         <AdminDashboard
// // // //           changeUser={changeUser}
// // // //           employees={employees}
// // // //           addTask={addTask}
// // // //         />
// // // //       ) : (
// // // //         <EmployeeDashboard
// // // //           changeUser={changeUser}
// // // //           data={employees.find((emp) => emp.id === user.data.id)}
// // // //           updateTaskStatus={updateTaskStatus}
// // // //         />
// // // //       )}
// // // //     </>
// // // //   );
// // // // };

// // // // export default App;

// // // ///
// // // import React, { useState, useEffect, useContext } from "react";
// // // import Login from "./components/Auth/Login";
// // // import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
// // // import AdminDashboard from "./components/Dashboard/AdminDashboard";
// // // import { AuthContext } from "./context/AuthProvider";
// // // import { seedLocalStorage } from "./utils/localStorage";

// // // const App = () => {
// // //   const { employees } = useContext(AuthContext);
// // //   const [user, setUser] = useState(null);
// // //   const [isAdmin, setIsAdmin] = useState(false);

// // //   useEffect(() => {
// // //     seedLocalStorage();
// // //   }, []);

// // //   const handleLogin = (email, password) => {
// // //     const storedAdmin = JSON.parse(localStorage.getItem("admin") || "[]");
// // //     const storedEmployees = JSON.parse(
// // //       localStorage.getItem("employees") || "[]"
// // //     );

// // //     const admin = storedAdmin.find(
// // //       (a) => a.email === email && a.password === password
// // //     );
// // //     if (admin) {
// // //       setUser(admin);
// // //       setIsAdmin(true);
// // //       localStorage.setItem("loggedInUser", JSON.stringify(admin));
// // //       return;
// // //     }

// // //     const employee = storedEmployees.find(
// // //       (e) => e.email === email && e.password === password
// // //     );
// // //     if (employee) {
// // //       setUser(employee);
// // //       setIsAdmin(false);
// // //       localStorage.setItem("loggedInUser", JSON.stringify(employee));
// // //       return;
// // //     }

// // //     alert("Invalid credentials");
// // //   };

// // //   const handleLogout = () => {
// // //     setUser(null);
// // //     setIsAdmin(false);
// // //     localStorage.removeItem("loggedInUser");
// // //   };

// // //   if (!user) return <Login handleLogin={handleLogin} />;

// // //   return isAdmin ? (
// // //     <AdminDashboard
// // //       changeUser={handleLogout}
// // //       employees={employees}
// // //       addTask={() => {}}
// // //     />
// // //   ) : (
// // //     <EmployeeDashboard
// // //       changeUser={handleLogout}
// // //       data={user}
// // //       updateTaskStatus={() => {}}
// // //     />
// // //   );
// // // };

// // // export default App;

// // /////finally///////////////////////////////////////////////////////////////////////////////////////////////////////
// // import React, { useEffect, useState, useContext } from "react";
// // import Login from "./components/Auth/Login";
// // import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
// // import AdminDashboard from "./components/Dashboard/AdminDashboard";
// // import { AuthContext } from "./context/AuthProvider";
// // import { getLocalStorage } from "./utils/localStorage";

// // const App = () => {
// //   const { employees, updateTaskStatus, assignTask } = useContext(AuthContext);

// //   const [user, setUser] = useState(null);

// //   // Load logged-in user from localStorage
// //   useEffect(() => {
// //     const storedUser = localStorage.getItem("loggedInUser");
// //     if (storedUser) {
// //       try {
// //         setUser(JSON.parse(storedUser));
// //       } catch {
// //         localStorage.removeItem("loggedInUser"); // clear invalid value
// //       }
// //     }
// //   }, []);

// //   // const handleLogin = (email, password) => {
// //   //   const { admin } = getLocalStorage();

// //   //   // Check admin first
// //   //   const adminUser = admin.find(
// //   //     (a) => a.email === email && a.password === password
// //   //   );
// //   //   if (adminUser) {
// //   //     localStorage.setItem("loggedInUser", JSON.stringify(adminUser));
// //   //     setUser(adminUser);
// //   //     return;
// //   //   }

// //   //   // Check employee
// //   //   const employee = employees.find(
// //   //     (e) => e.email === email && e.password === password
// //   //   );
// //   //   if (employee) {
// //   //     localStorage.setItem("loggedInUser", JSON.stringify(employee));
// //   //     setUser(employee);
// //   //     return;
// //   //   }

// //   //   alert("Invalid credentials"); // fallback
// //   // };

// //   const handleLogin = (email, password) => {
// //     const { admin, employees } = getLocalStorage();

// //     const adminUser = admin.find(
// //       (a) => a.email === email && a.password === password
// //     );
// //     if (adminUser) {
// //       localStorage.setItem("loggedInUser", JSON.stringify(adminUser));
// //       setUser(adminUser);
// //       return;
// //     }

// //     const employee = employees.find(
// //       (e) => e.email === email && e.password === password
// //     );
// //     if (employee) {
// //       localStorage.setItem("loggedInUser", JSON.stringify(employee));
// //       setUser(employee);
// //       return;
// //     }

// //     alert("Invalid credentials");
// //   };

// //   const handleLogout = () => {
// //     localStorage.removeItem("loggedInUser");
// //     setUser(null);
// //   };

// //   if (!user) return <Login handleLogin={handleLogin} />;

// //   const isAdmin = user.email.includes("admin");

// //   return isAdmin ? (
// //     <AdminDashboard
// //       changeUser={handleLogout}
// //       employees={employees}
// //       addTask={assignTask}
// //     />
// //   ) : (
// //     <EmployeeDashboard
// //       changeUser={handleLogout}
// //       data={user}
// //       updateTaskStatus={updateTaskStatus}
// //     />
// //   );
// // };

// // export default App;

// ///
// import React, { useEffect, useState } from "react";
// import Login from "./components/Auth/Login";
// import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
// import AdminDashboard from "./components/Dashboard/AdminDashboard";
// import {
//   getLocalStorage,
//   saveEmployees,
//   seedLocalStorage,
// } from "./utils/localStorage";

// const App = () => {
//   const [user, setUser] = useState(null);
//   const [employees, setEmployees] = useState([]);

//   // ✅ Seed data & load employees
//   useEffect(() => {
//     seedLocalStorage();
//     const { employees } = getLocalStorage();
//     setEmployees(employees);

//     const storedUser = localStorage.getItem("loggedInUser");
//     if (storedUser) {
//       try {
//         setUser(JSON.parse(storedUser));
//       } catch {
//         localStorage.removeItem("loggedInUser");
//       }
//     }
//   }, []);

//   // ✅ Login Handler
//   const handleLogin = (email, password) => {
//     const { admin, employees } = getLocalStorage();

//     const adminUser = admin.find(
//       (a) => a.email === email && a.password === password
//     );
//     if (adminUser) {
//       localStorage.setItem("loggedInUser", JSON.stringify(adminUser));
//       setUser(adminUser);
//       return;
//     }

//     const employee = employees.find(
//       (e) => e.email === email && e.password === password
//     );
//     if (employee) {
//       localStorage.setItem("loggedInUser", JSON.stringify(employee));
//       setUser(employee);
//       return;
//     }

//     alert("Invalid credentials");
//   };

//   // ✅ Logout Handler
//   const handleLogout = () => {
//     localStorage.removeItem("loggedInUser");
//     setUser(null);
//   };

//   // ✅ Update Task Status
//   const updateTaskStatus = (employeeId, taskIndex, status) => {
//     const updatedEmployees = employees.map((emp) => {
//       if (emp.id === employeeId) {
//         const updatedTasks = emp.tasks.map((task, idx) => {
//           if (idx === taskIndex) {
//             return {
//               ...task,
//               active: status === "active",
//               newTask: status === "newTask",
//               completed: status === "completed",
//               failed: status === "failed",
//             };
//           }
//           return task;
//         });

//         // ✅ Recalculate taskCounts
//         const taskCounts = {
//           active: updatedTasks.filter((t) => t.active).length,
//           newTask: updatedTasks.filter((t) => t.newTask).length,
//           completed: updatedTasks.filter((t) => t.completed).length,
//           failed: updatedTasks.filter((t) => t.failed).length,
//         };

//         return { ...emp, tasks: updatedTasks, taskCounts };
//       }
//       return emp;
//     });

//     setEmployees(updatedEmployees);
//     saveEmployees(updatedEmployees);

//     // ✅ keep user state updated if employee
//     if (user && user.id === employeeId) {
//       const updatedUser = updatedEmployees.find((emp) => emp.id === employeeId);
//       setUser(updatedUser);
//       localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
//     }
//   };

//   // ✅ Assign Task (Admin)
//   const assignTask = (employeeId, task) => {
//     const updatedEmployees = employees.map((emp) => {
//       if (emp.id === employeeId) {
//         const newTask = {
//           taskTitle: task.title,
//           taskDescription: task.description,
//           taskDate: task.date,
//           category: task.category,
//           newTask: true,
//           active: false,
//           completed: false,
//           failed: false,
//         };

//         const updatedTasks = [...emp.tasks, newTask];

//         const taskCounts = {
//           active: updatedTasks.filter((t) => t.active).length,
//           newTask: updatedTasks.filter((t) => t.newTask).length,
//           completed: updatedTasks.filter((t) => t.completed).length,
//           failed: updatedTasks.filter((t) => t.failed).length,
//         };

//         return { ...emp, tasks: updatedTasks, taskCounts };
//       }
//       return emp;
//     });

//     setEmployees(updatedEmployees);
//     saveEmployees(updatedEmployees);
//   };

//   // ✅ If not logged in → show login page
//   if (!user) return <Login handleLogin={handleLogin} />;

//   // ✅ Identify Admin vs Employee
//   const isAdmin = user.email.includes("admin");

//   return isAdmin ? (
//     <AdminDashboard
//       changeUser={handleLogout}
//       employees={employees}
//       addTask={assignTask}
//     />
//   ) : (
//     <EmployeeDashboard
//       changeUser={handleLogout}
//       data={user}
//       updateTaskStatus={updateTaskStatus}
//     />
//   );
// };

// export default App;

////
import React, { useContext } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  const {
    user,
    handleLogin,
    handleLogout,
    employees,
    assignTask,
    updateTaskStatus,
  } = useContext(AuthContext);

  if (!user) return <Login handleLogin={handleLogin} />;

  // const isAdmin = user.email.includes("admin");
  const isAdmin = user?.email?.includes("admin");

  return isAdmin ? (
    <AdminDashboard
      changeUser={handleLogout}
      employees={employees}
      addTask={assignTask}
    />
  ) : (
    <EmployeeDashboard
      changeUser={handleLogout}
      data={user}
      updateTaskStatus={updateTaskStatus}
    />
  );
};

export default App;

//////landmark///////
