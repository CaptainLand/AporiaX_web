import { useRef } from "react";
import { version, installerUrl } from "../release.js";
import { useWelcomeEffects } from "./useWelcomeEffects.js";

export default function HeroStage({ logo, zh, guide }) {
  const image = useRef(null), plate = useRef(null), mesh = useRef(null);
  const { logoStatus, logoImage, logoPlate, meshOn, cycleLogo } = useWelcomeEffects(image, plate, mesh);
  const hint = zh ? "切换 Logo 效果" : "Change logo effect";
  return <section className="welcome" id="top" aria-labelledby="welcome-title">
    <div className="hero-mesh welcome-mesh" ref={mesh} data-effect={meshOn ? "animated" : "static"} aria-hidden="true" />
    <div className="welcome-veil" aria-hidden="true" />
    <div className="welcome-stage">
      <button className="hero-art welcome-art" type="button" data-effect={logoStatus}
        data-image={logoImage ? "" : undefined} data-plate={logoPlate ? "" : undefined}
        onClick={cycleLogo} aria-label={hint} title={hint}>
        <div className="hero-art-halo" />
        <img className="hero-art-original" src={logo} alt="" width="1254" height="1254" draggable="false" />
        <div ref={image} className="hero-art-shader" />
        <div ref={plate} className="hero-art-plate" />
      </button>
      <h1 className="welcome-title" id="welcome-title">Aporia<span>X</span></h1>
      <p className="welcome-motto">{zh ? "每个答案，都始于一个尚未解开的疑问。" : "Every problem begins with an aporia."}</p>
      <p className="welcome-sub">
        <span>{zh ? "本地优先的桌面 Agent，写代码，也交付 Office 文件。" : "A local-first desktop agent for code and Office files."}</span>
        <span>{zh ? "每一步可见，每处修改可回退。" : "Every step visible, every edit reversible."}</span>
      </p>
      <div className="welcome-actions">
        <a className="ink-button welcome-primary" href={installerUrl}><span>{zh ? "下载 Windows 版" : "Windows x64"} · {version}</span><span aria-hidden="true">↓</span></a>
        <a className="welcome-secondary" href={guide}>{zh ? "使用教程" : "Guide (中文)"} <span aria-hidden="true">→</span></a>
      </div>
    </div>
    <a className="welcome-scroll" href="#product" aria-label={zh ? "查看工作台" : "Explore"}><span /></a>
  </section>;
}
