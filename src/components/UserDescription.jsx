import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UserDescription = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setUser(res.data))
      .catch((error) => console.log(error));
  }, [id]);

  if (!user) return <p>Chargement...</p>;

  return (
    <div>
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="text-2xl cursor-pointer my-2"
      >
        ←
      </button>
      <p>Back</p>
      <h1 className="text-center text-3xl py-4">User Description</h1>
      <div className="bg-gray-400 text-7xl text-white w-35 h-35 mx-auto border-4 border-green-400 flex justify-center items-center rounded-full">
        {user.name[0]}
      </div>
      <div className="text-4xl space-y-3 text-center my-6 bg-gray-400 py-4 rounded-3xl border-none">
        <p>{user.name}</p>
        <p>{user.username}</p>
        <p>{user.email}</p>
        <p>{user.address.city}</p>
        <p>{user.website}</p>
      </div>
    </div>
  );
};

export default UserDescription;
