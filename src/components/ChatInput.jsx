import { useRef, useState } from "react";

export default function ChatInput() {
  const [value, setValue] = useState("");
  const textareaRef = useRef(null);

  const handleChange = (e) => {
    setValue(e.target.value);

    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      textareaRef.current.scrollHeight + "px";
  };

  return (
    <div className="p-4 border-t border-[#30363d] bg-[#0d1117]">
      <div className="bg-[#161b22] border border-[#30363d] p-2 rounded-sm">
        <div className="flex gap-2 items-start">
          <span className="text-[#7ee787] font-bold pt-1">{">>"}</span>

          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            rows={1}
            placeholder="Type your message..."
            className="flex-1 bg-transparent resize-none overflow-hidden text-[#c9d1d9] text-sm focus:outline-none font-mono leading-relaxed"
          />

          <button className="text-[#58a6ff] px-3 py-1 text-xs border border-[#30363d] hover:border-[#58a6ff] self-end">
            send()
          </button>
        </div>
      </div>
    </div>
  );
}
