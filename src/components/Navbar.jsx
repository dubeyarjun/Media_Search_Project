import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <div className="flex justify-between items-center py-6 px-10 bg-gray-900">
        <Link to="/" className="text-2xl font-medium">
          MediaSearch
        </Link>
        <div className="flex gap-5 text-xl items-center">
          <Link
            className="text-base active:scale-95 font-medium bg-blue-600 rounded px-4 py-2 text-white"
            to="/"
          >
            Search
          </Link>
          <Link
            className="text-base active:scale-95 font-medium bg-blue-600 rounded px-4 py-2 text-white"
            to="/collection"
          >
            Collection
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
