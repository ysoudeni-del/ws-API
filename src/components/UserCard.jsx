import React from "react";
import { useNavigate } from "react-router-dom";

const Usercard = ({ user }) => {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate(`/description/${user.id}`)}
      className="w-60 border border-gray-300 rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow text-left"
    >
      <img
        draggable={false}
        alt="user"
        src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png"
        className="w-full h-32 object-cover"
      />
      <div className="p-4">
        <div className="font-semibold text-gray-900">{user.name}</div>
        <div className="text-gray-500 text-sm">www.instagram.com</div>
      </div>
    </button>
  );
};

export default Usercard;
