import { playCiallo } from "@/viewmodles/ciallo";
import "./Logo.css";

function Logo() {
  // 小白璃修改：LoMusic 标志支持点击和键盘触发音效。
  return (
    <button type="button" className="logo" onClick={playCiallo}>
      LoMusic
    </button>
  );
}
export default Logo;
