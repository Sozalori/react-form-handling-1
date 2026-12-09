import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Greeting Message")
  const [inputMessage, setInputMessage] = useState("")

  const inputHandler = (e) => {
    setInputMessage(e.target.value)
  }

  const handleButton = () => {
    setMessage(inputMessage)
  }

  return (
    <div className="App">
      <div className="greeting-container">{message}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input id="greeting-message" type="text" value={inputMessage} onChange={inputHandler}/>
      </div>

      <div className="buttons">
        <button onClick={handleButton}>Update text</button>
      </div>
    </div>
  );
}

export default App;
