import { useState } from "react";

const ChatInput = ({ onSend, loading }) => {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    onSend(input);
    setInput("");
  };

  return (
    <div className="input-group mt-3">
      <input
        type="text"
        placeholder="Ask banking question..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="form-control"
      />

      <button
        type="button"
        onClick={handleSend}
        disabled={loading}
        className="btn btn-primary"
      >
        {loading ? (
          <>
            <span
              className="spinner-border spinner-border-sm me-2"
              role="status"
              aria-hidden="true"
            ></span>
            Thinking...
          </>
        ) : (
          "Send"
        )}
      </button>
    </div>
  );
};

export default ChatInput;