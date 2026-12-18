import cialloUrl from "@/assets/music/Ciallo～(∠・ω- )⌒☆.mp3";

let cialloAudio: HTMLAudioElement | undefined;

// 小白璃修改：两个入口共用一段音效，连点时从头播，不叠音。
export function playCiallo() {
  const audio = cialloAudio ??= new Audio(cialloUrl);
  audio.currentTime = 0;
  void audio.play().catch((error: unknown) => {
    if (error instanceof DOMException && error.name === "AbortError") return;
    console.warn("Ciallo 音效播放失败:", error);
  });
}
