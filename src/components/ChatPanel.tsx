import { useState } from "react";

export default function ChatPanel() {
  const [value, setValue] = useState("");

  return (
    <aside className="chat-panel" aria-label="Ask a question">
      <div className="chat-head">
        <span className="chat-dot" />
        <span className="label">Ask me anything</span>
      </div>
      <p className="chat-msg">
        I read everything that lands here. Usually reply the same day.
      </p>
      <form
        className="chat-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (!value.trim()) return;
          window.location.href = `mailto:yuvrajsingh18811@gmail.com?subject=${encodeURIComponent(
            "Question from the portfolio"
          )}&body=${encodeURIComponent(value)}`;
        }}
      >
        <input
          className="chat-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type a question..."
          aria-label="Your question"
        />
        <button className="chat-send" type="submit" aria-label="Send question">
          &#8594;
        </button>
      </form>
    </aside>
  );
}
