import React,{useState} from "react";

export function DemoFun(){
    const[msg,setMsg]=useState("Hello User");
    return(
        <div>
            <h1>{msg}</h1>
            <button onClick={()=>setMsg("Welcome to React session!")}>Click Me</button>
        </div>
    );
}

export function Parent(){
    return(
        <div>
            <Greeting message="Good noon"/>
        </div>
    );
}


export function Greeting(props){
    return(
        <h2>{props.message}</h2>
    );
}
