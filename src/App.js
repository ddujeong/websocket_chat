import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [nickName, setNickName] = useState("익명");
  const ws = useRef(null); // useRef => 해당 컴포넌트가 리랜더링 되도 초기화되지 않는 변수

  const sendMessage = () => {
    if (nickName.trim() === "익명") {
      if (!window.confirm("익명으로 시작하시겠습니까?")) {
        alert("닉네임을 입력해주세요");
        return;
      }
    }
    if (input.trim() !== "") {
      ws.current.send(`${nickName}: ${input}`);
      setInput("");
    } else {
      return;
    }
  };

  useEffect(() => {
    ws.current = new WebSocket("ws://localhost:8888/ws/chat");
    // 웹소켓 연결 생성 => 컴포넌트가 다시 랜더링 되도 ws.current에 저장된 WebSocket 객체는 유지
    ws.current.onopen = () => console.log("웹 소켓 연결 성공!");
    ws.current.onmessage = (e) => {
      let newMessage = e.data;
      newMessage = newMessage.split(":").slice(1).join(":").trim();

      // 서버가 보낸 메세지를 기존 메세지 배열에 추가
      setMessages((prevMsg) => [...prevMsg, newMessage]);
      // 기존 메세지가 있으면 다음에 e.data 찍기
      // e.data -> 서버가 보낸 메세지 1개 (가장 최근 메세지)
    };
    ws.current.onclose = () => console.log("연결 종료!");
    ws.current.onerror = (err) => console.error("웹소켓 에러", err);

    return () => ws.current.close();
  }, []);

  return (
    <div className="App">
      <h2>리액트 + 스프링부트 웹 소켓 채팅</h2>
      <input
        placeholder="닉네임 입력"
        value={nickName}
        onChange={(e) => setNickName(e.target.value)}
        style={{
          width: 600,
          padding: 10,
          marginBottom: 10,
          backgroundColor: "pink",
        }}
      ></input>
      <div
        style={{
          border: "1px solid #ddd",
          height: 300,
          padding: 10,
          overflowY: "auto",
        }}
      >
        {messages.map((msg, idx) => (
          <div key={idx}>{msg}</div>
        ))}
      </div>

      <input
        style={{
          width: 600,
          padding: 10,
        }}
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
      ></input>
      <button onClick={sendMessage}>전송</button>
    </div>
  );
}

export default App;
