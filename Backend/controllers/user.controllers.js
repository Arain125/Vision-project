import { response } from "express";
import User from "../models/user.model.js"
import uploadOnCloudinary from './../config/cloudinary.js';
import geminiResponse from './../gemini.js';
import moment from "moment";

export const getcurrentUser=async(req,res)=>{
    try {
        const userid=req.userid
        const user=await User.findById(userid).select("-password ")
        if(!user){
            return res.status(400).json({
                message:"User not found"
            })
        }
        return res.status(200).json(user)
    } catch (error) {
        return res.status(400).json({
            message:"Get current user error"})
    }
}

export const updateAssistant=async(req,res)=>{
    try {
        const {assistantName,imageUrl}=req.body
        let assistantImage;
        if(req.file){
            assistantImage=await uploadOnCloudinary(req.file.path)
        }else{
            assistantImage=imageUrl
        }
        const user=await User.findByIdAndUpdate(req.userid,{
            assistantName,
            assistantImage
        },{new:true}).select("-password")

        return res.status(200).json(user)


    } catch (error) {
 return res.status(400).json({
            message:"Update Assistant error"})
    }

}



export const askToAssistant = async (req, res) => {
  try {
    const { command } = req.body;
    console.log("command",command);
    
    const user = await User.findById(req.userid);
    const userName = user.name;
    const assistantName = user.assistantName;

    const result = await geminiResponse(command, assistantName, userName);
    console.log("result", result);
    console.log(JSON.stringify(result));

    const jsonMatch = result.match(/{[\s\S]*}/);
     

    // agar JSON match NAHI mila to error bhejo
    if (!jsonMatch) {
      return res.status(400).json({ response: "Sorry, I can't understand" });
    }

    const gemResult = JSON.parse(jsonMatch[0]);
    console.log("gemResult", gemResult);
    const type = gemResult.type;

  switch (type) {
  // ---- Direct time/date/day/month handled locally with moment ----
  case "get-date":
    return res.json({
      type,
      userInput: gemResult.userInput,
      response: `Current date is ${moment().format("YYYY-MM-DD")}`,
    });

  case "get-time":
    return res.json({
      type,
      userInput: gemResult.userInput,
      response: `Current time is ${moment().format("hh:mm A")}`,
    });

  case "get-day":
    return res.json({
      type,
      userInput: gemResult.userInput,
      response: `Today is ${moment().format("dddd")}`,
    });

  case "get-month":
    return res.json({
      type,
      userInput: gemResult.userInput,
      response: `Current month is ${moment().format("MMMM")}`,
    });

  // ---- Commands that should open a new tab (search / open links) ----
  // frontend: if action === "open_tab", open the provided url in new tab
  case "google-search":
  case "youtube-search":
  case "youtube-play":
  case "linkedin-search":
  case "upwork-search":
  case "instagram-search":
  case "facebook-search":
  case "twitter-search":
  case "open-site":
  case "map-search":
  case "music-play":
  case "wiki-search":
    // Expect gemResult.response to contain a URL (or the best link to open).
    return res.json({
      type,
      userInput: gemResult.userInput,
      action: "open_tab",
      url: gemResult.response, // frontend should open this URL in new tab
    });

  // ---- Commands that should return direct text answers (no new tab) ----
  case "news-show":
  case "weather-show":
  case "stock-price":
  case "crypto-price":
  case "bitcoin-price":
  case "calculator-open":
  case "define-word":
  case "translate-text":
  case "math-solve":
  case "general":
  case "read-page":
  case "scroll-up":
  case "scroll-down":
  case "note-create":
  case "note-read":
  case "todo-add":
  case "todo-list":
  case "reminder-set":
  case "tell-joke":
  case "tell-quote":
    return res.json({
      type,
      userInput: gemResult.userInput,
      response: gemResult.response,
    });

  // ---- Fallback / unknown command ----
  default:
    return res
      .status(400)
      .json({ response: "I didn't understand that command." });
}


  } catch (error) {
    console.error("Assistant error:", error);
    return res.status(400).json({ response: "Ask assistant error" });
  }
};
