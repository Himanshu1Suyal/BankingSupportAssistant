import { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";

const ChatWindow = ({ messages }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div
      className="bg-light p-3 rounded-4 border border-2 border-secondary-subtle overflow-auto"
      style={{ height: "400px" }}
    >
      {messages.map((msg, index) => (
        <MessageBubble key={index} message={msg} />
      ))}

      <div ref={bottomRef}></div>
    </div>
  );
};

export default ChatWindow;