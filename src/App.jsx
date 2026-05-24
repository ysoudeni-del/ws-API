import React from "react";
import UserList from "./components/UserList";
import { Route, Routes } from "react-router-dom";
import UserDescription from "./components/UserDescription";


const App = () => {
  return (
    <div>
      <h1 className="text-center text-6xl text-black bg-sky-300 py-2 ">
        User Placeholder
      </h1>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/description/:id" element={<UserDescription />} />
      </Routes>
    </div>
  );
};

export default App;
