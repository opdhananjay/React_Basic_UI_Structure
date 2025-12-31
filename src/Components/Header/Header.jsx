import React from "react";
import { Link } from "react-router-dom";
import '../../Shared/tailwind-component.css';

function Header(){
    return (
        <nav className=" w-full fixed top-0 p-4 bg-white-600"> 
            <Link to="/about" className="hover:underline pr-4">
                About
            </Link>
           <Link to="/UI1" className="hover:underline pr-4">
              First UI
           </Link>
        </nav>
    )
}

export default Header;