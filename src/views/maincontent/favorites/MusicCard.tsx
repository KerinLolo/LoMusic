import { Heart, Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { FavoriteItem } from "@/models/api/favorits";
import "./Favarites.css";
import { MusicRouter, suscribeType } from "@/viewmodles/musicrouter";
import { FavoritesApi } from "@/viewmodles/api/favorits";
interface MusicCardProps {
  item: FavoriteItem;
}

// 小白璃修改：单条音乐卡通过 FavoriteItem 接收数据，方便后续映射数据库结果。
export function MusicCard({ item }: MusicCardProps) {
  const [favorite, setFavorite] = useState(true);
  const reduceMotion = useReducedMotion();
  return (
    <article className="music-card">
      <img className="music-card-cover" src={item.imageUrl} alt={`${item.musicName} 封面`} />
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
          onClick={() => {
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
          onClick={()=>{
            MusicRouter.setStatus(true);
            MusicRouter.setMusicItem(item);
            console.log("播放音乐: ", item.musicName);
            console.debug("播放音乐status: ", true);
            MusicRouter.setMap(suscribeType.audiourl, item.musicUrl);
          }}
        >
          <Play size={17} aria-hidden="true" />
          <span >播放</span>
        </motion.button>
      </div>
    </article>
  );
}
