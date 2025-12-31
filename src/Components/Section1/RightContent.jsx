import React from "react";
import RightCard from "./RightCard";

function RightContent(props){
    return (
        <div className="h-full w-2/3 p-4 flex gap-10 overflow-x-auto">
            {props.users.map(function(obj,idx){
                return <RightCard key={idx} id={idx} img={obj.img} tag={obj.tag} />
            })}
        </div>
    );
}


export default RightContent;