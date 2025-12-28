import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="absolute z-50 mx-auto w-full">
      <div className="flex justify-between items-center max-w-8xl h-14 px-4 py-3 text-text">
        {/* LOGO DIV */}
        <Link to="/" className="flex gap-1 text-2xl hover:cursor-pointer">
          {/* <img src={logo} alt="animero logo" className="w-36" /> */}
          <span className="text-primary">Ani</span>
          <span>Mero</span>
        </Link>

        {/* MIDDLE DIV  */}
        <div className="flex gap-6">
          <Link className="hover:text-primary" to="/">
            Home
          </Link>
          <Link className="hover:text-primary " to="/">
            Anime
          </Link>
          <Link className="hover:text-primary" to="/">
            Movies
          </Link>
          <Link className="hover:text-primary" to="/">
            Popular
          </Link>
        </div>

        <div>
          <button
            className="inline-flex justify-center items-center px-6 py-1 rounded-lg  font-body text-heading
          transition-all duration-300 ease-in-out active:scale-95 bg-primary/55 text-body hover:scale-105 hover:bg-accent hover:text-text"
          >
            Log In
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
