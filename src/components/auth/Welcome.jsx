import React from "react";
import { Link } from "react-router-dom";

const Welcome = () => {
  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center px-4">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Welcome to Keep
        </h1>

        <p className="text-gray-500 mb-8">
          Save your thoughts, ideas and notes in one place.
        </p>

        <div className="flex flex-col gap-4">
          <Link
            to="/login"
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-3 rounded-lg"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="border border-yellow-400 hover:bg-yellow-50 text-gray-800 font-semibold py-3 rounded-lg"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
