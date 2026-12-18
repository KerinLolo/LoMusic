import { useEffect, useRef } from "react";
import type { AudioProps } from "@/models/Audio";
import type { FavoriteItem, FavoriteStatus } from "@/models/api/favorits";
import { play } from "./audio";
import { MusicRouter, suscribeType } from "./musicrouter";
export class Favorites{
public static changeAudioUrl(
  signal: 1 | -1,
  favoriteQuence: FavoriteItem[] | undefined,
  status: FavoriteStatus | undefined,
): string | null {
  // 小白璃修改：搜索曲也可以沿收藏锚点切歌，不按播放来源拦截。
  if (!status || !favoriteQuence?.length) return null;

  const index = favoriteQuence.findIndex(item => item.id === status.currentId);
  if (index === -1) return null;

  const length = favoriteQuence.length;
  const next = favoriteQuence[(index + signal + length) % length];
  if (!next || next.id === null) return null;

  MusicRouter.setFavoriteStatus({ status: true, currentId: next.id });
  MusicRouter.setMusicItem(next);
  return next.musicUrl;
}
}

// 小白璃修改：收藏切歌和播完续播由 ViewModel 负责，View 只绑定事件。
export function useFavoritePlayback(src: AudioProps["src"], audioRef: AudioProps["audioRef"]) {
  const pendingAutoplay = useRef<string | null>(null);

  useEffect(() => {
    const pendingUrl = pendingAutoplay.current;
    pendingAutoplay.current = null;
    if (pendingUrl === src && audioRef.current?.paused) {
      play({ playing: false, audioRef });
    }
  }, [src, audioRef]);

  function switchTrack(direction: -1 | 1, autoplay = false) {
    pendingAutoplay.current = null;
    const queue: FavoriteItem[] | undefined = MusicRouter.getMap(suscribeType.favoriteQuence);
    const status: FavoriteStatus | undefined = MusicRouter.getMap(suscribeType.favoriteStatus);
    const url = Favorites.changeAudioUrl(direction, queue, status);
    if (url === null) return;

    if (autoplay) {
      const audio = audioRef.current;
      if (url === src && audio?.ended) {
        // 单曲队列循环时 URL 不变，直接从头播。
        audio.currentTime = 0;
        play({ playing: false, audioRef });
        return;
      }
      // 等 React 把新音源写入 audio，避免续播旧音源。
      pendingAutoplay.current = url;
    }
    MusicRouter.setMap(suscribeType.audioUrl, url);
  }

  return switchTrack;
}
