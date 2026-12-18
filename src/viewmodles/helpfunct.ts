import type { FavoriteStatus } from "@/models/api/favorits";
import { MusicRouter, suscribeType } from "./musicrouter";

export async function changeMusic({
  nextDirection,
  setDirection,
  setChangeCount,
}: {
  nextDirection: -1 | 1;
  setDirection: React.Dispatch<React.SetStateAction<-1 | 1>>;
  setChangeCount: React.Dispatch<React.SetStateAction<number>>;
}) {
  try {
    if (nextDirection === -1) {
      await MusicRouter.changeMusicLeft();
    } else {
      await MusicRouter.changeMusicRight();
    }
    setDirection(nextDirection);
    setChangeCount((count) => count + 1);
  } catch (error) {
    console.error("切换歌曲失败:", error);
  }
}
export async function setSelectedMusic() {
  try {
    const previousStatus: FavoriteStatus | undefined =
      MusicRouter.getMap(suscribeType.favoriteStatus);
    // 小白璃修改：搜索播放只改变来源，保留收藏队列的锚点。
    MusicRouter.setFavoriteStatus({
      status: false,
      currentId: previousStatus?.currentId ?? -1,
    });
    await MusicRouter.setUrl();
    MusicRouter.setMap(suscribeType.favoriteItem, {
      id: -1,
      musicName: (await MusicRouter.getMusicName()).romaji,
      musicUrl: MusicRouter.getMap(suscribeType.audioUrl),
      imageUrl: "",
      musicNameNative: null,
      artistNameMain: "",
      artistNameNative: null,
    });
    console.log("Selected music URL:", MusicRouter.getMap("audioUrl"));
    await MusicRouter.getLyrics();
  } catch (error) {
    console.error("更新播放歌曲失败:", error);
  }
}

// export async function setSelectedMusic() {
//   try {
//     await MusicRouter.setUrl(MusicRouter.gethook(suscribeType.audiourl));
//     await MusicRouter.getLyrics();
//   } catch (error) {
//     console.error("更新播放歌曲失败:", error);
//   }
// }
