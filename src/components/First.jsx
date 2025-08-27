import { useRef } from "react";

export default function First(){
    const ref = useRef(null);

    console.log(ref);
    const handlechange=()=>{
        ref.current="Hello";

    ;}

 return (
    <>
    <h1>Hello from useRef</h1>
    <button onClick={handlechange} >Change</button>
    </>
 )

}