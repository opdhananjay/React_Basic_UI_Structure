import React from "react";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

function Page1Content(props){
    return (
        <div className="py-10 px-10 h-[90vh] gap-10 flex justify-between">
            <LeftContent/>
            <RightContent users={props.users}/>
        </div>
    )
}

export default Page1Content;