import React from "react";
import { MoveRight } from "lucide-react";
function RightCardContent(props){
    return (
          <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
                <h2 className="bg-white rounded-full w-14 h-14 flex justify-center items-center text-2xl font-semibold">1</h2>
                <div>
                    <p className="text-xl leading-relaxed text-white mb-10">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt ullam pariatur, accusamus est reprehenderit nesciunt.</p>
                    <div className="flex justify-between">
                        <button className="bg-blue-600 text-white font-medium px-8 py-2 rounded-full">{props.tag}</button>
                        <button className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-full"><MoveRight /></button>
                    </div>
                </div>
         </div>
    )
}

export default RightCardContent;