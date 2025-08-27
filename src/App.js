import { useRef, useState } from "react";
import MyInput from "./MyInput";
import "./styles.css";
import MyButton from "./MyButton";

const App = () => {
  const [time, setTime] = useState({ hrs: 0, mins: 0, secs: 0 });
  const timerRef = useRef(null);
  const [status, setStatus] = useState("Default");

  const startTimer = () => {
    if (timerRef.current || (!time.hrs && !time.mins && !time.secs)) {
      return;
    }
    function totalTimeInSecs(time) {
      return time.hrs * 3600 + time.mins * 60 + time.secs;
    }
    setStatus("Running");
    timerRef.current = setInterval(() => {
      setTime((prev) => {
        const total = totalTimeInSecs(prev) - 1;
        if (total <= 0) {
          resetTimer();
          return { hrs: 0, mins: 0, secs: 0 };
        }
        return {
          hrs: Math.floor(total / 3600),
          mins: Math.floor((total % 3600) / 60),
          secs: Math.floor(total % 60),
        };
      });
    }, 1000);
  };

  const resetTimer = () => {
    setStatus("Default");
    clearInterval(timerRef.current);
    timerRef.current = null;
    setTime({ hrs: 0, mins: 0, secs: 0 });
    return;
  };

  const pauseTimer = () => {
    setStatus("Paused");
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <div>
        <div
          className="timer"
          style={{ width: "200px", display: "flex", gap: "10px" }}
        >
          <MyInput time={time} setTime={setTime} typ="hrs" />
          <MyInput time={time} setTime={setTime} typ="mins" />
          <MyInput time={time} setTime={setTime} typ="secs" />
        </div>
        <div
          style={{
            marginTop: "10px",
            display: "flex",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          {status == "Default" && (
            <MyButton
              label={"Start"}
              style={{ background: "green" }}
              clickHandler={startTimer}
            />
          )}
          {status == "Running" && (
            <MyButton
              label={"Pause"}
              style={{ background: "orange" }}
              clickHandler={pauseTimer}
            />
          )}
          {status == "Paused" && (
            <MyButton
              label={"Resume"}
              style={{ background: "purple", color: "white" }}
              clickHandler={startTimer}
            />
          )}
          <MyButton
            label={"Reset"}
            style={{ background: "red" }}
            clickHandler={resetTimer}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
