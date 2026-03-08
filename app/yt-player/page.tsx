import YoutubeSlider from "@/app/components/youtubePlayerAPI";

export default function Home() {
  return (
    <main style={{ textAlign: "center", marginTop: 40 }}>
      <h2>YouTube Camera Switcher (Player API)</h2>
      <YoutubeSlider />
    </main>
  );
}
