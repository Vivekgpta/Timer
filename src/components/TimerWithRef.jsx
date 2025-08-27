import { useState,useEffect,  useRef } from "react";

export default function TimerWithRef(){
    const [time, setTime] = useState(3610);

    const handleTimer= useRef(null);

    const getvalSoon =(val)=>{
        return val<10?`0${val}`:val;
    }


    const displayTime=(timeInSec)=>{
        const sec = timeInSec% 60;
        const mn = Math.floor((timeInSec % 3600)/60);
        const hr = Math.floor(timeInSec / 3600);

        return `${getvalSoon(hr)}:${getvalSoon(mn)}:${getvalSoon(sec)}`;
    }

    const handleStart =()=>{
        console.log("HandeStart");

        if(handleTimer.current!=null){
            return ;
        }

        handleTimer.current = setInterval(()=>{
            console.log("HandleID", handleTimer.current);

            setTime((value)=>{
                if(value==0){
                    clearInterval(handleTimer.current);
                    return 0;
                }
                return value-1;
            });

        },1000);
    };


    const handleStop =() =>{
        console.log("HandleStop");
        clearInterval(handleTimer.current);
        handleTimer.current=null;
    };
    const handleRestart =()=>{
        console.log("object")
        handleStop();
        setTime(3670);
    };

    useEffect(()=>{
        return handleStop;
    },[])

    return (
        <>
        <h1>{displayTime(time)}</h1>
        <button onClick={handleStart}>Start</button>
        <button onClick={handleStop}>Stop</button>
        <button onCanPlay={handleRestart}>Restart</button>
        
        </>
    )
}