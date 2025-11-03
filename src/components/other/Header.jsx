// import React from "react";

// const Header = ({ changeUser, data }) => {
//   const name = data?.firstName || "Admin";

//   const logOutUser = () => {
//     localStorage.setItem("loggedInUser", "");
//     changeUser?.("");
//   };

//   return (
//     <div className="flex items-end justify-between">
//       <h1 className="text-2xl font-medium">
//         Hello <br />
//         <span className="text-3xl font-semibold">{name} 👋</span>
//       </h1>
//       <button
//         onClick={logOutUser}
//         className="bg-red-600 text-base font-medium text-white px-5 py-2 rounded-sm"
//       >
//         Log Out
//       </button>
//     </div>
//   );
// };

// export default Header;

////finally///////////////////////////////////////////////////////////////////////////////////////////////////////
import React from "react";

const Header = ({ changeUser, data }) => {
  const name = data?.firstName || "Admin";

  const logOutUser = () => {
    localStorage.setItem("loggedInUser", "");
    changeUser?.("");
  };

  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-3xl font-bold text-white">
        Hello, <span className="text-emerald-400">{name} 👋</span>
      </h1>
      <button
        onClick={logOutUser}
        className="bg-red-600 text-white px-5 py-2 rounded hover:bg-red-700 transition"
      >
        Log Out
      </button>
    </div>
  );
};

export default Header;

//////landmark///////
