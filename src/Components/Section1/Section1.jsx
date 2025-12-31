import React from "react";
import '../../Shared/tailwind-component.css';
import Navbar from "./Navbar";
import Page1Content from "./Page1Content";

function Section1(props){
    console.log("props",props.users);
    return (
        <div className="h-screen w-full">
           <Navbar/>
           <Page1Content users={props.users} />
        </div>
    )
}

export default Section1;