let youtubeApiPromise: Promise<any> | null = null;

export function loadYouTubeAPI(): Promise<any> {
  if (youtubeApiPromise) return youtubeApiPromise;

  youtubeApiPromise = new Promise((resolve) => {
    if (window.YT && window.YT.Player) {
      resolve(window.YT);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(script);

    (window as any).onYouTubeIframeAPIReady = () => {
      resolve(window.YT);
    };
  });

  return youtubeApiPromise;
}
