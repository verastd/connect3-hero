'use client'
import React from 'react'

export default class Hero extends React.Component {
  rootRef = React.createRef(); dispRef = React.createRef(); pulseRef = React.createRef();
  burst = 0;
  componentDidMount() {
    const el = this.rootRef.current; if (!el) return;
    this.onDown = e => {
      const r = el.getBoundingClientRect(), host = this.pulseRef.current; if (!host) return;
      const c = ['#5fd3ee', '#7c5cff', '#8a5cff'][(this.n = (this.n || 0) + 1) % 3];
      const d = document.createElement('div');
      d.style.cssText = `position:absolute;left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;width:90vmax;height:90vmax;border-radius:50%;border:1.5px solid ${c};box-shadow:0 0 40px ${c},inset 0 0 60px ${c};mix-blend-mode:screen;animation:c3-pulse 1.4s cubic-bezier(.1,.7,.2,1) forwards`;
      d.addEventListener('animationend', () => d.remove());
      host.appendChild(d);
      this.burst = 34;
    };
    this.onKey = e => { if ((e.key === 'r' || e.key === 'R') && !e.metaKey && !e.ctrlKey) this.replay(); };
    el.addEventListener('pointerdown', this.onDown);
    window.addEventListener('keydown', this.onKey);
    const base = () => Number(this.props.distortion ?? 6);
    const loop = () => {
      const dm = this.dispRef.current;
      if (dm) { if (this.burst > .2) { this.burst *= .93; dm.setAttribute('scale', (base() + this.burst).toFixed(2)); } else if (this.burst > 0) { this.burst = 0; dm.setAttribute('scale', base()); } }
      this.raf = requestAnimationFrame(loop);
    };
    loop();
  }
  componentDidUpdate(prev) {
    if (prev.wordmarkEntrance !== this.props.wordmarkEntrance) requestAnimationFrame(() => this.replay());
  }
  replay() {
    const el = this.rootRef.current; if (!el || !el.getAnimations) return;
    el.getAnimations({ subtree: true }).forEach(a => {
      if (a.animationName && a.animationName.indexOf('c3in-') === 0) { a.currentTime = 0; a.play(); }
    });
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('keydown', this.onKey);
    const el = this.rootRef.current;
    if (el) el.removeEventListener('pointerdown', this.onDown);
  }
  renderVals() {
    const anims = {
      focus: 'c3in-focus 2s cubic-bezier(.16,1,.3,1) 2.9s both',
      rise: 'c3in-rise 1.4s cubic-bezier(.2,.8,.2,1) 3s both',
      glitch: 'c3in-glitch 1.1s steps(1,end) 3.1s both',
      fade: 'c3in-fade 1.6s ease-out 3s both'
    };
    return { rootRef: this.rootRef, dispRef: this.dispRef, pulseRef: this.pulseRef,
      dispScale: Number(this.props.distortion ?? 6),
      wordmarkAnim: anims[this.props.wordmarkEntrance] || anims.focus,
      showCue: this.props.scrollCue ?? true };
  }
  render() {
    const {rootRef, dispRef, pulseRef, dispScale, wordmarkAnim, showCue} = this.renderVals()
    return (

<div ref={rootRef} data-screen-label="Hero" style={{"position": "relative", "height": "100vh", "minHeight": "420px", "overflow": "hidden", "background": "#04060f", "color": "#eaffff", "isolation": "isolate", "display": "grid", "placeItems": "center", "--mx": "50%", "--my": "40%", "animation": "c3in-scene 2.4s cubic-bezier(.4,0,.2,1) both"}}>

  <svg width="0" height="0" style={{"position": "absolute"}} aria-hidden="true">
    <defs>
      <filter id="c3-warp" x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
        <feTurbulence type="turbulence" baseFrequency="0.0018 0.0026" numOctaves="2" seed="11" result="n">
          <animate attributeName="baseFrequency" values="0.0018 0.0026;0.0026 0.0018;0.0018 0.0026" dur="26s" repeatCount="indefinite"></animate>
        </feTurbulence>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="120" xChannelSelector="R" yChannelSelector="B"></feDisplacementMap>
      </filter>
      <filter id="c3-text-rgb" x="-5%" y="-20%" width="110%" height="140%" colorInterpolationFilters="sRGB">
        <feOffset in="SourceGraphic" dx="-3" dy="0" result="ro"></feOffset>
        <feColorMatrix in="ro" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r"></feColorMatrix>
        <feOffset in="SourceGraphic" dx="3" dy="0" result="bo"></feOffset>
        <feColorMatrix in="bo" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b"></feColorMatrix>
        <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g"></feColorMatrix>
        <feBlend in="r" in2="g" mode="screen" result="rg"></feBlend>
        <feBlend in="rg" in2="b" mode="screen"></feBlend>
      </filter>
    </defs>
  </svg>

  <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{"position": "absolute", "inset": "-12%", "width": "124%", "height": "124%", "zIndex": "0", "opacity": ".95", "animation": "c3-par linear both", "animationTimeline": "scroll(root)"}}>
    <defs>
      <filter id="c3-neb" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.0022 0.0036" numOctaves="4" seed="7" result="n">
          <animate attributeName="baseFrequency" values="0.0022 0.0036;0.0034 0.0026;0.0022 0.0036" dur="38s" repeatCount="indefinite"></animate>
        </feTurbulence>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="220" xChannelSelector="R" yChannelSelector="G"></feDisplacementMap>
        <feGaussianBlur stdDeviation="34"></feGaussianBlur>
      </filter>
    </defs>
    <g filter="url(#c3-neb)" style={{"transformOrigin": "600px 400px", "animation": "c3-drift 34s ease-in-out infinite"}}>
      <ellipse cx="280" cy="300" rx="300" ry="200" fill="#5fd3ee" opacity=".26"></ellipse>
      <ellipse cx="860" cy="440" rx="340" ry="220" fill="#7c5cff" opacity=".34"></ellipse>
      <ellipse cx="640" cy="150" rx="240" ry="150" fill="#8a5cff" opacity=".22"></ellipse>
      <ellipse cx="560" cy="700" rx="420" ry="120" fill="#0a0f22" opacity=".9"></ellipse>
    </g>
  </svg>

  <div aria-hidden="true" style={{"position": "absolute", "inset": "-6%", "zIndex": "1", "backgroundImage": "radial-gradient(circle at center,rgba(234,255,255,.55) 0 1px,transparent 1.6px),linear-gradient(rgba(124,92,255,.10) 1px,transparent 1px),linear-gradient(90deg,rgba(124,92,255,.10) 1px,transparent 1px)", "backgroundSize": "34px 34px,34px 34px,34px 34px", "filter": "url(#c3-warp)", "maskImage": "radial-gradient(60% 60% at var(--mx) var(--my),#000 0%,rgba(0,0,0,.55) 40%,transparent 75%)", "WebkitMaskImage": "radial-gradient(60% 60% at var(--mx) var(--my),#000 0%,rgba(0,0,0,.55) 40%,transparent 75%)", "opacity": ".7"}}></div>

  <div aria-hidden="true" style={{"position": "absolute", "inset": "0", "zIndex": "2", "mixBlendMode": "plus-lighter", "pointerEvents": "none", "background": "conic-gradient(from var(--c3a) at 70% 45%,transparent 0deg,rgba(95,211,238,.14) 40deg,transparent 90deg,rgba(138,92,255,.12) 200deg,transparent 260deg,rgba(124,92,255,.16) 320deg,transparent 360deg)", "animation": "c3-spin 22s linear infinite", "filter": "blur(24px)"}}></div>


  <div style={{"position": "relative", "zIndex": "5", "display": "flex", "flexDirection": "column", "alignItems": "center", "--L": "min(64vw,46vh,440px)", "--W": "clamp(30px,min(8.4vw,7.4vh),76px)", "--G": "clamp(16px,3vh,34px)"}}>

    <div style={{"position": "relative", "width": "var(--L)", "height": "var(--L)"}}>
      <div aria-hidden="true" style={{"position": "absolute", "left": "50%", "top": "50%", "width": "90vmax", "height": "90vmax", "borderRadius": "50%", "border": "1.5px solid #5fd3ee", "boxShadow": "0 0 40px #5fd3ee,inset 0 0 60px #7c5cff", "mixBlendMode": "screen", "pointerEvents": "none", "opacity": "0", "animation": "c3in-pulse 1.9s cubic-bezier(.1,.7,.2,1) 1.35s both"}}></div>

      <div style={{"position": "absolute", "inset": "0", "perspective": "1400px", "animation": "c3in-logo 2.4s cubic-bezier(.16,1,.3,1) .5s both"}}>
        <div style={{"position": "relative", "width": "100%", "height": "100%", "transformStyle": "preserve-3d"}}>

          <div aria-hidden="true" style={{"position": "absolute", "inset": "-6%", "borderRadius": "50%", "transform": "translateZ(-120px)", "background": "conic-gradient(from var(--c3a),transparent 0 70%,rgba(95,211,238,.9) 82%,rgba(138,92,255,.9) 92%,transparent 100%)", "WebkitMask": "radial-gradient(circle,transparent 0 calc(50% - 1px),#000 calc(50% - 1px) 50%,transparent 50%)", "mask": "radial-gradient(circle,transparent 0 calc(50% - 1px),#000 calc(50% - 1px) 50%,transparent 50%)", "animation": "c3-spin 14s linear infinite", "opacity": ".8"}}></div>
          <div aria-hidden="true" style={{"position": "absolute", "inset": "4%", "borderRadius": "50%", "transform": "translateZ(-60px)", "background": "repeating-conic-gradient(from var(--c3b),rgba(234,255,255,.5) 0 .6deg,transparent .6deg 6deg)", "WebkitMask": "radial-gradient(circle,transparent 0 calc(50% - 10px),#000 calc(50% - 10px) 50%,transparent 50%)", "mask": "radial-gradient(circle,transparent 0 calc(50% - 10px),#000 calc(50% - 10px) 50%,transparent 50%)", "animation": "c3-spinr 40s linear infinite", "opacity": ".35"}}></div>
          <div aria-hidden="true" style={{"position": "absolute", "inset": "18%", "borderRadius": "50%", "transform": "translateZ(-160px)", "background": "radial-gradient(circle,rgba(124,92,255,.5),rgba(95,211,238,.18) 45%,transparent 70%)", "filter": "blur(30px)", "animation": "c3-hue 12s linear infinite"}}></div>

          <svg viewBox="0 0 140 140" aria-hidden="true" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "overflow": "visible", "transform": "translateZ(-40px)", "filter": "blur(18px) saturate(1.6)", "opacity": ".75"}}>
            <g stroke="#7c5cff" fill="none" strokeWidth="5"><line x1="31" y1="31" x2="109" y2="37"></line><line x1="31" y1="31" x2="35" y2="109"></line><line x1="109" y1="37" x2="35" y2="109"></line></g>
            <g fill="none" strokeWidth="7"><rect x="15" y="15" width="32" height="32" rx="7" stroke="#5fd3ee"></rect><rect x="93" y="21" width="32" height="32" rx="7" stroke="#7c5cff"></rect><rect x="19" y="93" width="32" height="32" rx="7" stroke="#8a5cff"></rect></g>
          </svg>

          <svg viewBox="0 0 140 140" role="img" aria-label="Connect3 logo" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "overflow": "visible", "transform": "translateZ(20px)"}}>
            <defs>
              <linearGradient id="c3l" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#5fd3ee"></stop><stop offset="100%" stopColor="#8a5cff"></stop></linearGradient>
              <filter id="c3-liq" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
                <feTurbulence type="turbulence" baseFrequency="0.028" numOctaves="2" seed="3" result="t">
                  <animate attributeName="baseFrequency" values="0.028;0.04;0.028" dur="7s" repeatCount="indefinite"></animate>
                </feTurbulence>
                <feDisplacementMap ref={dispRef} in="SourceGraphic" in2="t" scale={dispScale} xChannelSelector="R" yChannelSelector="G"></feDisplacementMap>
                <feGaussianBlur stdDeviation="1.4" result="b"></feGaussianBlur>
                <feMerge><feMergeNode in="b"></feMergeNode><feMergeNode></feMergeNode></feMerge>
              </filter>
              <clipPath id="c3-cp1"><rect x="15" y="15" width="32" height="32" rx="7"></rect></clipPath>
              <clipPath id="c3-cp2"><rect x="93" y="21" width="32" height="32" rx="7"></rect></clipPath>
              <clipPath id="c3-cp3"><rect x="19" y="93" width="32" height="32" rx="7"></rect></clipPath>
              <linearGradient id="c3-spec1" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
                <stop offset="0" stopColor="#4a2fd0"></stop><stop offset=".3" stopColor="#7c5cff"></stop><stop offset=".5" stopColor="#3d8fa8"></stop><stop offset=".66" stopColor="#c9e6f2"></stop><stop offset=".82" stopColor="#5fb3c9"></stop><stop offset="1" stopColor="#4a2fd0"></stop>
                <animateTransform attributeName="gradientTransform" type="rotate" from="0 .5 .5" to="360 .5 .5" dur="14s" repeatCount="indefinite"></animateTransform>
              </linearGradient>
              <linearGradient id="c3-specB" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
                <stop offset="0" stopColor="#3d8fa8"></stop><stop offset=".25" stopColor="#5fb3c9"></stop><stop offset=".45" stopColor="#c9e6f2"></stop><stop offset=".62" stopColor="#5b3fd6"></stop><stop offset=".8" stopColor="#2a6f86"></stop><stop offset="1" stopColor="#3d8fa8"></stop>
                <animateTransform attributeName="gradientTransform" type="rotate" from="120 .5 .5" to="480 .5 .5" dur="11s" repeatCount="indefinite"></animateTransform>
              </linearGradient>
              <linearGradient id="c3-specC" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
                <stop offset="0" stopColor="#5b3fd6"></stop><stop offset=".25" stopColor="#3d8fa8"></stop><stop offset=".45" stopColor="#c9e6f2"></stop><stop offset=".65" stopColor="#5fb3c9"></stop><stop offset=".82" stopColor="#7c5cff"></stop><stop offset="1" stopColor="#5b3fd6"></stop>
                <animateTransform attributeName="gradientTransform" type="rotate" from="240 .5 .5" to="600 .5 .5" dur="17s" repeatCount="indefinite"></animateTransform>
              </linearGradient>
              <linearGradient id="c3-spec2" x1="1" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
                <stop offset="0" stopColor="#ffe45c" stopOpacity="0"></stop><stop offset=".35" stopColor="#ff7a3c" stopOpacity=".9"></stop><stop offset=".5" stopColor="#8a5cff" stopOpacity=".9"></stop><stop offset=".65" stopColor="#5fd3ee" stopOpacity=".9"></stop><stop offset="1" stopColor="#3cff9a" stopOpacity="0"></stop>
                <animateTransform attributeName="gradientTransform" type="rotate" from="360 .5 .5" to="0 .5 .5" dur="9s" repeatCount="indefinite"></animateTransform>
              </linearGradient>
              <linearGradient id="c3-caustic" x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
                <stop offset="0" stopColor="#fff" stopOpacity="0"></stop><stop offset=".47" stopColor="#fff" stopOpacity="0"></stop><stop offset=".5" stopColor="#fff" stopOpacity=".85"></stop><stop offset=".53" stopColor="#fff" stopOpacity="0"></stop><stop offset="1" stopColor="#fff" stopOpacity="0"></stop>
                <animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1 0" dur="3.6s" repeatCount="indefinite"></animateTransform>
              </linearGradient>
              <linearGradient id="c3-bevel" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
                <stop offset="0" stopColor="#ffffff"></stop><stop offset=".3" stopColor="#9fb4d6"></stop><stop offset=".5" stopColor="#ffffff"></stop><stop offset=".7" stopColor="#6f7fa6"></stop><stop offset="1" stopColor="#e6f0ff"></stop>
              </linearGradient>
              <radialGradient id="c3-shine" cx=".3" cy=".25" r=".7" gradientUnits="objectBoundingBox">
                <stop offset="0" stopColor="#fff" stopOpacity=".95"></stop><stop offset=".25" stopColor="#fff" stopOpacity=".35"></stop><stop offset="1" stopColor="#fff" stopOpacity="0"></stop>
              </radialGradient>
              <filter id="c3-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4"></feGaussianBlur></filter>
              <filter id="c3-glass" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="sh"></feGaussianBlur>
                <feFlood floodColor="#7c5cff" floodOpacity=".55"></feFlood>
                <feComposite in2="sh" operator="in" result="glow"></feComposite>
                <feMerge><feMergeNode in="glow"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
              </filter>
              <filter id="c3-nodeglow" x="-200%" y="-200%" width="500%" height="500%">
                <feGaussianBlur stdDeviation="2.2" result="b"></feGaussianBlur>
                <feColorMatrix in="b" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 2.2 0" result="g"></feColorMatrix>
                <feMerge><feMergeNode in="g"></feMergeNode><feMergeNode in="SourceGraphic"></feMergeNode></feMerge>
              </filter>
            </defs>

            <g filter="url(#c3-liq)" stroke="url(#c3l)" fill="none" strokeLinecap="round">
              <g opacity=".45" strokeWidth="2.5"><line x1="31" y1="31" x2="109" y2="37"></line><line x1="31" y1="31" x2="35" y2="109"></line><line x1="109" y1="37" x2="35" y2="109"></line></g>
              <g strokeWidth="2.5" strokeDasharray="10 14" style={{"animation": "c3-flow 2.4s linear infinite"}}><line x1="31" y1="31" x2="109" y2="37"></line><line x1="35" y1="109" x2="31" y2="31"></line><line x1="109" y1="37" x2="35" y2="109"></line></g>
            </g>

            <g filter="url(#c3-nodeglow)">
              <circle r="1.8" fill="#5fd3ee"><animateMotion dur="5s" repeatCount="indefinite" path="M31 31 L109 37 L35 109 Z"></animateMotion></circle>
              <circle r="1.8" fill="#8a5cff"><animateMotion dur="5s" begin="-1.66s" repeatCount="indefinite" path="M31 31 L109 37 L35 109 Z"></animateMotion></circle>
              <circle r="1.8" fill="#eaffff"><animateMotion dur="5s" begin="-3.33s" repeatCount="indefinite" path="M31 31 L109 37 L35 109 Z"></animateMotion></circle>
            </g>

            <g filter="url(#c3-glass)">
              <g style={{"transformOrigin": "31px 31px", "animation": "c3-float 4s ease-in-out infinite"}}>
                <rect x="15" y="15" width="32" height="32" rx="7" fill="url(#c3-spec1)"></rect>
                <g clipPath="url(#c3-cp1)" style={{"mixBlendMode": "screen"}}>
                  <rect x="15" y="15" width="32" height="32" fill="url(#c3-spec2)"></rect>
                  <rect x="15" y="15" width="32" height="32" fill="url(#c3-caustic)" filter="url(#c3-soft)"></rect>
                  <path d="M15 47 L47 15 L47 25 L25 47 Z" fill="#fff" opacity=".18"></path>
                  <path d="M15 15 L47 47" stroke="#fff" strokeOpacity=".5" strokeWidth=".8"></path>
                  <rect x="15" y="15" width="32" height="32" fill="url(#c3-shine)"></rect>
                </g>
                <rect x="15" y="15" width="32" height="32" rx="7" fill="none" stroke="url(#c3-bevel)" strokeWidth="2.6"></rect>
                <rect x="16.3" y="16.3" width="29.4" height="29.4" rx="5.8" fill="none" stroke="#04060f" strokeOpacity=".45" strokeWidth=".6"></rect>
              </g>
              <g style={{"transformOrigin": "109px 37px", "animation": "c3-float 4s ease-in-out .8s infinite"}}>
                <rect x="93" y="21" width="32" height="32" rx="7" fill="url(#c3-specB)"></rect>
                <g clipPath="url(#c3-cp2)" style={{"mixBlendMode": "screen"}}>
                  <rect x="93" y="21" width="32" height="32" fill="url(#c3-spec2)"></rect>
                  <rect x="93" y="21" width="32" height="32" fill="url(#c3-caustic)" filter="url(#c3-soft)"></rect>
                  <path d="M93 53 L125 21 L125 31 L103 53 Z" fill="#fff" opacity=".18"></path>
                  <path d="M93 21 L125 53" stroke="#fff" strokeOpacity=".5" strokeWidth=".8"></path>
                  <rect x="93" y="21" width="32" height="32" fill="url(#c3-shine)"></rect>
                </g>
                <rect x="93" y="21" width="32" height="32" rx="7" fill="none" stroke="url(#c3-bevel)" strokeWidth="2.6"></rect>
                <rect x="94.3" y="22.3" width="29.4" height="29.4" rx="5.8" fill="none" stroke="#04060f" strokeOpacity=".45" strokeWidth=".6"></rect>
              </g>
              <g style={{"transformOrigin": "35px 109px", "animation": "c3-float 4s ease-in-out 1.6s infinite"}}>
                <rect x="19" y="93" width="32" height="32" rx="7" fill="url(#c3-specC)"></rect>
                <g clipPath="url(#c3-cp3)" style={{"mixBlendMode": "screen"}}>
                  <rect x="19" y="93" width="32" height="32" fill="url(#c3-spec2)"></rect>
                  <rect x="19" y="93" width="32" height="32" fill="url(#c3-caustic)" filter="url(#c3-soft)"></rect>
                  <path d="M19 125 L51 93 L51 103 L29 125 Z" fill="#fff" opacity=".18"></path>
                  <path d="M19 93 L51 125" stroke="#fff" strokeOpacity=".5" strokeWidth=".8"></path>
                  <rect x="19" y="93" width="32" height="32" fill="url(#c3-shine)"></rect>
                </g>
                <rect x="19" y="93" width="32" height="32" rx="7" fill="none" stroke="url(#c3-bevel)" strokeWidth="2.6"></rect>
                <rect x="20.3" y="94.3" width="29.4" height="29.4" rx="5.8" fill="none" stroke="#04060f" strokeOpacity=".45" strokeWidth=".6"></rect>
              </g>
            </g>

            <g filter="url(#c3-nodeglow)" fill="#eaffff">
              <circle cx="70" cy="34" r="5.2" style={{"transformOrigin": "70px 34px", "animation": "c3-node 2.6s ease-in-out .65s infinite"}}></circle>
              <circle cx="33" cy="70" r="5.2" style={{"transformOrigin": "33px 70px", "animation": "c3-node 2.6s ease-in-out infinite"}}></circle>
              <circle cx="72" cy="73" r="5.2" style={{"transformOrigin": "72px 73px", "animation": "c3-node 2.6s ease-in-out 1.3s infinite"}}></circle>
            </g>
          </svg>

          <svg viewBox="0 0 140 140" aria-hidden="true" style={{"position": "absolute", "inset": "0", "width": "100%", "height": "100%", "overflow": "visible", "transform": "translateZ(80px)", "opacity": ".45", "mixBlendMode": "screen", "filter": "url(#c3-text-rgb) blur(.6px)", "pointerEvents": "none"}}>
            <g fill="none" stroke="#eaffff" strokeWidth="1.2"><rect x="15" y="15" width="32" height="32" rx="7"></rect><rect x="93" y="21" width="32" height="32" rx="7"></rect><rect x="19" y="93" width="32" height="32" rx="7"></rect></g>
          </svg>
        </div>
      </div>
    </div>

    <h1 style={{"position": "relative", "margin": "calc(var(--L) * .05 + var(--G)) .03em 0 0", "fontFamily": "'Unbounded',sans-serif", "fontWeight": "800", "fontSize": "var(--W)", "lineHeight": "1", "letterSpacing": "-.03em", "whiteSpace": "nowrap", "opacity": "0", "animation": wordmarkAnim}}>
      <span aria-hidden="true" style={{"position": "absolute", "inset": "0", "color": "#5fd3ee", "mixBlendMode": "screen", "animation": "c3-glitch 7s steps(1) infinite", "pointerEvents": "none", "filter": "url(#c3-text-rgb)"}}>CONNECT3</span>
      <span style={{"display": "inline-block", "padding": ".08em .12em .12em .12em", "margin": "-.08em -.12em -.12em -.12em", "background": "conic-gradient(from var(--c3a) at 30% 50%,#eaffff,#5fd3ee 18%,#7c5cff 42%,#eaffff 55%,#8a5cff 78%,#eaffff)", "WebkitBackgroundClip": "text", "backgroundClip": "text", "color": "transparent", "WebkitTextFillColor": "transparent", "animation": "c3-spin 9s linear infinite", "filter": "drop-shadow(0 0 28px rgba(124,92,255,.45))"}}>CONNECT3</span>
      <span aria-hidden="true" style={{"position": "absolute", "inset": "0", "color": "#8a5cff", "mixBlendMode": "screen", "animation": "c3-glitch 7s steps(1) 3.4s infinite reverse", "pointerEvents": "none"}}>CONNECT3</span>
    </h1>
  </div>

  {showCue && (
    <div aria-hidden="true" style={{"position": "absolute", "left": "50%", "bottom": "28px", "zIndex": "6", "width": "1px", "height": "56px", "opacity": "0", "animation": "c3in-fade 1.2s ease-out 4.6s both"}}>
      <div style={{"width": "100%", "height": "100%", "background": "linear-gradient(#5fd3ee,#8a5cff)", "animation": "c3-cue 2.4s cubic-bezier(.7,0,.3,1) infinite"}}></div>
    </div>
  )}

  <div aria-hidden="true" style={{"position": "absolute", "inset": "0", "zIndex": "7", "pointerEvents": "none", "background": "repeating-linear-gradient(0deg,rgba(255,255,255,.028) 0 1px,transparent 1px 3px)", "mixBlendMode": "overlay"}}></div>
  <div aria-hidden="true" style={{"position": "absolute", "left": "0", "right": "0", "top": "0", "height": "14vh", "zIndex": "7", "pointerEvents": "none", "background": "linear-gradient(transparent,rgba(95,211,238,.07),transparent)", "animation": "c3-scan 9s linear infinite", "mixBlendMode": "screen"}}></div>
  <div aria-hidden="true" style={{"position": "absolute", "inset": "0", "zIndex": "8", "pointerEvents": "none", "opacity": ".07", "mixBlendMode": "overlay", "backgroundImage": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' base%46requency='.9' num%4fctaves='3' stitch%54iles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"}}></div>
  <div aria-hidden="true" style={{"position": "absolute", "inset": "0", "zIndex": "8", "pointerEvents": "none", "boxShadow": "inset 0 0 180px 40px #04060f"}}></div>

  <div ref={pulseRef} aria-hidden="true" style={{"position": "absolute", "inset": "0", "zIndex": "9", "pointerEvents": "none"}}></div>
</div>
    )
  }
}
