import { Play } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import "./CardButtons.css";

// 小白璃修改：独立的视频按钮，提供悬停和按压动效。
export function PlayVideoButton() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      className="song-card-button song-card-button--video"
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      transition={{ type: "spring", stiffness: 420, damping: 21 }}
    >
      <Play size={19} aria-hidden="true" />
      <span>播放视频</span>
    </motion.button>
  );
}
