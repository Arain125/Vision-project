// import React, { useContext, useState, useRef } from "react";
// import { UserDataContext } from "../../context/UserContext";
// import { useNavigate } from "react-router-dom";
// import WarpTunnel from "./WarpTunnel";
// import Sidebar from "./Sidebar";
// import VideoAssistant from "./VideoAssistant";
// import VoiceControls from "./VoiceControls";
// import { useVoiceRecognition } from "./useVoiceRecognition";
// import { handleCommand } from "./commands";

// // Import assistant videos
// import faniVideo from "../../assets/fani.mp4";
// import jakeVideo from "../../assets/jake.mp4";
// import kiellyVideo from "../../assets/kielly.mp4";
// import leeVideo from "../../assets/lee.mp4";
// import neonVideo from "../../assets/neon.mp4";
// import sameVideo from "../../assets/same.mp4";

// // Import assistant images
// import img1 from "../../assets/authBg.png";
// import img2 from "../../assets/image2.jpg";
// import img3 from "../../assets/image4.png";
// import img4 from "../../assets/image5.png";
// import img5 from "../../assets/image6.jpeg";
// import img6 from "../../assets/image7.jpeg";

// function Home() {
//   const { userData, serverUrl, setUserData, getGeminiResponse } =
//     useContext(UserDataContext);
//   const navigate = useNavigate();

//   const [voiceReady, setVoiceReady] = useState(false);
//   const [selectedVoice, setSelectedVoice] = useState(null);
//   const [showVoicePopup, setShowVoicePopup] = useState(false);
//   const [conversation, setConversation] = useState([]);

//   const videoRef = useRef(null);

//   const videoMap = {
//     [img3]: faniVideo,
//     [img5]: jakeVideo,
//     [img1]: kiellyVideo,
//     [img2]: leeVideo,
//     [img6]: neonVideo,
//     [img4]: sameVideo,
//   };

//   const handleLogout = async () => {
//     try {
//       await fetch(`${serverUrl}/api/auth/logout`, { credentials: "include" });
//       setUserData(null);
//       navigate("/signin");
//     } catch (err) {
//       console.error(err);
//       setUserData(null);
//       navigate("/signin");
//     }
//   };

//   useVoiceRecognition({
//     voiceReady,
//     setConversation,
//     getGeminiResponse,
//     userData,
//     videoRef,
//     selectedVoice,
//   });

//   return (
//     <div className="w-full h-screen bg-gradient-to-t from-black to-[#02023d] flex relative">
//       <WarpTunnel />
//       <Sidebar conversation={conversation} userData={userData} />

//       <div className="flex-1 flex flex-col items-center justify-center gap-4 relative z-10">
//         <button
//           className="absolute top-5 right-5 bg-white text-black font-semibold px-4 py-2 rounded-full shadow"
//           onClick={handleLogout}
//         >
//           Log Out
//         </button>

//         <button
//           className="absolute top-20 right-5 bg-white text-black font-semibold px-4 py-2 rounded-full shadow"
//           onClick={() => navigate("/customize")}
//         >
//           Customize your Assistant
//         </button>

//         <VideoAssistant
//           videoMap={videoMap}
//           assistantImage={userData?.assistantImage}

//           videoRef={videoRef}
//         />
//  <h1 className="text-white text-xl font-semibold mt-2">
//           I'm {userData?.assistantName}
//         </h1>
//   <VoiceControls
//   setVoiceReady={setVoiceReady}
//   onManualInput={async (text) => {
//     console.log("Manual Input:", text);

//     try {
//       let data = await getGeminiResponse(text); // Gemini API call
//       if (!data) throw new Error("Empty response from Gemini API");

//       if (typeof data === "string") data = JSON.parse(data);

//       console.log("Gemini API Response (manual):", data);

//       const speak = (msg) => {
//         if (!msg) return;
//         const utter = new SpeechSynthesisUtterance(msg);
//         utter.rate = 1;
//         utter.pitch = 1;
//         window.speechSynthesis.speak(utter);
//       };

//       handleCommand(data, speak, setConversation);

//     } catch (err) {
//       console.error("Error processing manual input:", err);
//       const utter = new SpeechSynthesisUtterance("Sorry, I couldn't process that.");
//       window.speechSynthesis.speak(utter);
//     }
//   }}
// />



//       </div>
//     </div>
//   );
// }

// export default Home;

import React, { useContext, useState, useRef } from "react";
import { UserDataContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import WarpTunnel from "./WarpTunnel";
import Sidebar from "./Sidebar";
import VideoAssistant from "./VideoAssistant";
import VoiceControls from "./VoiceControls";
import { useVoiceRecognition } from "./useVoiceRecognition";
import { handleCommand } from "./commands";
import { LogOut, Settings } from "lucide-react"; 

// Import assistant videos
import faniVideo from "../../assets/fani.mp4";
import jakeVideo from "../../assets/jake.mp4";
import kiellyVideo from "../../assets/kielly.mp4";
import leeVideo from "../../assets/lee.mp4";
import neonVideo from "../../assets/neon.mp4";
import sameVideo from "../../assets/same.mp4";

// Import assistant images
import img1 from "../../assets/authBg.png";
import img2 from "../../assets/image2.jpg";
import img3 from "../../assets/image4.png";
import img4 from "../../assets/image5.png";
import img5 from "../../assets/image6.jpeg";
import img6 from "../../assets/image7.jpeg";

function Home() {
  const { userData, serverUrl, setUserData, getGeminiResponse } =
  useContext(UserDataContext);
  const navigate = useNavigate();
  
  const [voiceReady, setVoiceReady] = useState(false);
  const [conversation, setConversation] = useState([]);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const videoRef = useRef(null);
  const dropdownRef = useRef();

  const videoMap = {
    [img3]: faniVideo,
    [img5]: jakeVideo,
    [img1]: kiellyVideo,
    [img2]: leeVideo,
    [img6]: neonVideo,
    [img4]: sameVideo,
  };

  const handleLogout = async () => {
    try {
      await fetch(`${serverUrl}/api/auth/logout`, { credentials: "include" });
      setUserData(null);
      navigate("/signin");
    } catch (err) {
      console.error(err);
      setUserData(null);
      navigate("/signin");
    }
  };

  useVoiceRecognition({
    voiceReady,
    setConversation,
    getGeminiResponse,
    userData,
    videoRef,
  });


  React.useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setSettingsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  return (
    <div className="w-full h-screen bg-gradient-to-t from-black to-[#02023d] flex relative overflow-hidden">
      {/* Warp tunnel background */}
      <WarpTunnel />

      {/* Sidebar */}
      <Sidebar conversation={conversation} userData={userData} />

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6 relative z-10 px-4">
        {/* Logout & Customize Buttons */}
     <div className="absolute top-5 right-5 flex items-center space-x-4 z-50" ref={dropdownRef}>
        {/* Logout Icon */}
        <button
          onClick={handleLogout}
          aria-label="Log Out"
          className="p-2 rounded-full hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          title="Log Out"
        >
          <LogOut size={24} className="text-white" />
        </button>

        {/* Settings Icon */}
        <div className="relative">
          <button
            onClick={() => setSettingsOpen(!settingsOpen)}
            aria-label="Settings"
            className="p-2 rounded-full hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
            title="Settings"
          >
            <Settings size={24} className="text-white" />
          </button>

          {/* Dropdown */}
          {settingsOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded-md shadow-lg text-white">
              <button
                onClick={() => {
                  navigate("/customize-voice");
                  setSettingsOpen(false);
                }}
                className="block w-full text-left px-4 py-2 hover:bg-gray-700 transition-colors"
              >
                Customize Voice
              </button>
              <button
                onClick={() => {
                  navigate("/customize");
                  setSettingsOpen(false);
                }}
                className="block w-full text-left px-4 py-2 hover:bg-gray-700 transition-colors"
              >
                Customize Assistant
              </button>
            </div>
          )}
        </div>
      </div>

        {/* Video Assistant */}
        {/* <div className="flex flex-col items-center gap-2">
          <VideoAssistant
            videoMap={videoMap}
            assistantImage={userData?.assistantImage}
            videoRef={videoRef}
          />
          <h1 className="text-white text-2xl font-bold mt-2 text-center">
            I'm {userData?.assistantName}
          </h1>
        </div> */}
        {/* <div className="w-[350px] h-[400px] flex justify-center items-center overflow-hidden rounded-3xl relative">
          <video
            ref={videoRef}
            src={videoMap[userData?.assistantImage]}
            className="h-full object-cover rounded-3xl"
            muted
          // no autoplay here, it will play on speech start
          />

        </div> */}
        <VideoAssistant
          videoMap={videoMap}
          assistantImage={userData?.assistantImage}
          videoRef={videoRef}
          assistantName={userData?.assistantName}
        />

        {/* Voice Controls */}
        <VoiceControls
          setVoiceReady={setVoiceReady}
          videoRef={videoRef}
          onManualInput={async (text) => {
            console.log("Manual Input:", text);
            try {
              let data = await getGeminiResponse(text);
              if (!data) throw new Error("Empty response from Gemini API");
              if (typeof data === "string") data = JSON.parse(data);

              console.log("Gemini API Response (manual):", data);

              const speak = (msg) => {
                if (!msg) return;
                const utter = new SpeechSynthesisUtterance(msg);
                utter.rate = 1;
                utter.pitch = 1;

                utter.onstart = () => {
                  if (videoRef.current) {
                    videoRef.current.muted = false;
                    videoRef.current.currentTime = 0;
                    videoRef.current.play().catch(console.error);
                  }
                };

                utter.onend = () => {
                  if (videoRef.current) {
                    videoRef.current.pause();
                    videoRef.current.currentTime = 0; // Reset to start when paused
                    videoRef.current.muted = true;
                  }
                };

                window.speechSynthesis.speak(utter);
              };


              handleCommand(data, speak, setConversation);
            } catch (err) {
              console.error("Error processing manual input:", err);
              const utter = new SpeechSynthesisUtterance(
                "Sorry, I couldn't process that."
              );
              window.speechSynthesis.speak(utter);
            }
          }}
        />

      </div>
    </div>
  );
}

export default Home;
