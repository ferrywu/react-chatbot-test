import { useState } from "react";
import { hf } from "../utils/hfClient";
import MessageInput from "./MessageInput";
import MessagePair from "./MessagePair";

export default function ChatInterface() {
  const [chatHistory, setChatHistory] = useState([]);

  const handleMessageSend = async (message) => {
    const result = await hf.chatCompletion({
      model: "openai/gpt-oss-20b",
      messages: [{ role: "user", content: message }],
    });

    const assistantReply = result.choices[0].message.content;
    const newPair = { user: message, assistant: assistantReply };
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
