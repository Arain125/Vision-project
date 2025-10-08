import React, { useEffect, useRef } from "react";
import Logo from "../../assets/logo.png";
function Sidebar({ conversation, userData }) {
  const scrollRef = useRef(null);

  // Auto scroll to bottom when new messages are added
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [conversation]);

  return (
    <div className="w-[280px] bg-gray-900 p-4 text-white flex flex-col overflow-y-auto relative z-10 h-full">
      <div className="sticky top-0 bg-gray-900 pb-3 mb-3 border-b border-gray-700 z-10">
     <img src={Logo} alt="User Speaking" className="w-[200px] h-full " />
         </div>
      

      {conversation.length === 0 && (
        <p className="text-gray-400 text-sm mt-4">No conversations yet...</p>
      )}

      <div
        ref={scrollRef}
        className="flex flex-col gap-4 overflow-y-auto"
        style={{ maxHeight: "calc(100vh - 80px)" }} // adjust height dynamically
      >
        {conversation.map((c, i) => (
          <div
            key={i}
            className="flex flex-col p-3 rounded-lg shadow-sm bg-gray-800 hover:bg-gray-700 transition-colors break-words"
          >
            <p className="text-sm text-blue-300 font-medium">You:</p>
            <p className="text-white text-sm mb-2">{c.user}</p>

            <p className="text-sm text-green-300 font-medium">
              {userData?.assistantName || "Assistant"}:
            </p>
            <p className="text-white text-sm whitespace-pre-wrap">
              {c.assistant}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
