import React from "react";

function VideoAssistant({ videoMap, assistantImage, videoRef, assistantName }) {
  return (
    <div className="w-[350px] h-[500px] relative overflow-hidden rounded-3xl flex justify-center items-center bg-black">
      <video
        ref={videoRef}
        src={videoMap[assistantImage]}
        className="h-full w-full object-cover rounded-3xl"
        muted
      />
      {/* Name overlay at bottom */}
      <div className="absolute bottom-0 w-full bg-black bg-opacity-60 py-2 rounded-b-3xl">
        <h1 className="text-white text-center text-2xl font-bold">
          I'm {assistantName}
        </h1>
      </div>
    </div>
  );
}

export default VideoAssistant;
