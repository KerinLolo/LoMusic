import "./Playbar.css";
import { useRef, useState } from "react";
import {
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { ConfigProvider, Slider } from "antd";
import { motion, useReducedMotion } from "motion/react";
import type { AudioProps } from "@/models/Audio";
import { useProgress, play, formatTime } from "@/viewmodles/audio";
import { useAudioUrl, useFavoriteItem } from "@/viewmodles/hooks";
import { useFavoritePlayback } from "@/viewmodles/favorite";

// 小白璃修改：滑条配色只作用于播放栏。
const playerTheme = {
  components: {
    Slider: {
      railBg: "#e5c6d8",
      railHoverBg: "#dbb1c9",
      trackBg: "#a85882",
      trackHoverBg: "#934670",
      handleColor: "#a85882",
      handleActiveColor: "#934670",
      railSize: 5,
    },
  },
};

export default function Playbar() {
  const audioUrl = useAudioUrl();
  return (
    <footer className="player-bar" aria-label="音乐播放器">
      <ConfigProvider theme={playerTheme}>
        <Audio src={audioUrl} />
      </ConfigProvider>
    </footer>
  );
}

function Audio({ src }: Pick<AudioProps, "src">) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(100);
  const [muted, setMuted] = useState(false);
  const reduceMotion = useReducedMotion();
  const silent = muted || volume === 0;
  const tap = reduceMotion ? undefined : { scale: 0.93 };
  const favoriteItem = useFavoriteItem();
  // 小白璃修改：播放栏只绑定切歌事件，队列和续播交给 ViewModel。
  const switchTrack = useFavoritePlayback(src, audioRef);

  return (
    <div className="player-bar__panel">
      {/* 小白璃修改：左侧徽章显示实际播放状态，中间保留主控制。 */}
      <div className="player-bar__identity">
        <span className="player-bar__badge">
          <Music2 size={21} aria-hidden="true" />
        </span>
        <div>
          <strong>
            {favoriteItem?.musicNameNative ||
              favoriteItem?.musicName ||
              "LoMusic"}
          </strong>
          <small>{playing ? "正在播放" : "未播放"}</small>
        </div>
      </div>

      <div className="player-bar__transport" role="group" aria-label="播放控制">
        <motion.button
          type="button"
          className="player-bar__button"
          aria-label="上一首"
          whileTap={tap}
          onClick={() => switchTrack(-1)}
        >
          <SkipBack size={19} aria-hidden="true" />
        </motion.button>
        <motion.button
          type="button"
          className="player-bar__button player-bar__play"
          aria-label={playing ? "暂停" : "播放"}
          whileTap={tap}
          onClick={() => play({ playing, audioRef })}
        >
          {playing ? (
            <Pause size={24} aria-hidden="true" />
          ) : (
            <Play size={24} aria-hidden="true" />
          )}
        </motion.button>
        <motion.button
          type="button"
          className="player-bar__button"
          aria-label="下一首"
          whileTap={tap}
          onClick={() => switchTrack(1)}
        >
          <SkipForward size={19} aria-hidden="true" />
        </motion.button>
      </div>

      {/* 小白璃修改：换源时同步播放图标，只有播完才自动续播。 */}
      <audio
        ref={audioRef}
        src={src}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          switchTrack(1, true);
        }}
        onEmptied={() => setPlaying(false)}
        onLoadStart={(event) => setPlaying(!event.currentTarget.paused)}
        onError={(event) => setPlaying(!event.currentTarget.paused)}
        onVolumeChange={(event) => {
          setVolume(Math.round(event.currentTarget.volume * 100));
          setMuted(event.currentTarget.muted);
        }}
      />
      {/* 小白璃修改：换歌时清除上一首的拖动预览。 */}
      <Progressbar key={src} audioRef={audioRef} />

      {/* 小白璃修改：静音保留原音量；拖动音量时解除静音。 */}
      <div className="player-bar__volume" role="group" aria-label="音量控制">
        <motion.button
          type="button"
          className="player-bar__button player-bar__mute"
          aria-label={silent ? "恢复声音" : "静音"}
          whileTap={tap}
          onClick={() => {
            const audio = audioRef.current;
            if (!audio) return;
            if (audio.volume === 0) {
              audio.volume = 0.5;
              audio.muted = false;
            } else {
              audio.muted = !audio.muted;
            }
          }}
        >
          {silent ? (
            <VolumeX size={19} aria-hidden="true" />
          ) : (
            <Volume2 size={19} aria-hidden="true" />
          )}
        </motion.button>
        <Slider
          min={0}
          max={100}
          value={silent ? 0 : volume}
          ariaLabelForHandle="音量"
          ariaValueTextFormatterForHandle={(value) => String(value) + "%"}
          tooltip={{ formatter: (value) => String(value ?? 0) + "%" }}
          onChange={(value) => {
            const audio = audioRef.current;
            if (!audio) return;
            audio.volume = value / 100;
            audio.muted = false;
          }}
        />
        <span>{silent ? 0 : volume}%</span>
      </div>
    </div>
  );
}

function Progressbar({ audioRef }: { audioRef: AudioProps["audioRef"] }) {
  // 小白璃修改：拖动时只预览，松手才提交 seek。
  const [previewProgress, setPreviewProgress] = useState<number | null>(null);
  const { progressbar, duration, seek } = useProgress({ audioRef });
  const hasDuration = Number.isFinite(duration) && duration > 0;
  const total = hasDuration ? duration : 0;
  const progress = hasDuration ? (previewProgress ?? progressbar) : 0;
  const timeAt = (value: number) => formatTime((value / 100) * total);

  return (
    <div className="player-bar__progress">
      <span>{timeAt(progress)}</span>
      <Slider
        min={0}
        max={100}
        step={0.1}
        value={progress}
        disabled={!hasDuration}
        ariaLabelForHandle="播放进度"
        ariaValueTextFormatterForHandle={timeAt}
        tooltip={{ color: "#754265", formatter: (value) => timeAt(value ?? 0) }}
        onChange={setPreviewProgress}
        onChangeComplete={(value) => {
          seek(value);
          setPreviewProgress(null);
        }}
      />
      <span>{formatTime(total)}</span>
    </div>
  );
}
