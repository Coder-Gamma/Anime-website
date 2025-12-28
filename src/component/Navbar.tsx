import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="absolute z-50 mx-auto w-full">
      <div className="flex justify-between max-w-8xl px-4 py-3">
        {/* LOGO DIV */}
        <div>
          <img src="" alt="" />
          <span>AniMero</span>
        </div>

        {/* MIDDLE DIV  */}
        <div>
          <Link to="/">Home</Link>
          <Link to="/">Anime</Link>
          <Link to="/">Movies</Link>
          <Link to="/">Popular</Link>
        </div>

        <div>
          <button className=" text-body text-primary border-secondary">
            Log In
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
