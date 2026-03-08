"use client";
import { useEffect, useRef, useState } from "react";
import styles from "@/app/yt-player/Player.module.css";

const videoUrls = [
  "https://www.youtube.com/watch?v=jSD--zkE_Sg",
  "https://www.youtube.com/watch?v=_xgpfk0kGj8",
  "https://www.youtube.com/watch?v=jSD--zkE_Sg",
  "https://www.youtube.com/watch?v=jSD--zkE_Sg",
];

// extract video id
const getId = (url: string) => {
  const regExp = /v=([^&]+)/;
  const match = url.match(regExp);
  return match ? match[1] : "";
};

export default function YoutubeSlider() {
  const playerRef = useRef<any>(null);
  const [index, setIndex] = useState(0);

  // load youtube script
  useEffect(() => {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(tag);

    (window as any).onYouTubeIframeAPIReady = () => {
      playerRef.current = new (window as any).YT.Player("yt-player", {
        height: "405",
        width: "720",
        videoId: getId(videoUrls[0]),
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 1,
          rel: 0,
        },
      });
    };
  }, []);

  // change camera
  const changeCamera = (i: number) => {
    const id = getId(videoUrls[i]);
    setIndex(i);

    if (playerRef.current) {
      playerRef.current.loadVideoById(id);
    }
  };

  const next = () => changeCamera((index + 1) % videoUrls.length);
  const prev = () => changeCamera((index - 1 + videoUrls.length) % videoUrls.length);

  return (
    <div className="sliderWrapper">

      {/* PLAYER */}
      <div className="slider">
        <button onClick={prev}>◀</button>

        <div id="yt-player"></div>

        <button onClick={next}>▶</button>
      </div>

      {/* DOTS */}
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
