import { useEffect, useState } from "react";


export default function Timer(){
    const [Timer, setTime]=useState(10);

    useEffect(()=>{
        const handleID = setInterval(()=>{
            console.log("Start");

            setTime((time)=>{
                if(time==0){
                    clearInterval(handleID);
                    return 0;
                }
                return time-1;
            });
        },1000);

       return () => {
      clearInterval(handleID);
      console.log("🧹 Cleanup: Timer Stopped");
    };

    },[]);

    return (
        <>
        <h1>Timer: {Timer}</h1>
        </>
    )
}