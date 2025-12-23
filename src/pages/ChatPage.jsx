import { useState } from "react";
import Sidebar from "../components/Sidebar";
import ChatHeader from "../components/ChatHeader";
import ChatMessages from "../components/ChatMessages";
import ChatInput from "../components/ChatInput";
import ProfileView from "../components/ProfileView";

export default function ChatPage() {
  const [activeChat, setActiveChat] = useState(1);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <div
      className="min-h-screen flex justify-center bg-[#0d1117] text-[#c9d1d9]"
      style={{ fontFamily: "Fira Code, monospace" }}
    >
      <div className="flex w-full max-w-400 border-x border-[#30363d] shadow-2xl">
        <Sidebar
          activeChat={activeChat}
          setActiveChat={setActiveChat}
          setShowProfile={setShowProfile}
        />

        <main className="flex-1 flex flex-col h-screen relative">
          {!showProfile && (
            <>
              <ChatHeader setShowProfile={setShowProfile} />

              <div className="flex-1 min-h-0">
                <ChatMessages />
              </div>

              <ChatInput />
            </>
          )}

          {showProfile && <ProfileView setShowProfile={setShowProfile} />}
        </main>
      </div>
    </div>
  );
}
