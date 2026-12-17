import { useState, useEffect } from "react";
import HeroStage from "./welcome/HeroStage.jsx";
import Product from "./Product.jsx";
import { copy } from "./product.json";
import { version, installerUrl, releaseUrl, checksumUrl } from "./release.js";

const base = import.meta.env.BASE_URL;
const guide = base + "guide/";

function Brand() {
  return <a className="brand" href="#top"><img className="brand-logo" src={base+"aporiax-icon.png"} alt=""/>AporiaX</a>;
}

export default function App({ logo }) {
  const [zh, setZh] = useState(() => {
    try { return localStorage.getItem("aporia-language") !== "en"; } catch { return true; }
  });
  const [scrolled, setScrolled] = useState(false);
  const lang = zh ? "zh" : "en";
  const t = copy[lang];
  const guideText = zh ? "使用教程" : "Guide (中文)";
  useEffect(() => {
    document.documentElement.lang = zh ? "zh-CN" : "en";
    try { localStorage.setItem("aporia-language", lang); } catch { /* Optional preference */ }
  }, [zh, lang]);
  useEffect(() => {
    const scroll = () => setScrolled(window.scrollY > 24);
    const jump = () => {
      const hash = location.hash.slice(1);
      if (hash === "api-key" || hash === "guide") {
        location.replace(guide + (hash === "api-key" ? "#api-key" : ""));
      } else if (hash) document.getElementById(hash)?.scrollIntoView();
    };
    scroll();
    jump();
    window.addEventListener("scroll", scroll, {passive:true});
    window.addEventListener("hashchange", jump);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("hashchange", jump);
    };
  }, []);
  return <div className="site-shell site-shell--welcome">
    <header className="nav-shell" data-scrolled={scrolled ? "" : undefined}>
      <Brand />
      <nav className="nav-links">
        <a href="#product">{zh ? "工作台" : "Workspace"}</a>
        <a href="#team">{zh ? "团队" : "Team"}</a>
        <a href="#principles">{zh ? "能力" : "Features"}</a>
        <a href="#download">{zh ? "下载" : "Download"}</a>
        <a href={guide}>{guideText}</a>
      </nav>
      <button className="language-toggle" type="button" onClick={()=>setZh(!zh)}>{zh ? "EN" : "中文"}</button>
    </header>
    <main>
      <HeroStage logo={logo} zh={zh} guide={guide}/>
      <Product t={t} zh={zh}/>
      <div className="axi-product">
        <section className="axi-start" id="download">
          <div className="axi-shell">
            <div className="axi-start-heading">
              <div><p className="axi-kicker">{t.startKicker}</p><h2>{t.startTitle}</h2></div>
              <a className="axi-button" href={installerUrl}>{zh ? "下载 Windows 版" : "Download for Windows"} · {version} ↓</a>
            </div>
            <div className="axi-release-note">
              <p><strong>AporiaX Local {version} / Windows x64</strong>
                <span>{zh ? "安装包未签名，可通过 " : "Unsigned installer. Verify with "}<a href={checksumUrl}>SHA-256</a>{zh ? " 校验。安装后请" : ". After installation, "}<a href={guide+"#api-key"}>{zh ? "连接自己的模型" : "connect your model"}</a>{zh ? "。" : "."}</span>
              </p>
              <a className="axi-text-link" href={releaseUrl}>{zh ? "发布说明" : "Release notes"} ↗</a>
            </div>
            <p className="axi-privacy">{t.privacy}</p>
          </div>
        </section>
      </div>
    </main>
    <footer><Brand /><span>Local {version} · {zh ? "源码可用许可" : "Source Available"}</span><a href={guide}>{guideText}</a></footer>
  </div>;
}
