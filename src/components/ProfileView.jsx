export default function ProfileView({ setShowProfile }) {
  return (
    <div className="absolute inset-0 bg-[#0d1117] z-20">
      <div className="h-16 border-b border-[#30363d] flex items-center justify-between px-6">
        <h2 className="font-bold">config.json</h2>
        <button
          onClick={() => setShowProfile(false)}
          className="text-[#ff7b72] border border-[#ff7b72] px-3 py-1 text-xs cursor-pointer"
        >
          close()
        </button>
      </div>

      <div className="p-8 text-sm text-[#8b949e]">
        // User profile content here
      </div>
    </div>
  );
}