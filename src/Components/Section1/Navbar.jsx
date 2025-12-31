import React from "react";

function Navbar(){
    return (
        <div className="flex items-center justify-between px-6 py-8">
            <h2 className="bg-black text-white px-5 py-2 rounded-full uppercase">Target Audience</h2>
            <button className="bg-gray-200 px-4 py-2 rounded-full uppercase text-sm tracking-widest">Digital Banking Platform</button>
        </div>
    )
}

export default Navbar;