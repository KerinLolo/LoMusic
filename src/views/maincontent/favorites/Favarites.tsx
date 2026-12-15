import "./Favarites.css";
import miku from "@/assets/images/miku.jpg";
import type { FavoriteItem } from "@/models/api/favorits";
import { MusicCard } from "./MusicCard";

// 小白璃修改：临时展示数据，后续替换成数据库返回的 FavoriteItem[]。
const favoriteItems: FavoriteItem[] = [
  { id: 1, musicName: "Idol", musicUrl: "https://a.animethemes.moe/OshiNoKo-OP1.ogg", imageUrl: miku },
  { id: 2, musicName: "Uchiage Hanabi", musicUrl: "https://a.animethemes.moe/UchiageHanabi-ED1.ogg", imageUrl: miku },
  { id: 3, musicName: "Ichiban Kagayaku Hoshi", musicUrl: "https://a.animethemes.moe/Roshidere-ED1-NCBD1080.ogg", imageUrl: miku },
];

export default function Favarites() {
  return (
    <div className="favorites">
      {/* 小白璃修改：标题和介绍固定在列表上方。 */}
      <header className="favorites-header">
        <div>
          <div className="favorites-eyebrow">MY COLLECTION</div>
          <h1>我的喜欢</h1>
        </div>
        <div className="favorites-header-ornament" aria-hidden="true">
          <span>☙</span><i>✦</i><span>❧</span>
        </div>
      </header>

      <div className="favorites-intro" aria-hidden="true">
        <span />
        <div><b>✧</b> 收藏那些想反复听见的旋律 <b>✧</b></div>
        <span />
      </div>

      <section className="favorites-list" aria-label="收藏的歌曲">
        {favoriteItems.map((item) => <MusicCard key={item.id} item={item} />)}
      </section>

      <div className="favorites-footer-ornament" aria-hidden="true">
        <span />· ◇ ·<span />
      </div>
    </div>
  );
}
