const MessageBubble = ({ message }) => {
  return (
    <div
      className={`d-flex mb-3 ${
        message.sender === "user"
          ? "justify-content-end"
          : "justify-content-start"
      }`}
    >
      <div
        className={`p-3 rounded-4 shadow-sm ${
          message.sender === "user"
            ? "bg-primary text-white"
            : "bg-white text-dark border border-1 border-secondary-subtle"
        }`}
        style={{ maxWidth: "75%" }}
      >
        <strong className="d-block mb-1 text-uppercase fs-7">
          {message.sender === "user" ? "User" : "AI"}
        </strong>
        <div>{message.text}</div>
      </div>
    </div>
  );
};

export default MessageBubble;