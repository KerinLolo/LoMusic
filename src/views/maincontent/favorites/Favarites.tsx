import "./Favarites.css";
import miku from "@/assets/images/miku.jpg";
import type { FavoriteItem } from "@/models/api/favorits";
import { MusicCard } from "./MusicCard";
import { FavoritesApi } from "@/viewmodles/api/favorits";
import { useEffect, useState } from "react";
import { MusicRouter, suscribeType } from "@/viewmodles/musicrouter";

export default function Favarites() {
  const _favoriteItems: FavoriteItem[] = [
    {
      id: 1,
      musicName: "Idol",
      musicUrl: "https://a.animethemes.moe/OshiNoKo-OP1.ogg",
      imageUrl: miku,
      musicNameNative: null,
      artistNameMain: "Hoshimiya",
      artistNameNative: null,
    },
    {
      id: 2,
      musicName: "Uchiage Hanabi",
      musicUrl: "https://a.animethemes.moe/UchiageHanabi-ED1.ogg",
      imageUrl: miku,
      musicNameNative: null,
      artistNameMain: "DAOKO",
      artistNameNative: null,
    },
    {
      id: 3,
      musicName: "Ichiban Kagayaku Hoshi",
      musicUrl: "https://a.animethemes.moe/Roshidere-ED1-NCBD1080.ogg",
      imageUrl: miku,
      musicNameNative: null,
      artistNameMain: "Roshidere",
      artistNameNative: null,
    },
  ];
  const [favoriteItems, setFavoriteItems] =
    useState<FavoriteItem[]>(_favoriteItems);
  useEffect(() => {
    let cancelled = false;
    const fetchFavoriteItems = async () => {
      if (cancelled) return;
      try {
        const _favoriteItems = await FavoritesApi.getFavoriteItems();
        console.log("获取收藏列表成功:", _favoriteItems);
        setFavoriteItems(_favoriteItems);
        MusicRouter.setMap(suscribeType.favoriteQuence, _favoriteItems);
      } catch (error) {
        console.error("获取收藏列表失败:", error);
      }
    };
    fetchFavoriteItems();
    return () => {
      cancelled = true;
    };
  }, []);
  const text = `LoMuisc Ciallo～(∠・ω< )⌒★.`;

  return (
    <div className="favorites">
      {/* 小白璃修改：标题和介绍固定在列表上方。 */}
      <header className="favorites-header">
        <div>
          <div className="favorites-eyebrow">MY COLLECTION</div>
          <h1>我的喜欢</h1>
        </div>
        <div className="favorites-header-ornament" aria-hidden="true">
          <span>☙</span>
          <i>✦</i>
          <span>❧</span>
        </div>
      </header>

      <div className="favorites-intro" aria-hidden="true">
        <span />
        <div>
          <b>✧</b> {text} <b>✧</b>
        </div>
        <span />
      </div>

      {/* 小白璃修改：Ciallo 下方是独立滚动区，也可以用键盘滚动。 */}
      <section
        className="favorites-scroll"
        aria-label="收藏的歌曲"
        tabIndex={0}
      >
        <div className="favorites-list">
          {favoriteItems.map((item) => (
            <MusicCard key={item.id} item={item} />
          ))}
        </div>

        <div className="favorites-footer-ornament" aria-hidden="true">
          <span />· ◇ ·<span />
        </div>
      </section>
    </div>
  );
}
