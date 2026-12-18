import { Heart, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { FavoriteItem } from "@/models/api/favorits";
import "./Favarites.css";
import { MusicRouter, suscribeType } from "@/viewmodles/musicrouter";
import { FavoritesApi } from "@/viewmodles/api/favorits";
import { isCurrentTrack, useIsCurrentTrack } from "@/viewmodles/hooks";
interface MusicCardProps {
  item: FavoriteItem;
}
interface MusicCardProps {
  item: FavoriteItem;
  // items: FavoriteItem[];
}

export function MusicCard({ item}: MusicCardProps) {
  const [favorite, setFavorite] = useState(true);
  const isSelected = useIsCurrentTrack(item.musicUrl);
  const reduceMotion = useReducedMotion();
  return (
    <article className="music-card">
      <img
        className="music-card-cover"
        src={item.imageUrl}
        alt={`${item.musicName} 封面`}
      />
      <div className="music-card-info">
        <div className="music-card-kicker">收藏歌曲</div>
        <h2>{item.musicName}</h2>
        <div className="music-card-meta">LoMusic · Anime Theme</div>
      </div>
      <div className="music-card-actions">
        <motion.button
          type="button"
          className="song-card-button song-card-button--favorite"
          aria-label={favorite ? "取消收藏" : "收藏"}
          aria-pressed={favorite}
          title={favorite && isSelected ? "切换歌曲后可取消收藏" : undefined}
          onClick={() => {
            // 小白璃修改：点击时再核对一次，拦截前不改爱心也不发请求。
            if (favorite && isCurrentTrack(item.musicUrl)) return;
            if (favorite) {
              setFavorite(false);
              FavoritesApi.delFavoriteItem(item);
              console.log("取消收藏: ", item.musicName);
            } else {
              setFavorite(true);
              FavoritesApi.setFavoriteItem(item);
              console.log("restore收藏: ", item.musicName);
            }
          }}
          whileHover={reduceMotion ? undefined : { y: -2 }}
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          transition={{ type: "spring", stiffness: 420, damping: 21 }}
        >
          <Heart size={19} aria-hidden="true" />
        </motion.button>
        <motion.button
          type="button"
          className="song-card-button song-card-button--video"
          whileTap={reduceMotion ? undefined : { scale: 0.94 }}
          transition={{ type: "spring", stiffness: 420, damping: 21 }}
          onClick={() => {
            if (item.id === null) {
              console.error("音乐ID为空，无法播放:", item.musicName);
              return;
            }
            MusicRouter.setFavoriteStatus({status:true,currentId:item.id});
            MusicRouter.setMusicItem(item);
            console.log("播放音乐: ", item.musicName);
            console.debug("播放音乐status: ", true);
            MusicRouter.setMap(suscribeType.audioUrl, item.musicUrl);
          }}
        >
          <Play size={17} aria-hidden="true" />
          <span>播放</span>
        </motion.button>
      </div>
    </article>
  );
}
