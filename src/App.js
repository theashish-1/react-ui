import './App.css';
import Chat from './components/Chat';
import './components/Navbar'
import Navbar from './components/Navbar';
import Response from './components/Response';
function App() {
  return (
    <div>
      <div className='wrapper'>
        <Navbar/>
        <div className='chat-response'>
          <div className='chat'>
            <Chat/>
          </div>
          <div className='response'>
            <Response/>
          </div>
        </div>

      </div>

    </div>
  );
}

export default App;
