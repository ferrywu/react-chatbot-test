import { useState } from "react";
import ChatSettings from "./ChatSettings";
import MessageInput from "./MessageInput";
import MessagePair from "./MessagePair";
import TokenInput from "./TokenInput";

export default function ChatInterface() {
  const [hfClient, setHFClient] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);
  const [chatSettings, setChatSettings] = useState();

  const handleMessageSend = async (message) => {
    if (!hfClient) {
      alert("Please enter a valid Hugging Face token first.");
      return;
    }
    if (!chatSettings) return;

    const result = await hfClient.chatCompletion({
      model: "openai/gpt-oss-20b",
      messages: [
        { role: "system", content: chatSettings.system },
        { role: "user", content: message },
      ],
      temperature: chatSettings.temperature,
      top_p: chatSettings.top_p,
      max_tokens: chatSettings.max_tokens,
    });

    const assistantReply = result.choices[0].message.content;
    const newPair = { user: message, assistant: assistantReply };
    setChatHistory([newPair, ...chatHistory]);
  };

  const handleHFClientReady = (client) => {
    setHFClient(client);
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
      {/* Token input */}
      <div>
        <TokenInput onHFClientReady={handleHFClientReady} />
      </div>

      {/* Chat settings */}
      <div>
        <ChatSettings onChange={(s) => setChatSettings(s)} />
      </div>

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
