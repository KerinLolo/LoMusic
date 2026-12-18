import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import "./CardButtons.css";
import { SearchModel } from "@/viewmodles/search";
import { FavoritesApi } from "@/viewmodles/api/favorits";
import { isCurrentTrack } from "@/viewmodles/hooks";

// 小白璃修改：收藏徽章的选中状态只用于视觉反馈。
export function FavoriteButton() {
  const reduceMotion = useReducedMotion();
  const [isFavorite, setIsFavorite] = useState(false);
  useEffect(() => {
    let cancel = false;
    const checkFavoriteStatus = async () => {
      const url = await SearchModel.getAudioUrl();
      try {
        const favorited = await FavoritesApi.isFavorited(url);
        if (!cancel) {
          setIsFavorite(favorited);
        } else {
          return;
        }
      } catch (error) {
        console.error("检查收藏状态失败:", error);
      }
    };
    checkFavoriteStatus();
    return () => {
      cancel = true;
    };
  }, []);
  return (
    <motion.button
      type="button"
      className="song-card-button song-card-button--favorite"
      aria-label="收藏"
      aria-pressed={isFavorite}
      onClick={async () => {
        const musicName = await SearchModel.getTitle();
        const musicUrl = await SearchModel.getAudioUrl();
        const imageUrl = await SearchModel.getImageUrlSmall();
        const artistName = await SearchModel.getArtistName();
        if (isFavorite === false) {
          await FavoritesApi.setFavoriteItem(
            FavoritesApi.makeFavoriteItem(
              musicName.romaji,
              musicUrl,
              imageUrl,
              artistName.main,
              artistName.native,
              musicName.native,
            ),
          );
          setIsFavorite(true);
        } else {
          // 小白璃修改：当前选中的歌曲不允许取消收藏，暂停也一样。
          if (isCurrentTrack(musicUrl)) return;
          await FavoritesApi.delFavoriteItem(
            FavoritesApi.makeFavoriteItem(
              musicName.romaji,
              musicUrl,
              imageUrl,
              artistName.main,
              artistName.native,
              musicName.native,
            ),
          );
          setIsFavorite(false);
          console.log("取消收藏: ", musicName.romaji);
        }
      }}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      transition={{ type: "spring", stiffness: 420, damping: 21 }}
    >
      <Heart size={19} aria-hidden="true" />
    </motion.button>
  );
}
