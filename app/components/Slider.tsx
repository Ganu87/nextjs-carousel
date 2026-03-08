"use client";
import { useState } from "react";

const videoUrls = [
  "https://www.youtube.com/watch?v=jSD--zkE_Sg",
  "https://www.youtube.com/watch?v=_xgpfk0kGj8",
  "https://www.youtube.com/watch?v=jSD--zkE_Sg",
  "https://www.youtube.com/watch?v=jSD--zkE_Sg",
];


// Extract YouTube ID
const getId = (url: string) => {
  const regExp = /v=([^&]+)/;
  const match = url.match(regExp);
  return match ? match[1] : "";
};

export default function YoutubeSlider() {

  // default camera 1
  const firstId = getId(videoUrls[0]);

  const [index, setIndex] = useState(0);
  const [videoSrc, setVideoSrc] = useState(
    `https://www.youtube.com/embed/${firstId}?mute=1&autoplay=1`
  );

  // change camera
  const changeCamera = (i: number) => {
    const id = getId(videoUrls[i]);
    setIndex(i);
    setVideoSrc(`https://www.youtube.com/embed/${id}?mute=1&autoplay=1`);
  };

  const next = () => changeCamera((index + 1) % videoUrls.length);
  const prev = () => changeCamera((index - 1 + videoUrls.length) % videoUrls.length);

  return (
    <div className="sliderWrapper">

      {/* VIDEO PLAYER */}
      <div className="slider">
        {/* <button onClick={prev}>◀</button> */}

        {/* render only if src exists */}
        {videoSrc && (
          <iframe
            key={videoSrc}
            className="singleFrame"
            src={videoSrc}
            allow="autoplay"
            allowFullScreen
          />
        )}

        {/* <button onClick={next}>▶</button> */}
      </div>

      {/* DOT INDICATORS */}
      <div className="dots">
        {videoUrls.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === index ? "activeDot" : ""}`}
            onClick={() => changeCamera(i)}
          />
        ))}
      </div>

      {/* CAMERA BUTTONS */}
      <div className="cameraButtons">
        {videoUrls.map((_, i) => (
          <button
            key={i}
            className={`camBtn ${i === index ? "activeCam" : ""}`}
            onClick={() => changeCamera(i)}
          >
            Camera {i + 1}
          </button>
        ))}
      </div>

    </div>
  );
}
