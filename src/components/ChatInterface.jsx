import { useEffect, useState } from "react";
import { hf } from "../utils/hfClient";
import MessageInput from "./MessageInput";
import MessagePair from "./MessagePair";

export default function ChatInterface() {
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    const testHF = async () => {
      const result = await hf.chatCompletion({
        model: "openai/gpt-oss-20b",
        messages: [{ role: "user", content: "Hello!" }],
      });
      console.log("HF：", result.choices[0].message.content);
    };

    testHF();
  }, []);

  const handleMessageSend = (message) => {
    const fakeResponse =
      "This is a simulated response.\nIt can span multiple lines.";
    const newPair = { user: message, assistant: fakeResponse };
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
      <div>
        <MessageInput onSend={handleMessageSend} />
      </div>

      {/* Chat history */}
      <div>
        {chatHistory.map((pair, index) => (
          <MessagePair
            key={index}
            userMessage={pair.user}
            assistantMessage={pair.assistant}
          />
        ))}
      </div>
    </div>
  );
}
