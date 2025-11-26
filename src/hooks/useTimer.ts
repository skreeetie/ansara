import { useEffect, useRef, useState } from "react";
import type { Time } from "../types/Time";

const initialState: Time = {
  sec: 0,
  min: 0,
  hour: 0
}

export const useTimer = (needToRun: boolean) => {
  const [time, setTime] = useState(initialState);
  const [isRunning, setIsRunning] = useState(needToRun);
  const intervalRef = useRef(0);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prev => {
          const newTime = {...prev}
          newTime.sec++;
          if (newTime.sec === 60) {
            newTime.min++;
            newTime.sec = 0;
          }
          if (newTime.min === 60) {
            newTime.hour++;
            newTime.min = 0;
          }
          return newTime;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [isRunning])

  return {time, setIsRunning}
}