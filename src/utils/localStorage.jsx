// // // // // const seedEmployees = [
// // // // //   {
// // // // //     id: 1,
// // // // //     firstName: "Arjun",
// // // // //     email: "e@e.com",
// // // // //     password: "123",
// // // // //     taskCounts: { active: 2, newTask: 1, completed: 1, failed: 0 },
// // // // //     tasks: [
// // // // //       {
// // // // //         active: true,
// // // // //         newTask: true,
// // // // //         completed: false,
// // // // //         failed: false,
// // // // //         taskTitle: "Update website",
// // // // //         taskDescription: "Revamp the homepage design",
// // // // //         taskDate: "2024-10-12",
// // // // //         category: "Design",
// // // // //       },
// // // // //       {
// // // // //         active: false,
// // // // //         newTask: false,
// // // // //         completed: true,
// // // // //         failed: false,
// // // // //         taskTitle: "Client meeting",
// // // // //         taskDescription: "Discuss project requirements",
// // // // //         taskDate: "2024-10-10",
// // // // //         category: "Meeting",
// // // // //       },
// // // // //       {
// // // // //         active: true,
// // // // //         newTask: false,
// // // // //         completed: false,
// // // // //         failed: false,
// // // // //         taskTitle: "Fix bugs",
// // // // //         taskDescription: "Resolve bugs reported in issue tracker",
// // // // //         taskDate: "2024-10-14",
// // // // //         category: "Development",
// // // // //       },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     id: 2,
// // // // //     firstName: "Sneha",
// // // // //     email: "employee2@example.com",
// // // // //     password: "123",
// // // // //     taskCounts: { active: 1, newTask: 0, completed: 1, failed: 0 },
// // // // //     tasks: [
// // // // //       {
// // // // //         active: true,
// // // // //         newTask: false,
// // // // //         completed: false,
// // // // //         failed: false,
// // // // //         taskTitle: "Database optimization",
// // // // //         taskDescription: "Optimize queries for better performance",
// // // // //         taskDate: "2024-10-11",
// // // // //         category: "Database",
// // // // //       },
// // // // //       {
// // // // //         active: false,
// // // // //         newTask: false,
// // // // //         completed: true,
// // // // //         failed: false,
// // // // //         taskTitle: "Design new feature",
// // // // //         taskDescription: "Create mockups for the new feature",
// // // // //         taskDate: "2024-10-09",
// // // // //         category: "Design",
// // // // //       },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     id: 3,
// // // // //     firstName: "Ravi",
// // // // //     email: "employee3@example.com",
// // // // //     password: "123",
// // // // //     taskCounts: { active: 2, newTask: 1, completed: 1, failed: 0 },
// // // // //     tasks: [
// // // // //       {
// // // // //         active: true,
// // // // //         newTask: true,
// // // // //         completed: false,
// // // // //         failed: false,
// // // // //         taskTitle: "Prepare presentation",
// // // // //         taskDescription: "Prepare slides for upcoming client presentation",
// // // // //         taskDate: "2024-10-13",
// // // // //         category: "Presentation",
// // // // //       },
// // // // //       {
// // // // //         active: true,
// // // // //         newTask: false,
// // // // //         completed: false,
// // // // //         failed: false,
// // // // //         taskTitle: "Code review",
// // // // //         taskDescription: "Review the codebase for optimization",
// // // // //         taskDate: "2024-10-12",
// // // // //         category: "Development",
// // // // //       },
// // // // //       {
// // // // //         active: false,
// // // // //         newTask: false,
// // // // //         completed: true,
// // // // //         failed: false,
// // // // //         taskTitle: "Testing",
// // // // //         taskDescription: "Test the latest build for bugs",
// // // // //         taskDate: "2024-10-08",
// // // // //         category: "QA",
// // // // //       },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     id: 4,
// // // // //     firstName: "Priya",
// // // // //     email: "employee4@example.com",
// // // // //     password: "123",
// // // // //     taskCounts: { active: 2, newTask: 1, completed: 0, failed: 0 },
// // // // //     tasks: [
// // // // //       {
// // // // //         active: true,
// // // // //         newTask: true,
// // // // //         completed: false,
// // // // //         failed: false,
// // // // //         taskTitle: "Write documentation",
// // // // //         taskDescription: "Update the project documentation",
// // // // //         taskDate: "2024-10-13",
// // // // //         category: "Documentation",
// // // // //       },
// // // // //       {
// // // // //         active: true,
// // // // //         newTask: false,
// // // // //         completed: false,
// // // // //         failed: false,
// // // // //         taskTitle: "Set up CI/CD",
// // // // //         taskDescription: "Implement continuous integration pipeline",
// // // // //         taskDate: "2024-10-11",
// // // // //         category: "DevOps",
// // // // //       },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     id: 5,
// // // // //     firstName: "Karan",
// // // // //     email: "employee5@example.com",
// // // // //     password: "123",
// // // // //     taskCounts: { active: 2, newTask: 1, completed: 1, failed: 0 },
// // // // //     tasks: [
// // // // //       {
// // // // //         active: true,
// // // // //         newTask: true,
// // // // //         completed: false,
// // // // //         failed: false,
// // // // //         taskTitle: "UI redesign",
// // // // //         taskDescription: "Redesign the user interface for better UX",
// // // // //         taskDate: "2024-10-14",
// // // // //         category: "Design",
// // // // //       },
// // // // //       {
// // // // //         active: false,
// // // // //         newTask: false,
// // // // //         completed: true,
// // // // //         failed: false,
// // // // //         taskTitle: "Deploy new build",
// // // // //         taskDescription: "Deploy the latest build to production",
// // // // //         taskDate: "2024-10-09",
// // // // //         category: "DevOps",
// // // // //       },
// // // // //       {
// // // // //         active: true,
// // // // //         newTask: false,
// // // // //         completed: false,
// // // // //         failed: false,
// // // // //         taskTitle: "Client feedback",
// // // // //         taskDescription: "Gather feedback from clients after product launch",
// // // // //         taskDate: "2024-10-12",
// // // // //         category: "Support",
// // // // //       },
// // // // //     ],
// // // // //   },
// // // // // ];

// // // // // const seedAdmin = [{ id: 1, email: "admin@me.com", password: "123" }];

// // // // // export const seedLocalStorage = () => {
// // // // //   if (!localStorage.getItem("employees")) {
// // // // //     localStorage.setItem("employees", JSON.stringify(seedEmployees));
// // // // //   }
// // // // //   if (!localStorage.getItem("admin")) {
// // // // //     localStorage.setItem("admin", JSON.stringify(seedAdmin));
// // // // //   }
// // // // // };

// // // // // export const getLocalStorage = () => ({
// // // // //   employees: JSON.parse(localStorage.getItem("employees") || "[]"),
// // // // //   admin: JSON.parse(localStorage.getItem("admin") || "[]"),
// // // // // });

// // // // // export const saveEmployees = (employees) => {
// // // // //   localStorage.setItem("employees", JSON.stringify(employees));
// // // // // };

// // // // // // // ///
// // // // // // // const seedEmployees = [
// // // // // // //   {
// // // // // // //     id: 1,
// // // // // // //     firstName: "Arjun",
// // // // // // //     email: "e@e.com",
// // // // // // //     password: "123",
// // // // // // //     taskCounts: { active: 2, newTask: 1, completed: 1, failed: 0 },
// // // // // // //     tasks: [
// // // // // // //       { active: true, newTask: true, completed: false, failed: false, taskTitle: "Update website", taskDescription: "Revamp the homepage design", taskDate: "2024-10-12", category: "Design" },
// // // // // // //       { active: false, newTask: false, completed: true, failed: false, taskTitle: "Client meeting", taskDescription: "Discuss project requirements", taskDate: "2024-10-10", category: "Meeting" },
// // // // // // //       { active: true, newTask: false, completed: false, failed: false, taskTitle: "Fix bugs", taskDescription: "Resolve bugs reported in issue tracker", taskDate: "2024-10-14", category: "Development" },
// // // // // // //     ],
// // // // // // //   },
// // // // // // //   { id: 2, firstName: "Sneha", email: "employee2@example.com", password: "123", taskCounts: { active: 1, newTask: 0, completed: 1, failed: 0 }, tasks: [
// // // // // // //       { active: true, newTask: false, completed: false, failed: false, taskTitle: "Database optimization", taskDescription: "Optimize queries for better performance", taskDate: "2024-10-11", category: "Database" },
// // // // // // //       { active: false, newTask: false, completed: true, failed: false, taskTitle: "Design new feature", taskDescription: "Create mockups for the new feature", taskDate: "2024-10-09", category: "Design" },
// // // // // // //     ],
// // // // // // //   },
// // // // // // // ];

// // // // // // // const seedAdmin = [{ id: 1, email: "admin@me.com", password: "123" }];

// // // // // // // export const seedLocalStorage = () => {
// // // // // // //   if (!localStorage.getItem("employees")) localStorage.setItem("employees", JSON.stringify(seedEmployees));
// // // // // // //   if (!localStorage.getItem("admin")) localStorage.setItem("admin", JSON.stringify(seedAdmin));
// // // // // // // };

// // // // // // // export const getLocalStorage = () => ({
// // // // // // //   employees: JSON.parse(localStorage.getItem("employees") || "[]"),
// // // // // // //   admin: JSON.parse(localStorage.getItem("admin") || "[]"),
// // // // // // // });

// // // // // // // export const saveEmployees = (employees) => {
// // // // // // //   localStorage.setItem("employees", JSON.stringify(employees));
// // // // // // // };

// // // // // // ///
// // // // // // const seedEmployees = [
// // // // // //   {
// // // // // //     id: 1,
// // // // // //     firstName: "Arjun",
// // // // // //     email: "e@e.com",
// // // // // //     password: "123",
// // // // // //     taskCounts: { newTask: 1, active: 2, completed: 1, failed: 0 },
// // // // // //     tasks: [
// // // // // //       {
// // // // // //         taskTitle: "Update website",
// // // // // //         taskDescription: "Revamp homepage",
// // // // // //         taskDate: "2024-10-12",
// // // // // //         category: "Design",
// // // // // //         newTask: true,
// // // // // //         active: true,
// // // // // //         completed: false,
// // // // // //         failed: false,
// // // // // //       },
// // // // // //       {
// // // // // //         taskTitle: "Client meeting",
// // // // // //         taskDescription: "Discuss project requirements",
// // // // // //         taskDate: "2024-10-10",
// // // // // //         category: "Meeting",
// // // // // //         newTask: false,
// // // // // //         active: false,
// // // // // //         completed: true,
// // // // // //         failed: false,
// // // // // //       },
// // // // // //       {
// // // // // //         taskTitle: "Fix bugs",
// // // // // //         taskDescription: "Resolve reported bugs",
// // // // // //         taskDate: "2024-10-14",
// // // // // //         category: "Development",
// // // // // //         newTask: false,
// // // // // //         active: true,
// // // // // //         completed: false,
// // // // // //         failed: false,
// // // // // //       },
// // // // // //     ],
// // // // // //   },
// // // // // //   // add more employees as needed
// // // // // // ];

// // // // // // const seedAdmin = [{ id: 1, email: "admin@me.com", password: "123" }];

// // // // // // export const seedLocalStorage = () => {
// // // // // //   if (!localStorage.getItem("employees"))
// // // // // //     localStorage.setItem("employees", JSON.stringify(seedEmployees));
// // // // // //   if (!localStorage.getItem("admin"))
// // // // // //     localStorage.setItem("admin", JSON.stringify(seedAdmin));
// // // // // // };

// // // // // // export const getLocalStorage = () => ({
// // // // // //   employees: JSON.parse(localStorage.getItem("employees") || "[]"),
// // // // // //   admin: JSON.parse(localStorage.getItem("admin") || "[]"),
// // // // // // });

// // // // // // export const saveEmployees = (employees) => {
// // // // // //   localStorage.setItem("employees", JSON.stringify(employees));
// // // // // // };

// // // // // ///
// // // // // export const seedEmployees = [
// // // // //   {
// // // // //     id: 1,
// // // // //     firstName: "Arjun",
// // // // //     email: "e@e.com",
// // // // //     password: "123",
// // // // //     taskCounts: { active: 2, newTask: 1, completed: 1, failed: 0 },
// // // // //     tasks: [
// // // // //       {
// // // // //         active: true,
// // // // //         newTask: true,
// // // // //         completed: false,
// // // // //         failed: false,
// // // // //         taskTitle: "Update website",
// // // // //         taskDescription: "Revamp the homepage design",
// // // // //         taskDate: "2024-10-12",
// // // // //         category: "Design",
// // // // //       },
// // // // //       {
// // // // //         active: false,
// // // // //         newTask: false,
// // // // //         completed: true,
// // // // //         failed: false,
// // // // //         taskTitle: "Client meeting",
// // // // //         taskDescription: "Discuss project requirements",
// // // // //         taskDate: "2024-10-10",
// // // // //         category: "Meeting",
// // // // //       },
// // // // //       {
// // // // //         active: true,
// // // // //         newTask: false,
// // // // //         completed: false,
// // // // //         failed: false,
// // // // //         taskTitle: "Fix bugs",
// // // // //         taskDescription: "Resolve bugs reported in issue tracker",
// // // // //         taskDate: "2024-10-14",
// // // // //         category: "Development",
// // // // //       },
// // // // //     ],
// // // // //   },
// // // // //   {
// // // // //     id: 2,
// // // // //     firstName: "Sneha",
// // // // //     email: "employee2@example.com",
// // // // //     password: "123",
// // // // //     taskCounts: { active: 1, newTask: 0, completed: 1, failed: 0 },
// // // // //     tasks: [
// // // // //       {
// // // // //         active: true,
// // // // //         newTask: false,
// // // // //         completed: false,
// // // // //         failed: false,
// // // // //         taskTitle: "Database optimization",
// // // // //         taskDescription: "Optimize queries for better performance",
// // // // //         taskDate: "2024-10-11",
// // // // //         category: "Database",
// // // // //       },
// // // // //       {
// // // // //         active: false,
// // // // //         newTask: false,
// // // // //         completed: true,
// // // // //         failed: false,
// // // // //         taskTitle: "Design new feature",
// // // // //         taskDescription: "Create mockups for the new feature",
// // // // //         taskDate: "2024-10-09",
// // // // //         category: "Design",
// // // // //       },
// // // // //     ],
// // // // //   },
// // // // // ];

// // // // // export const seedAdmin = [{ id: 1, email: "admin@me.com", password: "123" }];

// // // // // export const seedLocalStorage = () => {
// // // // //   if (!localStorage.getItem("employees")) {
// // // // //     localStorage.setItem("employees", JSON.stringify(seedEmployees));
// // // // //   }
// // // // //   if (!localStorage.getItem("admin")) {
// // // // //     localStorage.setItem("admin", JSON.stringify(seedAdmin));
// // // // //   }
// // // // // };

// // // // // export const getLocalStorage = () => ({
// // // // //   employees: JSON.parse(localStorage.getItem("employees") || "[]"),
// // // // //   admin: JSON.parse(localStorage.getItem("admin") || "[]"),
// // // // // });

// // // // // export const saveEmployees = (employees) => {
// // // // //   localStorage.setItem("employees", JSON.stringify(employees));
// // // // // };

// // // // //
// // // // const seedEmployees = [
// // // //   {
// // // //     id: 1,
// // // //     firstName: "Arjun",
// // // //     email: "e@e.com",
// // // //     password: "123",
// // // //     taskCounts: { active: 2, newTask: 1, completed: 1, failed: 0 },
// // // //     tasks: [
// // // //       {
// // // //         active: true,
// // // //         newTask: true,
// // // //         completed: false,
// // // //         failed: false,
// // // //         taskTitle: "Update website",
// // // //         taskDescription: "Revamp the homepage design",
// // // //         taskDate: "2024-10-12",
// // // //         category: "Design",
// // // //       },
// // // //       // more tasks ...
// // // //     ]
// // // //   },
// // // //   // other employees...
// // // // ];

// // // // const seedAdmin = [{ id: 1, email: "admin@me.com", password: "123" }];

// // // // export const seedLocalStorage = () => {
// // // //   if (!localStorage.getItem("employees")) {
// // // //     localStorage.setItem("employees", JSON.stringify(seedEmployees));
// // // //   }
// // // //   if (!localStorage.getItem("admin")) {
// // // //     localStorage.setItem("admin", JSON.stringify(seedAdmin));
// // // //   }
// // // // };

// // // // export const getLocalStorage = () => ({
// // // //   employees: JSON.parse(localStorage.getItem("employees") || "[]"),
// // // //   admin: JSON.parse(localStorage.getItem("admin") || "[]"),
// // // // });

// // // // export const saveEmployees = (employees) => {
// // // //   localStorage.setItem("employees", JSON.stringify(employees));
// // // // };

// // // ///
// // // export const seedEmployees = [
// // //   {
// // //     id: 1,
// // //     firstName: "Arjun",
// // //     email: "e@e.com",
// // //     password: "123",
// // //     taskCounts: { active: 2, newTask: 1, completed: 1, failed: 0 },
// // //     tasks: [
// // //       { taskTitle: "Update website", taskDescription: "Revamp homepage", taskDate: "2024-10-12", category: "Design", newTask: true, active: true, completed: false, failed: false },
// // //       { taskTitle: "Client meeting", taskDescription: "Discuss project requirements", taskDate: "2024-10-10", category: "Meeting", newTask: false, active: false, completed: true, failed: false },
// // //       { taskTitle: "Fix bugs", taskDescription: "Resolve bugs", taskDate: "2024-10-14", category: "Development", newTask: false, active: true, completed: false, failed: false },
// // //     ],
// // //   },
// // // ];

// // // export const seedAdmin = [{ id: 1, email: "admin@me.com", password: "123" }];

// // // export const seedLocalStorage = () => {
// // //   if (!localStorage.getItem("employees")) localStorage.setItem("employees", JSON.stringify(seedEmployees));
// // //   if (!localStorage.getItem("admin")) localStorage.setItem("admin", JSON.stringify(seedAdmin));
// // // };

// // // export const getLocalStorage = () => ({
// // //   employees: JSON.parse(localStorage.getItem("employees") || "[]"),
// // //   admin: JSON.parse(localStorage.getItem("admin") || "[]"),
// // // });

// // // export const saveEmployees = (employees) => {
// // //   localStorage.setItem("employees", JSON.stringify(employees));
// // // };

// // //
// // const seedEmployees = [
// //   {
// //     id: 1,
// //     firstName: "Arjun",
// //     email: "e@e.com",
// //     password: "123",
// //     taskCounts: { active: 2, newTask: 1, completed: 1, failed: 0 },
// //     tasks: [
// //       {
// //         active: true,
// //         newTask: true,
// //         completed: false,
// //         failed: false,
// //         taskTitle: "Update website",
// //         taskDescription: "Revamp the homepage design",
// //         taskDate: "2024-10-12",
// //         category: "Design",
// //       },
// //       {
// //         active: false,
// //         newTask: false,
// //         completed: true,
// //         failed: false,
// //         taskTitle: "Client meeting",
// //         taskDescription: "Discuss project requirements",
// //         taskDate: "2024-10-10",
// //         category: "Meeting",
// //       },
// //       {
// //         active: true,
// //         newTask: false,
// //         completed: false,
// //         failed: false,
// //         taskTitle: "Fix bugs",
// //         taskDescription: "Resolve bugs reported in issue tracker",
// //         taskDate: "2024-10-14",
// //         category: "Development",
// //       },
// //     ],
// //   },
// //   // ... other employees
// // ];

// // const seedAdmin = [
// //   {
// //     id: 1,
// //     firstName: "Admin",
// //     email: "admin@me.com",
// //     password: "123",
// //   },
// // ];

// // export const seedLocalStorage = () => {
// //   if (!localStorage.getItem("employees")) {
// //     localStorage.setItem("employees", JSON.stringify(seedEmployees));
// //   }
// //   if (!localStorage.getItem("admin")) {
// //     localStorage.setItem("admin", JSON.stringify(seedAdmin));
// //   }
// // };

// // export const getLocalStorage = () => ({
// //   employees: JSON.parse(localStorage.getItem("employees") || "[]"),
// //   admin: JSON.parse(localStorage.getItem("admin") || "[]"),
// // });

// // export const saveEmployees = (employees) => {
// //   localStorage.setItem("employees", JSON.stringify(employees));
// // };

// ////finally///////////////////////////////////////////////////////////////////////////////////////////////////////
// // src/utils/localStorage.js
// // const seedEmployees = [
// //   {
// //     id: 1,
// //     firstName: "Arjun",
// //     email: "e@e.com",
// //     password: "123",
// //     taskCounts: { active: 2, newTask: 1, completed: 1, failed: 0 },
// //     tasks: [
// //       {
// //         active: true,
// //         newTask: true,
// //         completed: false,
// //         failed: false,
// //         taskTitle: "Update website",
// //         taskDescription: "Revamp the homepage design",
// //         taskDate: "2024-10-12",
// //         category: "Design",
// //       },
// //     ],
// //   },
// //   {
// //     id: 2,
// //     firstName: "Sneha",
// //     email: "employee2@example.com",
// //     password: "123",
// //     taskCounts: { active: 1, newTask: 0, completed: 1, failed: 0 },
// //     tasks: [
// //       {
// //         active: true,
// //         newTask: false,
// //         completed: false,
// //         failed: false,
// //         taskTitle: "Database optimization",
// //         taskDescription: "Optimize queries for better performance",
// //         taskDate: "2024-10-11",
// //         category: "Database",
// //       },
// //     ],
// //   },
// // ];

// // const seedAdmin = [
// //   {
// //     id: 1,
// //     firstName: "Admin",
// //     email: "admin@me.com",
// //     password: "123",
// //   },
// // ];

// // export const seedLocalStorage = () => {
// //   localStorage.setItem("employees", JSON.stringify(seedEmployees));
// //   localStorage.setItem("admin", JSON.stringify(seedAdmin));
// // };

// // export const getLocalStorage = () => ({
// //   employees: JSON.parse(localStorage.getItem("employees") || "[]"),
// //   admin: JSON.parse(localStorage.getItem("admin") || "[]"),
// // });

// // export const saveEmployees = (employees) => {
// //   localStorage.setItem("employees", JSON.stringify(employees));
// // };

// //
// const seedEmployees = [
//   {
//     id: 1,
//     firstName: "Arjun",
//     email: "e@e.com",
//     password: "123",
//     taskCounts: { active: 2, newTask: 1, completed: 1, failed: 0 },
//     tasks: [
//       {
//         taskTitle: "Update website",
//         taskDescription: "Revamp the homepage design",
//         taskDate: "2024-10-12",
//         category: "Design",
//         active: true,
//         newTask: true,
//         completed: false,
//         failed: false,
//       },
//     ],
//   },
//   {
//     id: 2,
//     firstName: "Sneha",
//     email: "employee2@example.com",
//     password: "123",
//     taskCounts: { active: 1, newTask: 0, completed: 1, failed: 0 },
//     tasks: [
//       {
//         taskTitle: "Database optimization",
//         taskDescription: "Optimize queries for better performance",
//         taskDate: "2024-10-11",
//         category: "Database",
//         active: true,
//         newTask: false,
//         completed: false,
//         failed: false,
//       },
//     ],
//   },
//   {
//     id: 3,
//     firstName: "Rohan",
//     email: "employee3@example.com",
//     password: "123",
//     taskCounts: { active: 0, newTask: 0, completed: 0, failed: 0 },
//     tasks: [],
//   },
//   {
//     id: 4,
//     firstName: "Priya",
//     email: "employee4@example.com",
//     password: "123",
//     taskCounts: { active: 0, newTask: 0, completed: 0, failed: 0 },
//     tasks: [],
//   },
// ];

// const seedAdmin = [
//   {
//     id: 1,
//     firstName: "Admin",
//     email: "admin@me.com",
//     password: "123",
//   },
// ];

// export const seedLocalStorage = () => {
//   localStorage.setItem("employees", JSON.stringify(seedEmployees));
//   localStorage.setItem("admin", JSON.stringify(seedAdmin));
// };

// export const getLocalStorage = () => ({
//   employees: JSON.parse(localStorage.getItem("employees") || "[]"),
//   admin: JSON.parse(localStorage.getItem("admin") || "[]"),
// });

// export const saveEmployees = (employees) => {
//   localStorage.setItem("employees", JSON.stringify(employees));
// };

////
// const seedEmployees = [
//   {
//     id: 1,
//     firstName: "Arjun",
//     email: "e@e.com",
//     password: "123",
//     taskCounts: { active: 2, newTask: 1, completed: 1, failed: 0 },
//     tasks: [
//       {
//         active: true,
//         newTask: true,
//         completed: false,
//         failed: false,
//         taskTitle: "Update website",
//         taskDescription: "Revamp the homepage design",
//         taskDate: "2024-10-12",
//         category: "Design",
//       },
//     ],
//   },
//   {
//     id: 2,
//     firstName: "Sneha",
//     email: "employee2@example.com",
//     password: "123",
//     taskCounts: { active: 1, newTask: 0, completed: 1, failed: 0 },
//     tasks: [
//       {
//         active: true,
//         newTask: false,
//         completed: false,
//         failed: false,
//         taskTitle: "Database optimization",
//         taskDescription: "Optimize queries for better performance",
//         taskDate: "2024-10-11",
//         category: "Database",
//       },
//     ],
//   },
//   {
//     id: 3,
//     firstName: "Rohan",
//     email: "employee3@example.com",
//     password: "123",
//     taskCounts: { active: 0, newTask: 2, completed: 0, failed: 0 },
//     tasks: [
//       {
//         active: false,
//         newTask: true,
//         completed: false,
//         failed: false,
//         taskTitle: "Write API docs",
//         taskDescription: "Complete documentation for the new API",
//         taskDate: "2024-10-13",
//         category: "Documentation",
//       },
//       {
//         active: false,
//         newTask: true,
//         completed: false,
//         failed: false,
//         taskTitle: "Bug fixes",
//         taskDescription: "Resolve reported UI bugs",
//         taskDate: "2024-10-14",
//         category: "Bugfix",
//       },
//     ],
//   },
//   {
//     id: 4,
//     firstName: "Anita",
//     email: "employee4@example.com",
//     password: "123",
//     taskCounts: { active: 1, newTask: 1, completed: 0, failed: 1 },
//     tasks: [
//       {
//         active: true,
//         newTask: false,
//         completed: false,
//         failed: false,
//         taskTitle: "Client meeting",
//         taskDescription: "Prepare slides for client presentation",
//         taskDate: "2024-10-15",
//         category: "Work",
//       },
//       {
//         active: false,
//         newTask: true,
//         completed: false,
//         failed: false,
//         taskTitle: "Email follow-up",
//         taskDescription: "Follow up with leads via email",
//         taskDate: "2024-10-16",
//         category: "Work",
//       },
//       {
//         active: false,
//         newTask: false,
//         completed: false,
//         failed: true,
//         taskTitle: "Old server cleanup",
//         taskDescription: "Clean up unused files from server",
//         taskDate: "2024-10-10",
//         category: "Maintenance",
//       },
//     ],
//   },
// ];

export const seedEmployees = [
  {
    id: 1,
    firstName: "Arjun",
    email: "e@e.com",
    password: "123",
    taskCounts: { active: 2, newTask: 1, completed: 1, failed: 0 },
    tasks: [
      {
        taskTitle: "Update Website UI",
        taskDescription: "Redesign homepage with Tailwind components",
        taskDate: "2025-09-25",
        category: "Work",
        newTask: true,
        active: false,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Fix Login Bug",
        taskDescription: "Resolve authentication issue in EMS",
        taskDate: "2025-09-22",
        category: "Urgent",
        newTask: false,
        active: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Write Unit Tests",
        taskDescription: "Add tests for TaskList component",
        taskDate: "2025-09-20",
        category: "Work",
        newTask: false,
        active: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Team Meeting Notes",
        taskDescription: "Summarize discussion points",
        taskDate: "2025-09-18",
        category: "Other",
        newTask: false,
        active: false,
        completed: true,
        failed: false,
      },
    ],
  },
  {
    id: 2,
    firstName: "Priya",
    email: "priya@ems.com",
    password: "123",
    taskCounts: { active: 1, newTask: 2, completed: 0, failed: 1 },
    tasks: [
      {
        taskTitle: "Client Report",
        taskDescription: "Prepare weekly status report",
        taskDate: "2025-09-23",
        category: "Work",
        newTask: true,
        active: false,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Bug Fixing",
        taskDescription: "Fix CSS issues in dashboard",
        taskDate: "2025-09-22",
        category: "Work",
        newTask: true,
        active: false,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Code Review",
        taskDescription: "Review Rohan’s PR on API integration",
        taskDate: "2025-09-21",
        category: "Work",
        newTask: false,
        active: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Documentation",
        taskDescription: "Update README with setup instructions",
        taskDate: "2025-09-19",
        category: "Other",
        newTask: false,
        active: false,
        completed: false,
        failed: true,
      },
    ],
  },
  {
    id: 3,
    firstName: "Rohan",
    email: "rohan@ems.com",
    password: "123",
    taskCounts: { active: 0, newTask: 1, completed: 2, failed: 0 },
    tasks: [
      {
        taskTitle: "API Integration",
        taskDescription: "Integrate payment gateway APIs",
        taskDate: "2025-09-26",
        category: "Urgent",
        newTask: true,
        active: false,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Code Refactoring",
        taskDescription: "Optimize employee dashboard logic",
        taskDate: "2025-09-19",
        category: "Work",
        newTask: false,
        active: false,
        completed: true,
        failed: false,
      },
      {
        taskTitle: "Team Training",
        taskDescription: "Conduct React training session",
        taskDate: "2025-09-17",
        category: "Other",
        newTask: false,
        active: false,
        completed: true,
        failed: false,
      },
    ],
  },
  {
    id: 4,
    firstName: "Meera",
    email: "meera@ems.com",
    password: "123",
    taskCounts: { active: 1, newTask: 0, completed: 1, failed: 1 },
    tasks: [
      {
        taskTitle: "UI Testing",
        taskDescription: "Perform cross-browser UI testing",
        taskDate: "2025-09-22",
        category: "Work",
        newTask: false,
        active: true,
        completed: false,
        failed: false,
      },
      {
        taskTitle: "Knowledge Base",
        taskDescription: "Write documentation for EMS usage",
        taskDate: "2025-09-18",
        category: "Other",
        newTask: false,
        active: false,
        completed: true,
        failed: false,
      },
      {
        taskTitle: "Missed Deadline",
        taskDescription: "Task delayed due to dependency",
        taskDate: "2025-09-15",
        category: "Work",
        newTask: false,
        active: false,
        completed: false,
        failed: true,
      },
    ],
  },
];

const seedAdmin = [
  {
    id: 1,
    firstName: "Admin",
    email: "admin@me.com",
    password: "123",
  },
];

export const seedLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(seedEmployees));
  localStorage.setItem("admin", JSON.stringify(seedAdmin));
};

export const getLocalStorage = () => ({
  employees: JSON.parse(localStorage.getItem("employees") || "[]"),
  admin: JSON.parse(localStorage.getItem("admin") || "[]"),
});

export const saveEmployees = (employees) => {
  localStorage.setItem("employees", JSON.stringify(employees));
};

//////landmark///////
