import React, { useEffect, useState } from "react"

export default function Button({text, color, onClick, type="pill"}){
    const[style,setStyle] = useState("")
    useEffect(()=>{
        let s = "border-2 rounded-full w-fit px-4 py-2 cursor-pointer bg-pink-300 hover:bg-pink-400"
        if(color)
            s = "bg-["+color+"] border-2 rounded-full w-fit px-4 py-2 cursor-pointer"
        if(type == "circle")
            s = s+" px-0 py-0 h-20 w-20 grid place-items-center"
        setStyle(s)    
    },[color,type])

    return(
        <div onClick ={onClick} 
                // className={color
                //     ?"bg-["+color+"] border-2 rounded-full w-fit px-4 py-2 cursor-pointer"
                //     :"border-2 rounded-full w-fit px-4 py-2 cursor-pointer bg-pink-300 hover:bg-pink-400"}>
                className={style}>
            {text}
        </div>
    )
    }