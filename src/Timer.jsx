import React,{ useState, useEffect} from 'react';

function Timer(){
    const [isRunning, setIsRunning] = useState(false);
    const [time, setTime] = useState(0);

    useEffect(()=>{
        let interval;
        if(isRunning){
            interval = setInterval(()=>{
                setTime( t => t + 1);
            },1000)
        }
        return()=>{
            clearInterval(interval)
        }
    },[isRunning])

    return(
        <>
            <h1>{time}</h1>
            <button onClick={()=> setIsRunning(true)}>Start</button>
            <button onClick={()=> setIsRunning(false)}>Stop</button>
        </>
    );
}
export default Timer;