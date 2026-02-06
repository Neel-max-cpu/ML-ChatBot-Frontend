"use client";

import { useState } from "react";

export default function ChatInput({
  onSend
}: {
  onSend: (text: string) => void;
}) {
  const [value, setValue] = useState("");

  const handleSend = () => {
    if (!value.trim()) return;
    onSend(value);
    setValue("");
  };

  return (
    <div className="border-t p-3 flex gap-2">
      <input
        className="flex-1 border rounded px-3 py-2 text-sm text-black"
        placeholder="Type your message..."
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={e => e.key === "Enter" && handleSend()}
      />
      <button
        className="bg-blue-600 text-white px-4 rounded text-sm"
        onClick={handleSend}
      >
        Send
      </button>
    </div>
  );
}
