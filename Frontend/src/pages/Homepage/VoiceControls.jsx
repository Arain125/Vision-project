import React, { useEffect, useState } from "react";
import { Send, Mic } from "lucide-react";
import userGif from "../../assets/user.gif";
import aiGif from "../../assets/ai.gif";

function VoiceControls({ setVoiceReady, onManualInput, videoRef }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [manualText, setManualText] = useState("");
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  useEffect(() => {
    const handleStart = () => setIsSpeaking(true);
    const handleEnd = () => {
      setIsSpeaking(false);
      // Pause video when speech synthesis ends naturally
      if (videoRef?.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    };

    window.speechSynthesis.addEventListener("start", handleStart);
    window.speechSynthesis.addEventListener("end", handleEnd);

    return () => {
      window.speechSynthesis.removeEventListener("start", handleStart);
      window.speechSynthesis.removeEventListener("end", handleEnd);
    };
  }, [videoRef]);

  const toggleVoice = () => {
    if (!voiceEnabled) {
      setVoiceReady(true);
      setVoiceEnabled(true);

      const utter = new SpeechSynthesisUtterance("Voice activated");

      utter.onstart = () => {
        setIsSpeaking(true);

        // Play video when voice activated starts
        if (videoRef?.current) {
          videoRef.current.play().catch((err) => {
            console.warn("Video play failed:", err);
          });
        }
      };

      utter.onend = () => {
        setIsSpeaking(false);

        // Pause video when utterance ends
        if (videoRef?.current) {
          videoRef.current.pause();
          videoRef.current.currentTime = 0;
        }
      };

      window.speechSynthesis.speak(utter);
    } else {
      setVoiceEnabled(false);
      setVoiceReady(false);
      setIsSpeaking(false);

      // Pause and reset video when voice cancelled manually
      if (videoRef?.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  };

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    if (!manualText.trim()) return;

    await onManualInput(manualText);
    setManualText("");
  };

  return (
    <div className="flex flex-col gap-4 mt-6 items-center justify-center w-full max-w-md">
      {!voiceEnabled && (
        <form
          onSubmit={handleManualSubmit}
          className="flex items-center w-full bg-gray-900 rounded-full px-4 py-2 shadow-lg border border-gray-700"
        >
          <input
            type="text"
            value={manualText}
            onChange={(e) => setManualText(e.target.value)}
            placeholder="Message your assistant..."
            className="flex-1 px-3 py-2 rounded-full outline-none bg-gray-800 text-white placeholder-gray-400"
          />
          <button
            type="submit"
            className="ml-2 p-2 text-blue-500 hover:text-blue-400 transition-transform transform hover:scale-110"
          >
            <Send size={22} />
          </button>
          <button
            type="button"
            onClick={toggleVoice}
            className="ml-2 p-2 rounded-full text-gray-400 hover:text-red-500 transition-all"
          >
            <Mic size={22} />
          </button>
        </form>
      )}

      {voiceEnabled && (
        <div className="flex flex-col items-center gap-4">
        
            <img
              src={userGif}
              alt="User Speaking"
              className="w-[200px] h-[150px] rounded-xl shadow-lg animate-pulse"
            />
          

          <button
            onClick={toggleVoice}
            className="bg-red-500 text-white rounded-full px-5 py-2 shadow-lg hover:bg-red-600 transition-colors"
          >
            Cancel Voice
          </button>
        </div>
      )}
    </div>
  );
}

export default VoiceControls;
