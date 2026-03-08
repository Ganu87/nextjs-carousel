"use client";
import { useEffect, useRef, useState } from "react";
import { loadYouTubeAPI } from "@/app/lib/youtube-api";

const videos = [
    { id: 0, url: "https://www.youtube.com/watch?v=jSD--zkE_Sg", title: "Camera 1" },
    { id: 1, url: "https://www.youtube.com/watch?v=_xgpfk0kGj8", title: "Camera 2" },
    { id: 2, url: "https://www.youtube.com/watch?v=jSD--zkE_Sg", title: "Camera 3" },
    { id: 3, url: "https://www.youtube.com/watch?v=jSD--zkE_Sg", title: "Camera 4" },
];

// extract video id
const getId = (url: string) => {
    const regExp = /v=([^&]+)/;
    const match = url.match(regExp);
    return match ? match[1] : "";
};

declare global {
    interface Window {
        YT: any;
        onYouTubeIframeAPIReady: any;
    }
}

export default function HotstarPlayer() {
  const playerRef = useRef<any>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let mounted = true;

    loadYouTubeAPI().then((YT) => {
      if (!mounted) return;

      playerRef.current = new YT.Player("main-player", {
        videoId: getId(videos[0].url),
        playerVars: {
          autoplay: 1,
          mute: 1,
          rel: 0,
        },
      });
    });

    return () => {
      mounted = false;
    };
  }, []);

  const playVideo = (index: number) => {
    setActive(index);
    if (playerRef.current?.loadVideoById) {
      playerRef.current.loadVideoById(videos[index].id);
    }
  };

  return (
    <div className="ott">

      <div className="mainVideo">
        <div id="main-player"></div>
      </div>

      <div className="videoRow">
        {videos.map((v, i) => (
          <div
            key={v.id}
            className={`card ${i === active ? "activeCard" : ""}`}
            onClick={() => playVideo(i)}
          >
            <img
              src={`https://img.youtube.com/vi/${getId(v.url)}/hqdefault.jpg`}
              alt={v.title}
            />
            <p>{v.title}</p>
          </div>
        ))}
      </div>

    </div>
  );
}
