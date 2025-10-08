// export const handleCommand = async (data, speak, setConversation) => {
//   if (!data) {
//     speak("Sorry, I couldn't get a response.");
//     return;
//   }

//   const { type, userInput, response } = data;
//   let url;

//   console.log("User input:", userInput);
//   console.log("Command type:", type);

//   setConversation((prev) => [
//     ...prev,
//     { user: userInput, assistant: response || "" },
//   ]);

//   switch (type) {
//     case "get-date":
//       speak(`Current date is ${new Date().toISOString().slice(0, 10)}`);
//       break;
//     case "get-time":
//       speak(
//         `Current time is ${new Date().toLocaleTimeString([], {
//           hour: "2-digit",
//           minute: "2-digit",
//         })}`
//       );
//       break;
//     case "get-day":
//       speak(
//         `Today is ${new Date().toLocaleDateString("en-US", {
//           weekday: "long",
//         })}`
//       );
//       break;
//     case "get-month":
//       speak(
//         `Current month is ${new Date().toLocaleDateString("en-US", {
//           month: "long",
//         })}`
//       );
//       break;

//     // Open URL commands
//     case "google-search":
//       url = `https://www.google.com/search?q=${encodeURIComponent(userInput)}`;
//       break;
//     case "youtube-search":
//     case "youtube-play":
//       url = `https://www.youtube.com/results?search_query=${encodeURIComponent(
//         userInput
//       )}`;
//       break;
//     case "linkedin-search":
//       url = `https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(
//         userInput
//       )}`;
//       break;
//     case "upwork-search":
//       url = `https://www.upwork.com/search/profiles/?q=${encodeURIComponent(
//         userInput
//       )}`;
//       break;
//     case "instagram-search":
//       url = `https://www.instagram.com/${encodeURIComponent(userInput)}`;
//       break;
//     case "facebook-search":
//       url = `https://www.facebook.com/search/top?q=${encodeURIComponent(
//         userInput
//       )}`;
//       break;
//     case "twitter-search":
//       url = `https://twitter.com/search?q=${encodeURIComponent(userInput)}`;
//       break;
//     case "map-search":
//       url = `https://www.google.com/maps/search/${encodeURIComponent(
//         userInput
//       )}`;
//       break;
//     case "music-play":
//       url = `https://www.youtube.com/results?search_query=${encodeURIComponent(
//         userInput
//       )}`;
//       break;
//     case "wiki-search":
//       url = `https://en.wikipedia.org/wiki/${encodeURIComponent(userInput)}`;
//       break;
//     case "calculator-open":
//       url = "https://www.google.com/search?q=calculator";
//       break;

//     // Direct answers
//     case "news-show":
//       speak(
//         response || `Here is the latest news about "${userInput}". You can also check Google News.`
//       );
//       break;

//     case "weather-show":
//       try {
//         const cityMatch = userInput.match(/weather\s+(in\s+)?([a-zA-Z\s]+)/i);
//         const city = cityMatch ? cityMatch[2] : "Karachi";

//         const apiKey = "e012f1c6814abbf74dfd7472532b664d";

//         // 1️⃣ Get lat/lon
//         const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
//           city
//         )}&limit=1&appid=${apiKey}`;

//         const geoRes = await fetch(geoUrl);
//         const geoData = await geoRes.json();

//         if (!geoData || geoData.length === 0) {
//           speak(`Sorry, I couldn't find the location ${city}.`);
//           break;
//         }

//         const { lat, lon } = geoData[0];

//         // 2️⃣ Get weather
//         const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
//         const weatherRes = await fetch(weatherUrl);
//         const weatherData = await weatherRes.json();

//         if (weatherData?.main?.temp && weatherData?.weather?.[0]?.description) {
//           const temp = weatherData.main.temp;
//           const condition = weatherData.weather[0].description;
//           speak(
//             `The current temperature in ${city} is ${temp}°C with ${condition}.`
//           );
//         } else {
//           speak(
//             `Sorry, I couldn't fetch the weather for ${city}. You can also check here: https://www.weather.com/weather/today/l/${encodeURIComponent(
//               city
//             )}`
//           );
//         }
//       } catch (err) {
//         console.error("Weather API error:", err);
//         speak("Sorry, I couldn't get the weather. Please try again later.");
//       }
//       break;

//     case "general":
//     case "define-word":
//     case "translate-text":
//     case "math-solve":
//     case "stock-price":
//     case "crypto-price":
//     case "bitcoin-price":
//     case "note-create":
//       speak(response || `Here is the info: ${userInput}`);
//       break;

//     case "note-read":
//       speak("Reading your notes...");
//       break;
//     case "todo-add":
//       speak("Added to your todo: " + userInput);
//       break;
//     case "todo-list":
//       speak("Here is your todo list...");
//       break;
//     case "reminder-set":
//       speak("Reminder set: " + userInput);
//       break;
//     case "scroll-up":
//       window.scrollBy(0, -200);
//       break;
//     case "scroll-down":
//       window.scrollBy(0, 200);
//       break;
//     case "read-page":
//       speak(document.body.innerText.slice(0, 500));
//       break;
//     case "tell-joke":
//       speak(response || "Why don’t skeletons fight each other? Because they don’t have the guts!");
//       break;
//     case "tell-quote":
//       speak(response || "Believe you can and you're halfway there.");
//       break;

//     default:
//       console.log("Unrecognized command:", type);
//       speak(response || "I didn't understand that command.");
//   }

//   if (url) {
//     speak("I'm opening that for you");
//     const link = document.createElement("a");
//     link.href = url;
//     link.target = "_blank";
//     link.rel = "noopener noreferrer";
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   }
// };

export const handleCommand = async (data, speak, setConversation) => {
  if (!data) {
    speak("Sorry, I couldn't get a response.");
    return;
  }

  const { type, userInput, response } = data;
  let url;

  console.log("User input:", userInput);
  console.log("Command type:", type);

  // Add to conversation UI
  setConversation((prev) => [
    ...prev,
    { user: userInput, assistant: response || "" },
  ]);

  // 🧹 Function to clean unnecessary command words
  const cleanInput = (input, wordsToRemove = []) => {
    let text = input.toLowerCase();
    wordsToRemove.forEach((word) => {
      text = text.replace(new RegExp(`\\b${word}\\b`, "gi"), "");
    });
    return text.trim();
  };

  switch (type) {
    // 📅 Date / Time / Day / Month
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

    // 🌐 Search / Open Commands
    case "google-search": {
      const query = cleanInput(userInput, ["google", "search", "on"]);
      url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
      break;
    }

    case "youtube-search":
    case "youtube-play": {
      const query = cleanInput(userInput, ["youtube", "search", "play", "on"]);
      url = `https://www.youtube.com/results?search_query=${encodeURIComponent(
        query
      )}`;
      break;
    }

    case "linkedin-search": {
      const query = cleanInput(userInput, ["linkedin", "search"]);
      url = `https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(
        query
      )}`;
      break;
    }

    case "upwork-search": {
      const query = cleanInput(userInput, ["upwork", "search"]);
      url = `https://www.upwork.com/search/profiles/?q=${encodeURIComponent(
        query
      )}`;
      break;
    }

    case "instagram-search": {
      const query = cleanInput(userInput, ["instagram", "search", "open"]);
      url = `https://www.instagram.com/${encodeURIComponent(query)}`;
      break;
    }

    case "facebook-search": {
      const query = cleanInput(userInput, ["facebook", "search"]);
      url = `https://www.facebook.com/search/top?q=${encodeURIComponent(query)}`;
      break;
    }

    case "twitter-search": {
      const query = cleanInput(userInput, ["twitter", "search"]);
      url = `https://twitter.com/search?q=${encodeURIComponent(query)}`;
      break;
    }

    case "map-search": {
      const query = cleanInput(userInput, ["map", "maps", "search", "location"]);
      url = `https://www.google.com/maps/search/${encodeURIComponent(query)}`;
      break;
    }

    case "music-play": {
      const query = cleanInput(userInput, ["music", "play", "song", "on"]);
      url = `https://www.youtube.com/results?search_query=${encodeURIComponent(
        query
      )}`;
      break;
    }

    case "wiki-search": {
      const query = cleanInput(userInput, ["wikipedia", "wiki", "search"]);
      url = `https://en.wikipedia.org/wiki/${encodeURIComponent(query)}`;
      break;
    }

    case "calculator-open":
      url = "https://www.google.com/search?q=calculator";
      break;

    // 📰 News Command
    case "news-show":
      speak(
        response ||
          `Here is the latest news about "${userInput}". You can also check Google News.`
      );
      break;

    // ☁️ Weather Command
    case "weather-show":
      try {
        const cityMatch = userInput.match(/weather\s+(in\s+)?([a-zA-Z\s]+)/i);
        const city = cityMatch ? cityMatch[2].trim() : "Karachi";

        const apiKey = "e012f1c6814abbf74dfd7472532b664d";

        const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(
          city
        )}&limit=1&appid=${apiKey}`;

        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();

        if (!geoData || geoData.length === 0) {
          speak(`Sorry, I couldn't find the location ${city}.`);
          break;
        }

        const { lat, lon } = geoData[0];

        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
        const weatherRes = await fetch(weatherUrl);
        const weatherData = await weatherRes.json();

        if (weatherData?.main?.temp && weatherData?.weather?.[0]?.description) {
          const temp = weatherData.main.temp;
          const condition = weatherData.weather[0].description;
          speak(
            `The current temperature in ${city} is ${temp}°C with ${condition}.`
          );
        } else {
          speak(
            `Sorry, I couldn't fetch the weather for ${city}. You can also check here: https://www.weather.com/weather/today/l/${encodeURIComponent(
              city
            )}`
          );
        }
      } catch (err) {
        console.error("Weather API error:", err);
        speak("Sorry, I couldn't get the weather. Please try again later.");
      }
      break;

    // 🧾 Other General Commands
    case "general":
    case "define-word":
    case "translate-text":
    case "math-solve":
    case "stock-price":
    case "crypto-price":
    case "bitcoin-price":
    case "note-create":
      speak(response || `Here is the info: ${userInput}`);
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

    // 🖱️ Page Actions
    case "scroll-up":
      window.scrollBy(0, -200);
      break;

    case "scroll-down":
      window.scrollBy(0, 200);
      break;

    case "read-page":
      speak(document.body.innerText.slice(0, 500));
      break;

    // 🎭 Fun Commands
    case "tell-joke":
      speak(
        response ||
          "Why don’t skeletons fight each other? Because they don’t have the guts!"
      );
      break;

    case "tell-quote":
      speak(response || "Believe you can and you're halfway there.");
      break;

    // ❓ Unknown Command
    default:
      console.log("Unrecognized command:", type);
      speak(response || "I didn't understand that command.");
  }

  // 🌍 Open URL in new tab if needed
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
};
