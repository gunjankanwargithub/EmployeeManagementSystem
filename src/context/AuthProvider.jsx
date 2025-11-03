// // // // // // // // import React, { createContext, useEffect, useState } from "react";
// // // // // // // // import {
// // // // // // // //   seedLocalStorage,
// // // // // // // //   getLocalStorage,
// // // // // // // //   saveEmployees,
// // // // // // // // } from "../utils/localStorage";

// // // // // // // // export const AuthContext = createContext(null);

// // // // // // // // const AuthProvider = ({ children }) => {
// // // // // // // //   const [employees, setEmployees] = useState([]);

// // // // // // // //   // Initialize once
// // // // // // // //   useEffect(() => {
// // // // // // // //     seedLocalStorage(); // ✅ updated name
// // // // // // // //     const { employees } = getLocalStorage();
// // // // // // // //     setEmployees(employees || []);
// // // // // // // //   }, []);

// // // // // // // //   // Persist whenever employees change
// // // // // // // //   useEffect(() => {
// // // // // // // //     if (employees && employees.length) {
// // // // // // // //       saveEmployees(employees);
// // // // // // // //     }
// // // // // // // //   }, [employees]);

// // // // // // // //   const recalcCounts = (tasks) => ({
// // // // // // // //     newTask: tasks.filter((t) => t.newTask).length,
// // // // // // // //     active: tasks.filter((t) => t.active).length,
// // // // // // // //     completed: tasks.filter((t) => t.completed).length,
// // // // // // // //     failed: tasks.filter((t) => t.failed).length,
// // // // // // // //   });

// // // // // // // //   const updateTaskStatus = (employeeId, taskIndex, newStatus) => {
// // // // // // // //     setEmployees((prev) =>
// // // // // // // //       prev.map((emp) => {
// // // // // // // //         if (emp.id !== employeeId) return emp;

// // // // // // // //         const updatedTasks = emp.tasks.map((task, idx) => {
// // // // // // // //           if (idx !== taskIndex) return task;

// // // // // // // //           const t = {
// // // // // // // //             ...task,
// // // // // // // //             active: false,
// // // // // // // //             newTask: false,
// // // // // // // //             completed: false,
// // // // // // // //             failed: false,
// // // // // // // //           };

// // // // // // // //           if (newStatus === "active") t.active = true;
// // // // // // // //           else if (newStatus === "newTask") t.newTask = true;
// // // // // // // //           else if (newStatus === "completed") t.completed = true;
// // // // // // // //           else if (newStatus === "failed") t.failed = true;

// // // // // // // //           return t;
// // // // // // // //         });

// // // // // // // //         return {
// // // // // // // //           ...emp,
// // // // // // // //           tasks: updatedTasks,
// // // // // // // //           taskCounts: recalcCounts(updatedTasks),
// // // // // // // //         };
// // // // // // // //       })
// // // // // // // //     );
// // // // // // // //   };

// // // // // // // //   const assignTask = (firstName, task) => {
// // // // // // // //     setEmployees((prev) =>
// // // // // // // //       prev.map((emp) => {
// // // // // // // //         if (emp.firstName !== firstName) return emp;

// // // // // // // //         const newTask = {
// // // // // // // //           ...task,
// // // // // // // //           newTask: true,
// // // // // // // //           active: false,
// // // // // // // //           completed: false,
// // // // // // // //           failed: false,
// // // // // // // //         };

// // // // // // // //         const updatedTasks = [...emp.tasks, newTask];
// // // // // // // //         return {
// // // // // // // //           ...emp,
// // // // // // // //           tasks: updatedTasks,
// // // // // // // //           taskCounts: recalcCounts(updatedTasks),
// // // // // // // //         };
// // // // // // // //       })
// // // // // // // //     );
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <AuthContext.Provider
// // // // // // // //       value={{ employees, setEmployees, updateTaskStatus, assignTask }}
// // // // // // // //     >
// // // // // // // //       {children}
// // // // // // // //     </AuthContext.Provider>
// // // // // // // //   );
// // // // // // // // };

// // // // // // // // export default AuthProvider;

// // // // // // // //
// // // // // // // import React, { createContext, useEffect, useState } from "react";
// // // // // // // import {
// // // // // // //   seedLocalStorage,
// // // // // // //   getLocalStorage,
// // // // // // //   saveEmployees,
// // // // // // // } from "../utils/localStorage";

// // // // // // // export const AuthContext = createContext(null);

// // // // // // // const AuthProvider = ({ children }) => {
// // // // // // //   const [employees, setEmployees] = useState([]);

// // // // // // //   useEffect(() => {
// // // // // // //     seedLocalStorage();
// // // // // // //     const { employees } = getLocalStorage();
// // // // // // //     setEmployees(employees || []);
// // // // // // //   }, []);

// // // // // // //   useEffect(() => {
// // // // // // //     if (employees && employees.length) saveEmployees(employees);
// // // // // // //   }, [employees]);

// // // // // // //   const recalcCounts = (tasks) => ({
// // // // // // //     newTask: tasks.filter((t) => t.newTask).length,
// // // // // // //     active: tasks.filter((t) => t.active).length,
// // // // // // //     completed: tasks.filter((t) => t.completed).length,
// // // // // // //     failed: tasks.filter((t) => t.failed).length,
// // // // // // //   });

// // // // // // //   const updateTaskStatus = (employeeId, taskIndex, newStatus) => {
// // // // // // //     setEmployees((prev) =>
// // // // // // //       prev.map((emp) => {
// // // // // // //         if (emp.id !== employeeId) return emp;

// // // // // // //         const updatedTasks = emp.tasks.map((task, idx) => {
// // // // // // //           if (idx !== taskIndex) return task;

// // // // // // //           const t = {
// // // // // // //             ...task,
// // // // // // //             active: false,
// // // // // // //             newTask: false,
// // // // // // //             completed: false,
// // // // // // //             failed: false,
// // // // // // //           };
// // // // // // //           if (newStatus === "active") t.active = true;
// // // // // // //           else if (newStatus === "newTask") t.newTask = true;
// // // // // // //           else if (newStatus === "completed") t.completed = true;
// // // // // // //           else if (newStatus === "failed") t.failed = true;
// // // // // // //           return t;
// // // // // // //         });

// // // // // // //         return {
// // // // // // //           ...emp,
// // // // // // //           tasks: updatedTasks,
// // // // // // //           taskCounts: recalcCounts(updatedTasks),
// // // // // // //         };
// // // // // // //       })
// // // // // // //     );
// // // // // // //   };

// // // // // // //   const assignTask = (employeeId, task) => {
// // // // // // //     setEmployees((prev) =>
// // // // // // //       prev.map((emp) => {
// // // // // // //         if (emp.id !== employeeId) return emp;

// // // // // // //         const newTask = {
// // // // // // //           ...task,
// // // // // // //           newTask: true,
// // // // // // //           active: false,
// // // // // // //           completed: false,
// // // // // // //           failed: false,
// // // // // // //         };
// // // // // // //         const updatedTasks = [...emp.tasks, newTask];
// // // // // // //         return {
// // // // // // //           ...emp,
// // // // // // //           tasks: updatedTasks,
// // // // // // //           taskCounts: recalcCounts(updatedTasks),
// // // // // // //         };
// // // // // // //       })
// // // // // // //     );
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <AuthContext.Provider value={{ employees, updateTaskStatus, assignTask }}>
// // // // // // //       {children}
// // // // // // //     </AuthContext.Provider>
// // // // // // //   );
// // // // // // // };

// // // // // // // export default AuthProvider;

// // // // // // //
// // // // // // import React, { createContext, useEffect, useState } from "react";

// // // // // // // Utils
// // // // // // import {
// // // // // //   seedLocalStorage,
// // // // // //   saveEmployees,
// // // // // //   getLocalStorage,
// // // // // // } from "../utils/localStorage";

// // // // // // export const AuthContext = createContext(null);

// // // // // // const AuthProvider = ({ children }) => {
// // // // // //   const [employees, setEmployees] = useState([]);

// // // // // //   useEffect(() => {
// // // // // //     seedLocalStorage();
// // // // // //     const { employees: storedEmployees } = getLocalStorage();
// // // // // //     setEmployees(storedEmployees || []);
// // // // // //   }, []);

// // // // // //   useEffect(() => {
// // // // // //     saveEmployees(employees);
// // // // // //   }, [employees]);

// // // // // //   const recalcCounts = (tasks) => ({
// // // // // //     newTask: tasks.filter((t) => t.newTask).length,
// // // // // //     active: tasks.filter((t) => t.active).length,
// // // // // //     completed: tasks.filter((t) => t.completed).length,
// // // // // //     failed: tasks.filter((t) => t.failed).length,
// // // // // //   });

// // // // // //   const updateTaskStatus = (employeeId, taskIndex, newStatus) => {
// // // // // //     setEmployees((prev) =>
// // // // // //       prev.map((emp) => {
// // // // // //         if (emp.id !== employeeId) return emp;

// // // // // //         const updatedTasks = emp.tasks.map((task, idx) => {
// // // // // //           if (idx !== taskIndex) return task;

// // // // // //           const t = {
// // // // // //             ...task,
// // // // // //             active: false,
// // // // // //             newTask: false,
// // // // // //             completed: false,
// // // // // //             failed: false,
// // // // // //           };
// // // // // //           if (newStatus === "active") t.active = true;
// // // // // //           else if (newStatus === "newTask") t.newTask = true;
// // // // // //           else if (newStatus === "completed") t.completed = true;
// // // // // //           else if (newStatus === "failed") t.failed = true;
// // // // // //           return t;
// // // // // //         });

// // // // // //         return {
// // // // // //           ...emp,
// // // // // //           tasks: updatedTasks,
// // // // // //           taskCounts: recalcCounts(updatedTasks),
// // // // // //         };
// // // // // //       })
// // // // // //     );
// // // // // //   };

// // // // // //   const assignTask = (employeeId, task) => {
// // // // // //     setEmployees((prev) =>
// // // // // //       prev.map((emp) => {
// // // // // //         if (emp.id !== employeeId) return emp;

// // // // // //         const newTask = {
// // // // // //           taskTitle: task.title ?? task.taskTitle ?? "Untitled Task",
// // // // // //           taskDescription: task.description ?? task.taskDescription ?? "",
// // // // // //           taskDate: task.date ?? task.taskDate ?? "",
// // // // // //           category: task.category ?? "General",
// // // // // //           newTask: true,
// // // // // //           active: false,
// // // // // //           completed: false,
// // // // // //           failed: false,
// // // // // //         };

// // // // // //         const updatedTasks = [...emp.tasks, newTask];
// // // // // //         return {
// // // // // //           ...emp,
// // // // // //           tasks: updatedTasks,
// // // // // //           taskCounts: recalcCounts(updatedTasks),
// // // // // //         };
// // // // // //       })
// // // // // //     );
// // // // // //   };

// // // // // //   return (
// // // // // //     <AuthContext.Provider
// // // // // //       value={{ employees, setEmployees, updateTaskStatus, assignTask }}
// // // // // //     >
// // // // // //       {children}
// // // // // //     </AuthContext.Provider>
// // // // // //   );
// // // // // // };

// // // // // // export default AuthProvider;

// // // // // ///
// // // // // import React, { createContext, useEffect, useState } from "react";
// // // // // import {
// // // // //   seedLocalStorage,
// // // // //   getLocalStorage,
// // // // //   saveEmployees,
// // // // // } from "../utils/localStorage";

// // // // // export const AuthContext = createContext();

// // // // // const AuthProvider = ({ children }) => {
// // // // //   const [employees, setEmployees] = useState([]);
// // // // //   const [user, setUser] = useState(null);

// // // // //   useEffect(() => {
// // // // //     seedLocalStorage();
// // // // //     const { employees } = getLocalStorage();
// // // // //     setEmployees(employees || []);

// // // // //     // check if logged in user exists in localStorage
// // // // //     const storedUser = JSON.parse(
// // // // //       localStorage.getItem("loggedInUser") || "null"
// // // // //     );
// // // // //     if (storedUser) setUser(storedUser);
// // // // //   }, []);

// // // // //   useEffect(() => {
// // // // //     if (employees.length) saveEmployees(employees);
// // // // //   }, [employees]);

// // // // //   const handleLogin = (email, password) => {
// // // // //     const { admin } = getLocalStorage();
// // // // //     const adminData = admin.find(
// // // // //       (a) => a.email === email && a.password === password
// // // // //     );

// // // // //     if (adminData) {
// // // // //       const userObj = { type: "admin", ...adminData };
// // // // //       localStorage.setItem("loggedInUser", JSON.stringify(userObj));
// // // // //       setUser(userObj);
// // // // //       return true;
// // // // //     }

// // // // //     const empData = employees.find(
// // // // //       (e) => e.email === email && e.password === password
// // // // //     );
// // // // //     if (empData) {
// // // // //       const userObj = { type: "employee", ...empData };
// // // // //       localStorage.setItem("loggedInUser", JSON.stringify(userObj));
// // // // //       setUser(userObj);
// // // // //       return true;
// // // // //     }

// // // // //     return false;
// // // // //   };

// // // // //   const handleLogout = () => {
// // // // //     localStorage.removeItem("loggedInUser");
// // // // //     setUser(null);
// // // // //   };

// // // // //   const updateTaskStatus = (employeeId, taskIndex, newStatus) => {
// // // // //     setEmployees((prev) =>
// // // // //       prev.map((emp) => {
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
// // // // //           if (newStatus === "newTask") t.newTask = true;
// // // // //           if (newStatus === "completed") t.completed = true;
// // // // //           if (newStatus === "failed") t.failed = true;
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
// // // // //       })
// // // // //     );
// // // // //   };

// // // // //   const assignTask = (employeeId, task) => {
// // // // //     setEmployees((prev) =>
// // // // //       prev.map((emp) => {
// // // // //         if (emp.id !== employeeId) return emp;
// // // // //         const newTask = {
// // // // //           ...task,
// // // // //           newTask: true,
// // // // //           active: false,
// // // // //           completed: false,
// // // // //           failed: false,
// // // // //         };
// // // // //         const updatedTasks = [...emp.tasks, newTask];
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
// // // // //       })
// // // // //     );
// // // // //   };

// // // // //   return (
// // // // //     <AuthContext.Provider
// // // // //       value={{
// // // // //         employees,
// // // // //         user,
// // // // //         handleLogin,
// // // // //         handleLogout,
// // // // //         updateTaskStatus,
// // // // //         assignTask,
// // // // //       }}
// // // // //     >
// // // // //       {children}
// // // // //     </AuthContext.Provider>
// // // // //   );
// // // // // };

// // // // // export default AuthProvider;

// // // // //
// // // // import React, { createContext, useEffect, useState } from "react";
// // // // import {
// // // //   seedLocalStorage,
// // // //   getLocalStorage,
// // // //   saveEmployees,
// // // // } from "../utils/localStorage";

// // // // export const AuthContext = createContext(null);

// // // // const safeJSONParse = (key, fallback) => {
// // // //   try {
// // // //     const val = localStorage.getItem(key);
// // // //     if (!val) return fallback;
// // // //     return JSON.parse(val);
// // // //   } catch (err) {
// // // //     // reset corrupted data
// // // //     return fallback;
// // // //   }
// // // // };

// // // // const AuthProvider = ({ children }) => {
// // // //   const [employees, setEmployees] = useState([]);

// // // //   useEffect(() => {
// // // //     seedLocalStorage(); // initialize localStorage if empty
// // // //     const employeesFromStorage = safeJSONParse("employees", []);
// // // //     setEmployees(employeesFromStorage);
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     if (employees.length) saveEmployees(employees);
// // // //   }, [employees]);

// // // //   const recalcCounts = (tasks) => ({
// // // //     newTask: tasks.filter((t) => t.newTask).length,
// // // //     active: tasks.filter((t) => t.active).length,
// // // //     completed: tasks.filter((t) => t.completed).length,
// // // //     failed: tasks.filter((t) => t.failed).length,
// // // //   });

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

// // // //         return {
// // // //           ...emp,
// // // //           tasks: updatedTasks,
// // // //           taskCounts: recalcCounts(updatedTasks),
// // // //         };
// // // //       })
// // // //     );
// // // //   };

// // // //   const assignTask = (employeeId, task) => {
// // // //     setEmployees((prev) =>
// // // //       prev.map((emp) => {
// // // //         if (emp.id !== employeeId) return emp;

// // // //         const newTask = {
// // // //           ...task,
// // // //           newTask: true,
// // // //           active: false,
// // // //           completed: false,
// // // //           failed: false,
// // // //         };
// // // //         const updatedTasks = [...emp.tasks, newTask];

// // // //         return {
// // // //           ...emp,
// // // //           tasks: updatedTasks,
// // // //           taskCounts: recalcCounts(updatedTasks),
// // // //         };
// // // //       })
// // // //     );
// // // //   };

// // // //   return (
// // // //     <AuthContext.Provider
// // // //       value={{ employees, setEmployees, updateTaskStatus, assignTask }}
// // // //     >
// // // //       {children}
// // // //     </AuthContext.Provider>
// // // //   );
// // // // };

// // // // export default AuthProvider;

// // // ///
// // // import React, { createContext, useEffect, useState } from "react";
// // // import { seedLocalStorage, getLocalStorage, saveEmployees } from "../utils/localStorage";

// // // export const AuthContext = createContext(null);

// // // const AuthProvider = ({ children }) => {
// // //   const [employees, setEmployees] = useState([]);

// // //   // Initialize localStorage
// // //   useEffect(() => {
// // //     seedLocalStorage();
// // //     const { employees } = getLocalStorage();
// // //     setEmployees(employees || []);
// // //   }, []);

// // //   // Persist employees
// // //   useEffect(() => {
// // //     saveEmployees(employees);
// // //   }, [employees]);

// // //   // Recalculate task counts
// // //   const recalcCounts = (tasks) => ({
// // //     newTask: tasks.filter((t) => t.newTask).length,
// // //     active: tasks.filter((t) => t.active).length,
// // //     completed: tasks.filter((t) => t.completed).length,
// // //     failed: tasks.filter((t) => t.failed).length,
// // //   });

// // //   const updateTaskStatus = (employeeId, taskIndex, newStatus) => {
// // //     setEmployees((prev) =>
// // //       prev.map((emp) => {
// // //         if (emp.id !== employeeId) return emp;

// // //         const updatedTasks = emp.tasks.map((task, idx) => {
// // //           if (idx !== taskIndex) return task;

// // //           const t = { ...task, active: false, newTask: false, completed: false, failed: false };

// // //           if (newStatus === "active") t.active = true;
// // //           else if (newStatus === "newTask") t.newTask = true;
// // //           else if (newStatus === "completed") t.completed = true;
// // //           else if (newStatus === "failed") t.failed = true;

// // //           return t;
// // //         });

// // //         return { ...emp, tasks: updatedTasks, taskCounts: recalcCounts(updatedTasks) };
// // //       })
// // //     );
// // //   };

// // //   const assignTask = (employeeId, task) => {
// // //     setEmployees((prev) =>
// // //       prev.map((emp) => {
// // //         if (emp.id !== employeeId) return emp;

// // //         const newTask = { ...task, newTask: true, active: false, completed: false, failed: false };
// // //         const updatedTasks = [...emp.tasks, newTask];

// // //         return { ...emp, tasks: updatedTasks, taskCounts: recalcCounts(updatedTasks) };
// // //       })
// // //     );
// // //   };

// // //   return (
// // //     <AuthContext.Provider value={{ employees, setEmployees, updateTaskStatus, assignTask }}>
// // //       {children}
// // //     </AuthContext.Provider>
// // //   );
// // // };

// // // export default AuthProvider;

// // //finally///////////////////////////////////////////////////////////////////////////////////////////////////////
// // import React, { createContext, useEffect, useState } from "react";
// // import {
// //   seedLocalStorage,
// //   getLocalStorage,
// //   saveEmployees,
// // } from "../utils/localStorage";

// // export const AuthContext = createContext(null);

// // const AuthProvider = ({ children }) => {
// //   const [employees, setEmployees] = useState([]);

// //   // Initialize once
// //   useEffect(() => {
// //     seedLocalStorage();
// //     const { employees } = getLocalStorage();
// //     setEmployees(employees || []);
// //   }, []);

// //   // Persist whenever employees change
// //   useEffect(() => {
// //     if (employees && employees.length) {
// //       saveEmployees(employees);
// //     }
// //   }, [employees]);

// //   const recalcCounts = (tasks) => ({
// //     newTask: tasks.filter((t) => t.newTask).length,
// //     active: tasks.filter((t) => t.active).length,
// //     completed: tasks.filter((t) => t.completed).length,
// //     failed: tasks.filter((t) => t.failed).length,
// //   });

// //   const updateTaskStatus = (employeeId, taskIndex, newStatus) => {
// //     setEmployees((prev) =>
// //       prev.map((emp) => {
// //         if (emp.id !== employeeId) return emp;

// //         const updatedTasks = emp.tasks.map((task, idx) => {
// //           if (idx !== taskIndex) return task;

// //           const t = {
// //             ...task,
// //             active: false,
// //             newTask: false,
// //             completed: false,
// //             failed: false,
// //           };
// //           if (newStatus === "active") t.active = true;
// //           else if (newStatus === "newTask") t.newTask = true;
// //           else if (newStatus === "completed") t.completed = true;
// //           else if (newStatus === "failed") t.failed = true;

// //           return t;
// //         });

// //         return {
// //           ...emp,
// //           tasks: updatedTasks,
// //           taskCounts: recalcCounts(updatedTasks),
// //         };
// //       })
// //     );
// //   };

// //   const assignTask = (employeeId, task) => {
// //     setEmployees((prev) =>
// //       prev.map((emp) => {
// //         if (emp.id !== employeeId) return emp;

// //         const newTask = {
// //           ...task,
// //           newTask: true,
// //           active: false,
// //           completed: false,
// //           failed: false,
// //         };
// //         const updatedTasks = [...emp.tasks, newTask];

// //         return {
// //           ...emp,
// //           tasks: updatedTasks,
// //           taskCounts: recalcCounts(updatedTasks),
// //         };
// //       })
// //     );
// //   };

// //   return (
// //     <AuthContext.Provider
// //       value={{ employees, setEmployees, updateTaskStatus, assignTask }}
// //     >
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };

// // export default AuthProvider;

// //
// import React, { createContext, useEffect, useState } from "react";
// import {
//   seedLocalStorage,
//   getLocalStorage,
//   saveEmployees,
// } from "../utils/localStorage";

// export const AuthContext = createContext(null);

// const AuthProvider = ({ children }) => {
//   const [employees, setEmployees] = useState([]);

//   useEffect(() => {
//     seedLocalStorage();
//     const { employees } = getLocalStorage();
//     setEmployees(employees || []);
//   }, []);

//   useEffect(() => {
//     if (employees.length) saveEmployees(employees);
//   }, [employees]);

//   const recalcCounts = (tasks) => ({
//     newTask: tasks.filter((t) => t.newTask).length,
//     active: tasks.filter((t) => t.active).length,
//     completed: tasks.filter((t) => t.completed).length,
//     failed: tasks.filter((t) => t.failed).length,
//   });

//   const updateTaskStatus = (employeeId, taskIndex, newStatus) => {
//     setEmployees((prev) =>
//       prev.map((emp) => {
//         if (emp.id !== employeeId) return emp;

//         const updatedTasks = emp.tasks.map((task, idx) => {
//           if (idx !== taskIndex) return task;

//           // Reset all
//           const t = {
//             ...task,
//             active: false,
//             newTask: false,
//             completed: false,
//             failed: false,
//           };
//           if (newStatus === "active") t.active = true;
//           else if (newStatus === "newTask") t.newTask = true;
//           else if (newStatus === "completed") t.completed = true;
//           else if (newStatus === "failed") t.failed = true;

//           return t;
//         });

//         return {
//           ...emp,
//           tasks: updatedTasks,
//           taskCounts: recalcCounts(updatedTasks),
//         };
//       })
//     );
//   };

//   const assignTask = (employeeId, task) => {
//     const newTask = {
//       taskTitle: task.title || task.taskTitle || "Untitled Task",
//       taskDescription:
//         task.description || task.taskDescription || "No Description",
//       taskDate:
//         task.date || task.taskDate || new Date().toISOString().slice(0, 10),
//       category: task.category || "General",
//       active: false,
//       newTask: true,
//       completed: false,
//       failed: false,
//     };

//     setEmployees((prev) =>
//       prev.map((emp) => {
//         if (emp.id !== employeeId) return emp;
//         const updatedTasks = [...emp.tasks, newTask];
//         return {
//           ...emp,
//           tasks: updatedTasks,
//           taskCounts: recalcCounts(updatedTasks),
//         };
//       })
//     );
//   };

//   return (
//     <AuthContext.Provider
//       value={{ employees, setEmployees, updateTaskStatus, assignTask }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export default AuthProvider;

//
import React, { createContext, useEffect, useState } from "react";
import {
  getLocalStorage,
  saveEmployees,
  seedLocalStorage,
} from "../utils/localStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [employees, setEmployees] = useState([]);

  // ✅ Initialize data
  useEffect(() => {
    seedLocalStorage();
    const { employees } = getLocalStorage();
    setEmployees(employees);

    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("loggedInUser");
      }
    }
  }, []);

  // ✅ Login
  const handleLogin = (email, password) => {
    const { admin, employees } = getLocalStorage();

    const adminUser = admin.find(
      (a) => a.email === email && a.password === password
    );
    if (adminUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(adminUser));
      setUser(adminUser);
      return true;
    }

    const employee = employees.find(
      (e) => e.email === email && e.password === password
    );
    if (employee) {
      localStorage.setItem("loggedInUser", JSON.stringify(employee));
      setUser(employee);
      return true;
    }

    return false; // invalid creds
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  // ✅ Update Task Status
  const updateTaskStatus = (employeeId, taskIndex, status) => {
    const updatedEmployees = employees.map((emp) => {
      if (emp.id === employeeId) {
        const updatedTasks = emp.tasks.map((task, idx) => {
          if (idx === taskIndex) {
            return {
              ...task,
              active: status === "active",
              newTask: status === "newTask",
              completed: status === "completed",
              failed: status === "failed",
            };
          }
          return task;
        });

        const taskCounts = {
          active: updatedTasks.filter((t) => t.active).length,
          newTask: updatedTasks.filter((t) => t.newTask).length,
          completed: updatedTasks.filter((t) => t.completed).length,
          failed: updatedTasks.filter((t) => t.failed).length,
        };

        return { ...emp, tasks: updatedTasks, taskCounts };
      }
      return emp;
    });

    setEmployees(updatedEmployees);
    saveEmployees(updatedEmployees);

    // ✅ Keep logged-in employee updated
    if (user && user.id === employeeId) {
      const updatedUser = updatedEmployees.find((emp) => emp.id === employeeId);
      setUser(updatedUser);
      localStorage.setItem("loggedInUser", JSON.stringify(updatedUser));
    }
  };

  // ✅ Assign Task (Admin)
  const assignTask = (employeeId, task) => {
    const updatedEmployees = employees.map((emp) => {
      if (emp.id === employeeId) {
        const newTask = {
          taskTitle: task.title,
          taskDescription: task.description,
          taskDate: task.date,
          category: task.category,
          newTask: true,
          active: false,
          completed: false,
          failed: false,
        };

        const updatedTasks = [...emp.tasks, newTask];

        const taskCounts = {
          active: updatedTasks.filter((t) => t.active).length,
          newTask: updatedTasks.filter((t) => t.newTask).length,
          completed: updatedTasks.filter((t) => t.completed).length,
          failed: updatedTasks.filter((t) => t.failed).length,
        };

        return { ...emp, tasks: updatedTasks, taskCounts };
      }
      return emp;
    });

    setEmployees(updatedEmployees);
    saveEmployees(updatedEmployees);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        employees,
        handleLogin,
        handleLogout,
        updateTaskStatus,
        assignTask,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

//////landmark///////
