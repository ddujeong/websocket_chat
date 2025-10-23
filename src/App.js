import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const sendMessage = () => {};

  useEffect(() => {
    new WebSocket("ws://localhost:8888/ws/chat");
    // 웹소켓 연결 생성
  }, []);

  return (
    <div className="App">
      <h2>리액트 + 스프링부트 웹 소켓 채팅</h2>
      <div
        style={{
          border: "1px solid #ddd",
          height: 300,
          padding: 10,
          overflowY: "auto",
        }}
      >
        {}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "ENTER" && sendMessage()}
      ></input>
      <button onClick={sendMessage()}></button>
    </div>
  );
}

export default App;
