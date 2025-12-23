import chats from "../data/chats";

export default function Sidebar({ activeChat, setActiveChat, setShowProfile }) {
  return (
    <aside className="w-80 border-r border-[#30363d] bg-[#0d1117] flex flex-col">
      <div className="p-4 border-b border-[#30363d]">
        <h1 className="text-[#58a6ff] font-bold">&lt;DevTalk /&gt;</h1>
      </div>

      <div className="flex-1 overflow-y-auto custom-scroll">
        {chats.map(chat => (
          <div
            key={chat.id}
            onClick={() => {
              setActiveChat(chat.id);
              setShowProfile(false);
            }}
            className={`p-3 cursor-pointer ${
              activeChat === chat.id
                ? "bg-[#1f2428]"
                : "hover:bg-[#161b22]"
            }`}
          >
            <div className="font-bold text-sm">{chat.name}</div>
            <div className="text-xs text-[#8b949e]">{chat.lastMsg}</div>
          </div>
        ))}
      </div>

      <div
        onClick={() => setShowProfile(true)}
        className="p-3 border-t border-[#30363d] cursor-pointer"
      >
        currentUser
      </div>
    </aside>
  );
}
