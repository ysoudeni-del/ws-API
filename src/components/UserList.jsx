import axios from "axios";
import React, { useEffect, useState } from "react";
import Usercard from "./UserCard";


const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="flex flex-wrap justify-center items-center gap-10 my-7 p-7 max-w-11/12 mx-auto bg-sky-100 rounded-2xl border-gray-300 border-r-blue-50">
      {users.map((user) => (
        <Usercard user={user} key={user.id} />
      ))}
    </div>
  );
};

export default UserList;
