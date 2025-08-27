import { useRef } from "react";

export default function Video(){

    const ref = useRef(null);
    console.log(ref);

    const handlePlay=()=>{
        ref.current.play();
    }
    const handlePause=()=>{
        ref.current.pause();
    }

    return (
        <>
        <video ref={ref} src="https://2e2bffba-ba87-4a57-a2dc-bb6f3919e178.mdnplay.dev/shared-assets/videos/flower.webm"></video>
        <button onClick={handlePlay} >Play</button>
        <button onCanPlay={handlePause} >Pause</button>
        </>
    )
}