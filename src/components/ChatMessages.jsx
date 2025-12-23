export default function ChatMessages() {
  return (
    <div className="h-full overflow-y-auto custom-scroll p-6 space-y-6">
      <div className="text-center">
        <span className="bg-[#161b22] text-[#8b949e] text-xs px-3 py-1 rounded border border-[#30363d]">
          // Session started
        </span>
      </div>

      <div className="flex gap-4">
        <div className="text-[#8b949e] text-xs w-12 text-right">10:30</div>
        <div className="bg-[#161b22] border border-[#30363d] p-3 rounded-sm max-w-xl">
          <div className="text-[#7ee787] font-bold text-sm mb-1">
            Sarah_Dev
          </div>
          <div className="text-sm">
            Hey, did you check the new PR?
          </div>
        </div>
      </div>

      <div className="flex gap-4 justify-end">
        <div className="bg-[#1f2428] border border-[#30363d] p-3 rounded-sm max-w-xl">
          <div className="text-[#58a6ff] font-bold text-sm mb-1">Me</div>
          <div className="text-sm">
            Yeah, looks clean 👍
          </div>
        </div>
        <div className="text-[#8b949e] text-xs w-12">10:32</div>
      </div>

      <div className="flex gap-4">
        <div className="text-[#8b949e] text-xs w-12 text-right">10:35</div>
        <div className="bg-[#161b22] border border-[#30363d] p-3 rounded-sm max-w-xl">
          <div className="text-[#7ee787] font-bold text-sm mb-1">
            Sarah_Dev
          </div>
          <div className="text-sm">
            Hey, look at the latest design updates I pushed.
          </div>
          <img src="https://t3.ftcdn.net/jpg/03/18/60/62/360_F_318606217_Hk8jo2MVoI33SQOkYrfOF929J7JgIP0P.jpg" alt="404" className="mt-2 rounded-2xl w-120 h-70" />
        </div>
        <div>
        </div>
      </div>

      <div className="flex gap-4 justify-end">
        <div className="bg-[#1f2428] border border-[#30363d] p-3 rounded-sm max-w-xl">
          <div className="text-[#58a6ff] font-bold text-sm mb-1">Me</div>
          <div className="text-sm">
            Looks beautiful! Great job on the colors 🎨
          </div>
        </div>
        <div className="text-[#8b949e] text-xs w-12">10:36</div>
      </div>

      <div className="flex gap-4">
        <div className="text-[#8b949e] text-xs w-12 text-right">10:38</div>
        <div className="bg-[#161b22] border border-[#30363d] p-3 rounded-sm max-w-xl">
          <div className="text-[#7ee787] font-bold text-sm mb-1">
            Sarah_Dev
          </div>
          <div className="text-sm">
            Hey, did you like the new design?
          </div>
        </div>
      </div>

      <div className="flex gap-4 justify-end">
        <div className="bg-[#1f2428] border border-[#30363d] p-3 rounded-sm max-w-xl">
          <div className="text-[#58a6ff] font-bold text-sm mb-1">Me</div>
          <div className="text-sm">
            Absolutely! The new design is sleek and user-friendly. Great work!
          </div>
        </div>
        <div className="text-[#8b949e] text-xs w-12">10:40</div>
      </div>

    </div>
  );
}
