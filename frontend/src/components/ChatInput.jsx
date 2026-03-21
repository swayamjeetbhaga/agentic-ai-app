function ChatInput({ input, setInput, sendMessage, disabled }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (input.trim() && !disabled) sendMessage();
    }
  };

  return (
    <div className="input-group">
      <textarea
        className="form-control bg-dark text-light border-dark-custom input-focus"
        rows={1}
        placeholder="Ask about symptoms, treatments, diet..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        style={{ resize: "none", minHeight: "48px" }}
        disabled={disabled}
      />
      <button
        className="btn btn-primary px-4"
        onClick={sendMessage}
        disabled={disabled || !input.trim()}
      >
        Send
      </button>
    </div>
  );
}

export default ChatInput;