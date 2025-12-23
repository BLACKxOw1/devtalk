export default function ChatHeader({ setShowProfile }) {
  return (
    <header className="h-16 border-b border-[#30363d] flex items-center justify-between px-6 bg-[#0d1117]">
      <div className="flex items-center gap-3">
        <span className="text-[#8b949e] text-sm">import</span>
        <span className="text-[#c9d1d9] font-bold text-lg">
          {"{ "}
          <span className="text-[#7ee787]">Sarah_Dev</span>
          {" }"}
        </span>
        <span className="text-[#8b949e] text-sm">from</span>
        <span className="text-[#a5d6ff] text-sm">'./contacts'</span>
      </div>

      <div className="flex gap-4 text-[#8b949e]">
        <button className="hover:text-[#58a6ff]">call()</button>
        <button className="hover:text-[#58a6ff]">video()</button>
        <button
          onClick={() => setShowProfile(true)}
          className="hover:text-[#58a6ff]"
        >
          profile()
        </button>
      </div>
    </header>
  );
}
