
import "./Vedio.css";
import { useVideoUrl } from "@/viewmodles/musicrouter";
export default function Vedio() {
  const videoUrl = useVideoUrl();
  return (
    <div className="video-view">
      <video controls>
        <source src={videoUrl} />
      </video>
    </div>
  );
}
