import { useState } from "react";
import { Heart } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import "./CardButtons.css";

// 小白璃修改：收藏徽章的选中状态只用于视觉反馈。
export function FavoriteButton() {
  const [pressed, setPressed] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      className="song-card-button song-card-button--favorite"
      aria-label="收藏"
      aria-pressed={pressed}
      onClick={() => setPressed((previous) => !previous)}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      transition={{ type: "spring", stiffness: 420, damping: 21 }}
    >
      <Heart size={19} aria-hidden="true" />
    </motion.button>
  );
}
