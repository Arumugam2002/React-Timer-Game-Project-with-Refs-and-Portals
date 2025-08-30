import Player from './components/Player.jsx';
import TimerChallenge from './components/TimerChallenge.jsx';

function App() {
  return (
    <>
      <Player />
      <div id="challenges">

        <TimerChallenge title="Easy" targetTime={1} />
        <TimerChallenge title="Medium" targetTime={10} />
        <TimerChallenge title="Hard" targetTime={20} />
        <TimerChallenge title="Very Hard" targetTime={30} />
      </div>
    </>
  );
}

export default App;
