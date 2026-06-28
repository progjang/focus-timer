import {useState, useEffect, useRef} from "react";
import Timer from "./Timer";

function App() {
  const API_SERVER = "https://server-production-d899.up.railway.app"
  const TIMER_KEY = "timer-key";
  const INIT_TIME = 25 * 60;
  const timerId = useRef(null);

  const [isStart, setIsStart] = useState(false);
  const [timer, setTimer] = useState(()=>{
    const saved = localStorage.getItem(TIMER_KEY);
    return saved ? parseInt(saved): INIT_TIME;
  });
  const [selectedValue, setSelectedValue] = useState("");
  const [subjects, setSubjects] = useState([]);

  // 최초 1회만 실행
  useEffect(() => {
    const fetchSubjects = async () => {
      const response = await fetch(`${API_SERVER}/subjects`);
      const data = await response.json();
      setSubjects(data);
    };

    fetchSubjects();
  }, []);

  useEffect(()=>{
    localStorage.setItem(TIMER_KEY, timer);
  }, [timer]);

  function onStartClicked() {
    timerId.current = setInterval(()=>{
      setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timerId.current); // 0 이하가 되면 타이머 정지
            setIsStart(false);
            setTimer(INIT_TIME);
            return 0;
          }
          return prev - 1;
      });
    }, 1000);

    setIsStart(true);
  }
  function onStopClicked() {
    clearInterval(timerId.current);
    setIsStart((prev)=>!prev);
  }

  function onResetClicked() {
    setTimer(INIT_TIME);
  }

  const handleSubjectChange = (event) => {
    setSelectedValue(event.target.value);
  }


  return (
    <div>
      <Timer seconds={timer} />
      {isStart ?   (<button onClick={onStopClicked}>STOP</button> ) : 
      (<div><button onClick={onStartClicked}>START</button> <button onClick={onResetClicked}>RESET</button></div>)}
      <div>
        <select id="subject-select" value={selectedValue} onChange={handleSubjectChange}>
          <option value="" disabled>--choose an option--</option>
          {subjects.map((subject) => (
          <option key={subject.id} value={subject.name}>
            {subject.name}
          </option>
        ))}
        </select>
        {selectedValue && <p>You selected: <strong>{selectedValue}</strong></p>}
      </div>
      {timer === 0 ? <div><h2>Session completed!!!</h2></div>: null}
    </div>
  );
}
export default App;
