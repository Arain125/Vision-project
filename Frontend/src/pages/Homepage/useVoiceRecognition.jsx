// import { useEffect, useCallback, useRef } from "react";
// import { handleCommand } from "./commands";

// export function useVoiceRecognition({
//   voiceReady,
//   setConversation,
//   getGeminiResponse,
//   userData,
//   videoRef,
//   selectedVoice,
// }) {
//   const recognitionRef = useRef(null);
//   const fullTranscriptRef = useRef("");

//   const speak = useCallback(
//     (text) => {
//       if (!text) return;
//       const utter = new SpeechSynthesisUtterance(text);
//       utter.rate = 1;
//       utter.pitch = 1;
//       const voices = window.speechSynthesis.getVoices();
//       utter.voice =
//         selectedVoice || voices.find((v) => v.lang === "en-US") || voices[0];
//       utter.onstart = () => videoRef.current?.play();
//       utter.onend = () => videoRef.current?.pause();
//       window.speechSynthesis.speak(utter);
//     },
//     [selectedVoice, videoRef]
//   );

//   useEffect(() => {
//     if (!voiceReady) return;

//     const SpeechRecognition =
//       window.SpeechRecognition || window.webkitSpeechRecognition;
//     if (!SpeechRecognition)
//       return alert("Browser does not support speech recognition.");

//     const recognition = new SpeechRecognition();
//     recognition.continuous = true;
//     recognition.interimResults = true;
//     recognition.lang = "en-US";
//     recognitionRef.current = recognition;

//     let silenceTimer = null;

//     recognition.onresult = async (e) => {
//       for (let i = e.resultIndex; i < e.results.length; i++) {
//         if (e.results[i].isFinal) {
//           fullTranscriptRef.current += e.results[i][0].transcript + " ";
//         }
//       }

//       if (silenceTimer) clearTimeout(silenceTimer);
//       silenceTimer = setTimeout(async () => {
//         const finalCommand = fullTranscriptRef.current.trim();
//         if (!finalCommand) return;

//         console.log("Voice Input Detected:", finalCommand);

//         const assistantName = userData?.assistantName?.toLowerCase();
//         if (!assistantName || finalCommand.toLowerCase().includes(assistantName)) {
//           try {
//             let data = await getGeminiResponse(finalCommand);
//             if (!data) throw new Error("Empty response from Gemini API");

//             if (typeof data === "string") data = JSON.parse(data);

//             console.log("Gemini API Response:", data);

//             handleCommand(data, speak, setConversation);
//           } catch (err) {
//             console.error("Error fetching Gemini response:", err);
//             speak("Sorry, I couldn't process that command.");
//           }
//         }

//         fullTranscriptRef.current = "";
//       }, 1200);
//     };

//     recognition.onerror = (event) => {
//       if (event.error === "no-speech") {
//         console.log("No speech detected, continuing...");
//       } else {
//         console.error("Speech recognition error:", event);
//       }
//     };

//     recognition.onend = () => {
//       if (voiceReady) recognition.start();
//     };

//     recognition.start();

//     return () => {
//       recognition.stop();
//       recognitionRef.current = null;
//     };
//   }, [voiceReady, userData, getGeminiResponse, speak, setConversation]);
// }



import { useEffect, useCallback, useRef } from "react";
import { handleCommand } from "./commands";

export function useVoiceRecognition({
  voiceReady,
  setConversation,
  getGeminiResponse,
  userData,
  videoRef,
  selectedVoice,
}) {
  const recognitionRef = useRef(null);
  const fullTranscriptRef = useRef("");
  const isProcessingRef = useRef(false);
  const silenceTimerRef = useRef(null);

  const speak = useCallback(
    (text) => {
      if (!text) return;
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 1;
      utter.pitch = 1;

      const voices = window.speechSynthesis.getVoices();
      utter.voice =
        selectedVoice ||
        voices.find((v) => v.lang === "en-US") ||
        voices[0];

      utter.onstart = () => videoRef.current?.play();
      utter.onend = () => videoRef.current?.pause();
      window.speechSynthesis.speak(utter);
    },
    [selectedVoice, videoRef]
  );

  useEffect(() => {
    if (!voiceReady) return;

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition)
      return alert("Browser does not support speech recognition.");

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";
    recognition.maxAlternatives = 1;
    recognitionRef.current = recognition;

    const processCommand = async (text) => {
      if (isProcessingRef.current) return;
      isProcessingRef.current = true;

      const finalCommand = text.trim();
      if (!finalCommand) {
        isProcessingRef.current = false;
        return;
      }

      console.log("🎙️ Voice Detected:", finalCommand);

      const assistantName = userData?.assistantName?.toLowerCase();
      const isForAssistant =
        !assistantName ||
        finalCommand.toLowerCase().includes(assistantName);

      if (isForAssistant) {
        try {
          let data = await getGeminiResponse(finalCommand);
          if (!data) throw new Error("Empty response from Gemini API");
          if (typeof data === "string") data = JSON.parse(data);
          console.log("🤖 Gemini Response:", data);
          handleCommand(data, speak, setConversation);
        } catch (err) {
          console.error("Gemini Error:", err);
          speak("Sorry, I couldn’t process that command.");
        }
      }

      fullTranscriptRef.current = "";
      isProcessingRef.current = false;
    };

    recognition.onresult = (event) => {
      let interimTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript.trim();
        if (event.results[i].isFinal) {
          fullTranscriptRef.current += transcript + " ";
        } else {
          interimTranscript += transcript;
        }
      }

      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      // Shorter delay = faster response
      silenceTimerRef.current = setTimeout(() => {
        processCommand(fullTranscriptRef.current);
      }, 700);
    };

    recognition.onerror = (event) => {
      console.warn("Speech recognition error:", event.error);
      if (["no-speech", "network"].includes(event.error)) {
        // Gracefully restart on recoverable errors
        recognition.stop();
        setTimeout(() => recognition.start(), 500);
      }
    };

    recognition.onend = () => {
      // Auto-restart to maintain continuous listening
      if (voiceReady) setTimeout(() => recognition.start(), 300);
    };

    recognition.start();

    return () => {
      recognition.stop();
      recognitionRef.current = null;
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    };
  }, [voiceReady, userData, getGeminiResponse, speak, setConversation]);
}
