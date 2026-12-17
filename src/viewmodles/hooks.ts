import { useEffect, useState } from "react";
import { MusicRouter } from "./musicrouter";
import type { FavoriteItem } from "@/models/api/favorits";

export function useAudioUrl(): string {
  const [audioUrl, setAudioUrl] = useState<string>(
    () => MusicRouter.getMap("audioUrl") ?? "https://a.animethemes.moe/UchiageHanabi-ED1.ogg",
  );

  useEffect(() => {
    const syncAudioUrl = () => {
      setAudioUrl(MusicRouter.getMap("audioUrl") ?? "https://a.animethemes.moe/UchiageHanabi-ED1.ogg");
    };
    const unsubscribe = MusicRouter.subscribe("audioUrl", syncAudioUrl);
    syncAudioUrl(); 
    return unsubscribe;
  }, []);

  return audioUrl;
}
export function useVideoUrl(): string {
  const [videoUrl, setVideoUrl] = useState<string>(
    () => MusicRouter.getMap("videoUrl") ?? "https://v.animethemes.moe/UchiageHanabi-ED1.webm",
  );

  useEffect(() => {
    const syncVideoUrl = () => {
      setVideoUrl(MusicRouter.getMap("videoUrl") ?? "https://v.animethemes.moe/UchiageHanabi-ED1.webm");
    };
    const unsubscribe = MusicRouter.subscribe("videoUrl", syncVideoUrl);
    syncVideoUrl(); 
    return unsubscribe;
  }, []);

  return videoUrl;
}
export function useStatus(): boolean {
  const [status, setStatus] = useState<boolean>(
    () => MusicRouter.getMap("status") ?? false,
  );
  useEffect(() => {
    const syncStatus = () => {
      setStatus(MusicRouter.getMap("status") ?? false);
    };
    const unsubscribe = MusicRouter.subscribe("status", syncStatus);
    syncStatus(); 
    return unsubscribe;
  }, []);
  return status;
}
export function useMusicItem():FavoriteItem {
  const [musicItem, setMusicItem] = useState<FavoriteItem>(MusicRouter.getMap("musicItem"));
  useEffect(() => {
    const syncMusicItem = () => {
      setMusicItem(MusicRouter.getMap("musicItem"));
    };
    const unsubscribe = MusicRouter.subscribe("musicItem", syncMusicItem);
    syncMusicItem(); 
    return unsubscribe;
  }, []);
  return musicItem;
}