import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <main className="flex p-9 justify-center">
      <div className="max-w-sm w-full mx-auto h-[90vh] max-h-[800px] bg-neutral-50 shadow-xl rounded-xl flex flex-col justify-end gap-3 p-6">
        <header className="bg-neutral-50 w-full py-2">
          <h1 className="font-bold w-full text-3xl">Welcome to PopX</h1>
          <h2 className="p-1  leading-snug text-gray-500">
            Lorem ipsum dolor sit amet, <br /> consectetur adipisicing elit.
          </h2>
        </header>

        <button
          onClick={() => navigate("/signup")}
          className="w-full bg-violet-300  hover:bg-violet-800 hover:text-white transition-transform duration-100 hover:scale-102 font-semibold py-3 rounded-lg"
          aria-label="Create an account"
        >
          Create Account
        </button>
        <button
          onClick={() => navigate("/signin")}
          className="w-full bg-violet-300 hover:bg-violet-800 hover:text-white text-black transition-transform duration-200 hover:scale-102 font-semibold py-3 rounded-lg"
          aria-label="Login to your account"
        >
          Already Registered? Login
        </button>
      </div>
    </main>
  );
};

export default Landing;
