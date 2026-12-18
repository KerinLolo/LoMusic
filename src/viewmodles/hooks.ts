import { useEffect, useState } from "react";
import { MusicRouter, suscribeType } from "./musicrouter";
import type { FavoriteItem, FavoriteStatus } from "@/models/api/favorits";

// 小白璃修改：共用播放器的默认 URL，暂停或播完也不改变选中曲目。
function getAudioUrl(): string {
  return MusicRouter.getMap(suscribeType.audioUrl) ?? "https://a.animethemes.moe/UchiageHanabi-ED1.ogg";
}

export function isCurrentTrack(musicUrl: string): boolean {
  return !!musicUrl && musicUrl === getAudioUrl();
}

export function useIsCurrentTrack(musicUrl: string): boolean {
  const audioUrl = useAudioUrl();
  return !!musicUrl && musicUrl === audioUrl;
}

export function useAudioUrl(): string {
  const [audioUrl, setAudioUrl] = useState<string>(getAudioUrl);

  useEffect(() => {
    const syncAudioUrl = () => {
      setAudioUrl(getAudioUrl());
    };
    const unsubscribe = MusicRouter.subscribe(suscribeType.audioUrl, syncAudioUrl);
    syncAudioUrl(); 
    return unsubscribe;
  }, []);

  return audioUrl;
}
export function useVideoUrl(): string {
  const [videoUrl, setVideoUrl] = useState<string>(
    () => MusicRouter.getMap(suscribeType.videoUrl) ?? "https://v.animethemes.moe/UchiageHanabi-ED1.webm",
  );

  useEffect(() => {
    const syncVideoUrl = () => {
      setVideoUrl(MusicRouter.getMap(suscribeType.videoUrl) ?? "https://v.animethemes.moe/UchiageHanabi-ED1.webm");
    };
    const unsubscribe = MusicRouter.subscribe(suscribeType.videoUrl, syncVideoUrl);
    syncVideoUrl(); 
    return unsubscribe;
  }, []);

  return videoUrl;
}
export function useFavoriteStatus(): FavoriteStatus {
  const [favoriteStatus, setFavoriteStatus] = useState<FavoriteStatus>(
    () => MusicRouter.getMap(suscribeType.favoriteStatus??{status:false,currentId:-1}),
  );
  useEffect(() => {
    const syncStatus = () => {
      setFavoriteStatus(MusicRouter.getMap(suscribeType.favoriteStatus) ?? {status:false,currentId:-1});
    };
    const unsubscribe = MusicRouter.subscribe(suscribeType.favoriteStatus, syncStatus);
    syncStatus(); 
    return unsubscribe;
  }, []);
  return favoriteStatus;
}
export function useFavoriteItem():FavoriteItem {
  const [favoriteItem, setFavoriteItem] = useState<FavoriteItem>(MusicRouter.getMap(suscribeType.favoriteItem) );
  useEffect(() => {
    const syncMusicItem = () => {    
      setFavoriteItem(MusicRouter.getMap(suscribeType.favoriteItem));
    };
    const unsubscribe = MusicRouter.subscribe(suscribeType.favoriteItem, syncMusicItem);
    syncMusicItem(); 
    return unsubscribe;
  }, []);
  return favoriteItem;
}
export function useFavoriteQuence():FavoriteItem[] {
  const [favoriteQuence, setFavoriteQuence] = useState<FavoriteItem[]>(MusicRouter.getMap(suscribeType.favoriteQuence) );
  useEffect(() => {
    const syncFavoriteQuence = () => {    
      setFavoriteQuence(MusicRouter.getMap(suscribeType.favoriteQuence));
    };
    const unsubscribe = MusicRouter.subscribe(suscribeType.favoriteQuence, syncFavoriteQuence);
    syncFavoriteQuence(); 
    return unsubscribe;
  }, []);
  return favoriteQuence;
}
