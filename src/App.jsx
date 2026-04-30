import { useState } from "react";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import { sendMessageToLLM } from "./services/api";

function App() {
  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      text: "Hello! I am your Banking Support Assistant.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const handleSend = async (userText) => {
    const userMessage = {
      sender: "user",
      text: userText,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    const aiResponse = await sendMessageToLLM(userText);

    const assistantMessage = {
      sender: "assistant",
      text: aiResponse,
    };

    setMessages((prev) => [...prev, assistantMessage]);

    setLoading(false);
  };

  return (
    <div className="container py-5">
      <div className="card shadow-sm mx-auto" style={{ maxWidth: "760px" }}>
        <div className="card-body">
          <h2 className="card-title mb-3">AI Banking Support Assistant</h2>
          <p className="text-muted mb-4">
            Ask your banking questions and get safe support quickly.
          </p>

          <ChatWindow messages={messages} />

          <ChatInput onSend={handleSend} loading={loading} />
        </div>
      </div>
    </div>
  );
}

export default App;