import React, {
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";
import { UserDataContext } from "./context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import WarpTunnel from "./pages/Homepage/WarpTunnel";

// Import assistant videos
import faniVideo from "./assets/fani.mp4";
import jakeVideo from "./assets/jake.mp4";
import kiellyVideo from "./assets/kielly.mp4";
import leeVideo from "./assets/lee.mp4";
import neonVideo from "./assets/neon.mp4";
import sameVideo from "./assets/same.mp4";

// Import assistant images
import img1 from "./assets/authBg.png";
import img2 from "./assets/image2.jpg";
import img3 from "./assets/image4.png";
import img4 from "./assets/image5.png";
import img5 from "./assets/image6.jpeg";
import img6 from "./assets/image7.jpeg";

function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } =
    useContext(UserDataContext);
  const navigate = useNavigate();

  const [voiceReady, setVoiceReady] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [showVoicePopup, setShowVoicePopup] = useState(false);
  const [listening, setListening] = useState(false);
  const [conversation, setConversation] = useState([]);

  const videoRef = useRef(null);

  // Map assistant image to video
  const videoMap = {
    [img3]: faniVideo,
    [img5]: jakeVideo,
    [img1]: kiellyVideo,
    [img2]: leeVideo,
    [img6]: neonVideo,
    [img4]: sameVideo,
  };

  // Logout
  const handleLogout = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, {
        withCredentials: true,
      });
      setUserData(null);
      navigate("/signin");
    } catch (error) {
      setUserData(null);
      console.error("Logout error:", error);
    }
  };

  // Speak helper
  const speak = useCallback(
    (text) => {
      if (!text) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1;
      utterance.pitch = 1;

      const voices = window.speechSynthesis.getVoices();
      utterance.voice =
        selectedVoice || voices.find((v) => v.lang === "en-US") || voices[0];

      // Play video when speaking
      utterance.onstart = () => {
        if (videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play();
        }
      };

      // Pause video when speech ends
      utterance.onend = () => {
        if (videoRef.current) {
          videoRef.current.pause();
        }
      };

      window.speechSynthesis.speak(utterance);
    },
    [selectedVoice]
  );

  // Handle AI command responses
  const handleCommand = useCallback(
    (data) => {
      const { type, userInput, response } = data;
      let url = null;

      const extractDomain = (text) => {
        if (!text) return null;
        const t = text
          .toLowerCase()
          .replace(/\b(open|go to|visit|website|site|please|the)\b/g, " ")
          .trim();
        const urlMatch = t.match(
          /(https?:\/\/[^\s]+)|(www\.[^\s]+)|([a-z0-9\-]+\.[a-z]{2,})/i
        );
        if (urlMatch) {
          const found = urlMatch[0];
          return found.startsWith("http")
            ? found
            : found.startsWith("www.")
            ? `https://${found}`
            : `https://${found}`;
        }
        const words = t.split(/\s+/).filter(Boolean);
        if (!words.length) return null;
        const candidate = words[words.length - 1].replace(/[^\w\-]/g, "");
        return candidate ? `https://${candidate}.com` : null;
      };

      setConversation((prev) => [
        ...prev,
        { user: userInput, assistant: response || "" },
      ]);

      switch (type) {
        case "get-date":
          speak(`Current date is ${new Date().toISOString().slice(0, 10)}`);
          break;
        case "get-time":
          speak(
            `Current time is ${new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}`
          );
          break;
        case "get-day":
          speak(
            `Today is ${new Date().toLocaleDateString("en-US", {
              weekday: "long",
            })}`
          );
          break;
        case "get-month":
          speak(
            `Current month is ${new Date().toLocaleDateString("en-US", {
              month: "long",
            })}`
          );
          break;
        case "calculator-open":
          url = "https://www.google.com/search?q=calculator";
          break;
        case "google-search":
          url = `https://www.google.com/search?q=${encodeURIComponent(
            userInput
          )}`;
          break;
        case "youtube-search":
        case "youtube-play":
          url = `https://www.youtube.com/results?search_query=${encodeURIComponent(
            userInput
          )}`;
          break;
        case "instagram-open":
          url = "https://www.instagram.com";
          break;
        case "facebook-open":
          url = "https://www.facebook.com";
          break;
        case "twitter-open":
          url = "https://www.twitter.com";
          break;
        case "gmail-open":
          url = "https://mail.google.com";
          break;
        case "whatsapp-open":
          url = "https://web.whatsapp.com";
          break;
        case "weather-show":
          url = "https://www.weather.com";
          break;
        case "news-show":
          url = "https://news.google.com";
          break;
        case "translate-text":
          url = `https://translate.google.com/?text=${encodeURIComponent(
            userInput
          )}`;
          break;
        case "note-create":
          speak("Note created: " + userInput);
          break;
        case "note-read":
          speak("Reading your notes...");
          break;
        case "todo-add":
          speak("Added to your todo: " + userInput);
          break;
        case "todo-list":
          speak("Here is your todo list...");
          break;
        case "reminder-set":
          speak("Reminder set: " + userInput);
          break;
        case "scroll-up":
          window.scrollBy(0, -200);
          break;
        case "scroll-down":
          window.scrollBy(0, 200);
          break;
        case "read-page":
          speak(document.body.innerText.slice(0, 500));
          break;
        case "open-site":
          url =
            extractDomain(userInput) ||
            `https://www.google.com/search?q=${encodeURIComponent(userInput)}`;
          break;
        case "music-play":
          url = `https://www.youtube.com/results?search_query=${encodeURIComponent(
            userInput
          )}`;
          break;
        case "map-search":
          url = `https://www.google.com/maps/search/${encodeURIComponent(
            userInput
          )}`;
          break;
        case "tell-joke":
          speak(
            "Why don’t skeletons fight each other? Because they don’t have the guts!"
          );
          break;
        case "tell-quote":
          speak("Believe you can and you're halfway there.");
          break;
        default:
          speak(response);
      }

      if (url) {
        speak("I'm opening that for you");
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    },
    [speak]
  );

  // Enable Voice
  const enableVoice = () => {
    speak("Voice activated");
    setVoiceReady(true);
    setListening(true);
  };

  // Voice Recognition (fixed)
 useEffect(() => {
  if (!voiceReady) return;

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition)
    return alert("Your browser does not support speech recognition.");

  const recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "en-US";

let fullTranscript = "";
let silenceTimer = null;

recognition.onresult = async (e) => {
  for (let i = e.resultIndex; i < e.results.length; i++) {
    if (e.results[i].isFinal) {
      fullTranscript += e.results[i][0].transcript + " ";
    }
  }

  // reset timer on every new final chunk
  if (silenceTimer) clearTimeout(silenceTimer);

  silenceTimer = setTimeout(async () => {
    const finalCommand = fullTranscript.trim();
    if (!finalCommand) return;

    console.log("Processing command:", finalCommand);

    if (
      userData?.assistantName &&
      finalCommand.toLowerCase().includes(userData.assistantName.toLowerCase())
    ) {
      const data = await getGeminiResponse(finalCommand);
      const responseData = typeof data === "string" ? JSON.parse(data) : data;
      handleCommand(responseData);
    }

    fullTranscript = ""; // reset after processing
  }, 1500); // 1.5 sec pause
};



  recognition.onend = () => {
    if (voiceReady) recognition.start(); // auto-restart
  };

  recognition.start();
  setListening(true);

  return () => recognition.stop();
}, [voiceReady, userData, getGeminiResponse, handleCommand]);


  // Available voices
  const voices = window.speechSynthesis.getVoices().slice(0, 7);

  return (
    <div className="w-full h-screen bg-gradient-to-t from-black to-[#02023d] flex relative">
      <WarpTunnel />

      {/* Sidebar */}
      <div className="w-[280px] bg-gray-900 p-4 text-white flex flex-col overflow-y-auto relative z-10">
        <div className="sticky top-0 bg-gray-900 pb-3 mb-3 border-b border-gray-700 z-10">
          <h2 className="font-bold text-xl">Conversation History</h2>
        </div>

        {conversation.length === 0 && (
          <p className="text-gray-400 text-sm mt-4">No conversations yet...</p>
        )}

        <div className="flex flex-col gap-3">
          {conversation.map((c, i) => (
            <div
              key={i}
              className="flex flex-col p-3 rounded-lg shadow-sm bg-gray-800 hover:bg-gray-700 transition-colors"
            >
              <p className="text-sm text-blue-300 font-medium">You:</p>
              <p className="text-white text-sm mb-2">{c.user}</p>

              <p className="text-sm text-green-300 font-medium">
                {userData?.assistantName}:
              </p>
              <p className="text-white text-sm">{c.assistant}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-4 relative z-10">
        <button
          className="absolute top-5 right-5 bg-white text-black font-semibold px-4 py-2 rounded-full shadow"
          onClick={handleLogout}
        >
          Log Out
        </button>

        <button
          className="absolute top-20 right-5 bg-white text-black font-semibold px-4 py-2 rounded-full shadow"
          onClick={() => navigate("/customize")}
        >
          Customize your Assistant
        </button>

        <div className="w-[350px] h-[400px] flex justify-center items-center overflow-hidden rounded-3xl relative">
          <video
            ref={videoRef}
            src={videoMap[userData?.assistantImage]}
            className="h-full object-cover rounded-3xl"
            muted
          />
        </div>

        <h1 className="text-white text-xl font-semibold mt-2">
          I'm {userData?.assistantName}
        </h1>

        {!voiceReady && (
          <div className="flex gap-4 mt-4">
            <button
              className="bg-white text-black font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-200"
              onClick={enableVoice}
            >
              Enable Voice
            </button>

            <button
              className="bg-white text-black font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-200"
              onClick={() => setShowVoicePopup(true)}
            >
              Select Voice
            </button>
          </div>
        )}

        {showVoicePopup && (
          <div className="absolute top-60 bg-white p-4 rounded-lg shadow-lg z-50">
            <h3 className="font-bold mb-2 text-center">Select a Voice</h3>
            {voices.map((v, i) => (
              <button
                key={i}
                className={`block w-full text-left p-2 rounded hover:bg-gray-200 ${
                  selectedVoice?.name === v.name ? "bg-gray-300" : ""
                }`}
                onClick={() => {
                  setSelectedVoice(v);
                  setShowVoicePopup(false);
                  const feedback = new SpeechSynthesisUtterance(
                    `Voice selected: ${v.name}`
                  );
                  feedback.voice = v;
                  window.speechSynthesis.speak(feedback);
                }}
              >
                {v.name} ({v.lang})
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
