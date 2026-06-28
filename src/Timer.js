function Timer({seconds}){
  const calMinutes = Math.floor(seconds/60);
  const calSeconds = seconds % 60;

  const minutesStr = calMinutes < 10 ? `0${calMinutes}` : calMinutes;
  const secondsStr = calSeconds < 10 ? `0${calSeconds}` : calSeconds;
  return <h2>{`${minutesStr} : ${secondsStr}`}</h2>
}

export default Timer;