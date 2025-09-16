import { useState } from "react";

export default function ChatInterface() {
  const [input, setInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  const handleSend = () => {
    if (!input.trim()) return;

    const fakeResponse =
      "This is a simulated response.\nIt can span multiple lines.";
    const newPair = { user: input, assistant: fakeResponse };

    setInput("");
    setChatHistory([newPair, ...chatHistory]);
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "600px",
        margin: "auto",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
    >
      {/* Input area */}
      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          style={{ flex: 1, padding: "10px", fontSize: "16px" }}
        />
        <button onClick={handleSend} style={{ padding: "10px 20px" }}>
          Send
        </button>
      </div>

      {/* Chat history */}
      <div>
        {chatHistory.map((pair, index) => (
          <div key={index} style={{ marginBottom: "16px" }}>
            <div style={{ fontWeight: "bold", marginBottom: "4px" }}>User:</div>
            <div
              style={{
                backgroundColor: "#e0f7fa",
                padding: "10px",
                borderRadius: "8px",
                whiteSpace: "pre-wrap",
                marginBottom: "4px",
              }}
            >
              {pair.user}
            </div>

            <div style={{ fontWeight: "bold", margin: "8px 0 4px" }}>
              Assistant:
            </div>
            <div
              style={{
                backgroundColor: "#f1f1f1",
                padding: "10px",
                borderRadius: "8px",
                whiteSpace: "pre-wrap",
                marginBottom: "4px",
              }}
            >
              {pair.assistant}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
