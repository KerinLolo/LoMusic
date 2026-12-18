import { useState, type FormEvent } from "react";
import { Alert, Button, ConfigProvider, Input } from "antd";
import { Music2 } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router";
import AuthApi from "@/viewmodles/api/auth";
import { playCiallo } from "@/viewmodles/ciallo";
import "./Login.css";

// 小白璃修改：只给登录页的 Ant Design 控件换色。
const loginTheme = {
  token: {
    colorPrimary: "#864b7e",
    colorText: "#422d43",
    colorTextPlaceholder: "#79677b",
    colorBorder: "#dec5da",
    colorBgContainer: "#fffcfe",
    borderRadius: 10,
    controlHeightLG: 46,
  },
};

export default function Login() {
  // 小白璃修改：登入和注册共用一张卡，只切换表单区域。
  const [mode, setMode] = useState<"login" | "register">("login");
  const isRegister = mode === "register";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  function toggleMode() {
    setMode(isRegister ? "login" : "register");
    setPassword("");
    setNotice(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setNotice(null);
    setSubmitting(true);
    try {
      // 小白璃修改：注册成功后切回登入，不直接进入播放器。
      if (isRegister) {
        const name = username.trim();
        const result = await AuthApi.register({ name, password });
        if (result === "success") {
          setUsername(name);
          setPassword("");
          setMode("login");
          setNotice({ type: "success", text: "注册成功，请登入" });
        } else {
          setNotice({
            type: "error",
            text: result === "duplicate"
              ? "这个用户名已被注册"
              : "请输入 1–64 字符的用户名和 8–128 字符的密码，密码不能全是空白",
          });
        }
        return;
      }

      if (await AuthApi.login({ name: username, password })) {
        navigate("/app");
      } else {
        setNotice({ type: "error", text: "用户名或密码错误" });
      }
    } catch {
      setNotice({ type: "error", text: isRegister ? "暂时无法注册，请稍后再试" : "暂时无法登入，请稍后再试" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="login">
      {/* 小白璃修改：右侧登录卡给左边的人物留出空间。 */}
      <motion.section
        className="login__container"
        aria-labelledby="login-title"
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
      >
        <header className="login__header">
          <span className="login__emblem" aria-hidden="true"><Music2 size={19} /></span>
          <h1 id="login-title">LoMusic</h1>
        </header>
        <ConfigProvider theme={loginTheme}>
          <AnimatePresence initial={false} mode="wait">
            <motion.form
              key={mode}
              className="login__form"
              aria-label={isRegister ? "注册新用户" : "登入"}
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
              transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeInOut" }}
            >
              <label htmlFor="login-username">用户名</label>
              <Input
                id="login-username"
                name="username"
                size="large"
                placeholder="输入用户名"
                autoComplete="username"
                required
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
              <label htmlFor="login-password">密码</label>
              <Input.Password
                id="login-password"
                name="password"
                size="large"
                placeholder="输入密码"
                autoComplete={isRegister ? "new-password" : "current-password"}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              {notice && <Alert type={notice.type} title={notice.text} showIcon />}
              {/* 小白璃修改：点击登入播放一次音效，注册不播放，也不等待音效结束。 */}
              <Button
                className="login__submit"
                type="primary"
                size="large"
                htmlType="submit"
                loading={submitting}
                onClick={isRegister ? undefined : playCiallo}
                block
              >
                {isRegister ? "注册" : "登入"}
              </Button>
              <Button
                className="login__register"
                type="link"
                htmlType="button"
                disabled={submitting}
                onClick={toggleMode}
              >
                {isRegister ? "返回登入" : "注册新用户"}
              </Button>
            </motion.form>
          </AnimatePresence>
        </ConfigProvider>
      </motion.section>
    </main>
  );
}
