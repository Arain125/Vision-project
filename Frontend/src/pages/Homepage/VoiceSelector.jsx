import React from "react";

export default function VoiceSelector({
  voices,
  selectedVoice,
  show,
  onSelectVoice,
  onClose,
}) {
  if (!show) return null;

  return (
    <div className="absolute top-60 bg-white p-4 rounded-lg shadow-lg z-50 w-64">
      <h3 className="font-bold mb-2 text-center">Select a Voice</h3>
      {voices.map((v, i) => (
        <button
          key={i}
          className={`block w-full text-left p-2 rounded hover:bg-gray-200 ${
            selectedVoice?.name === v.name ? "bg-gray-300" : ""
          }`}
          onClick={() => {
            onSelectVoice(v);
            onClose();
            const feedback = new SpeechSynthesisUtterance(`Voice selected: ${v.name}`);
            feedback.voice = v;
            window.speechSynthesis.speak(feedback);
          }}
        >
          {v.name} ({v.lang})
        </button>
      ))}
    </div>
  );
}
