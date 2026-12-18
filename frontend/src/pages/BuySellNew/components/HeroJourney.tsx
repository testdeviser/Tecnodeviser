import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";

/** The four steps one ad takes through the product, shown above the plan card. */
const STEPS = [
  { label: "Post", text: "A seller posts an air fryer from the Android or iOS app." },
  { label: "Approve", text: "You check the ad and approve it in the admin panel." },
  { label: "Goes live", text: "It goes live on the customer website straight away." },
  { label: "Chat & pay", text: "A buyer chats with the seller in the app and pays." },
];

// the scene is drawn at this size, then scaled to fit its column
const STAGE_W = 520;
const STAGE_H = 172;
const MAX_SCALE = 1.1;

// where the ad card sits at each step, in scene pixels (its centre)
const SPOTS = [
  { x: 39, y: 74 },
  { x: 203, y: 66 },
  { x: 377, y: 92 },
  { x: 481, y: 38 },
];

const HeroJourney = () => {
  const rootRef = useRef<HTMLElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const seekRef = useRef<gsap.core.Tween | null>(null);
  const userPaused = useRef(false);
  const visible = useRef(false);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  const apply = () => {
    const tl = tlRef.current;
    if (!tl) return;
    if (!userPaused.current && visible.current) tl.play();
    else tl.pause();
  };

  useEffect(() => {
    const root = rootRef.current;
    const fit = fitRef.current;
    const stage = stageRef.current;
    if (!root || !fit || !stage) return;

    // scale the fixed-size scene to its column
    const resize = () => {
      const scale = Math.min(MAX_SCALE, fit.clientWidth / STAGE_W);
      stage.style.transform = `translateX(-50%) scale(${scale})`;
      fit.style.height = `${STAGE_H * scale}px`;
    };
    resize();
    const sizer = new ResizeObserver(resize);
    sizer.observe(fit);

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(stage);
      const card = q(".hj-card");
      const hidden = [q(".hj-toast"), q(".hj-ok"), q(".hj-live"), q(".hj-b"), q(".hj-paid")];

      const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 0.4, defaults: { ease: "power2.out" } });
      // 1 · the seller posts the ad
      tl.addLabel("s0")
        .call(() => setStep(0))
        .set(card, { x: SPOTS[0].x, y: SPOTS[0].y, xPercent: -50, yPercent: -50, scale: 0, autoAlpha: 0 })
        .set(hidden, { autoAlpha: 0, y: 5 })
        .set(q(".hj-approve"), { autoAlpha: 1, scale: 1 })
        .to(q(".hj-post"), { scale: 0.86, duration: 0.14, yoyo: true, repeat: 1 }, 0.35)
        .to(card, { scale: 1, autoAlpha: 1, duration: 0.5, ease: "back.out(2)" })
        .to(q(".hj-toast"), { autoAlpha: 1, y: 0, duration: 0.3 }, "<0.15")
        // 2 · you approve it
        .addLabel("s1", "+=1.3")
        .call(() => setStep(1), [], "s1")
        .to(q(".hj-toast"), { autoAlpha: 0, duration: 0.2 }, "s1")
        .to(card, { keyframes: { x: [SPOTS[0].x, 120, SPOTS[1].x], y: [SPOTS[0].y, 24, SPOTS[1].y] }, duration: 0.9, ease: "power1.inOut" }, "s1")
        .to(q(".hj-approve"), { scale: 0.86, duration: 0.14, yoyo: true, repeat: 1 }, ">0.25")
        .to(q(".hj-approve"), { autoAlpha: 0, duration: 0.15 })
        .fromTo(q(".hj-ok"), { autoAlpha: 0, scale: 0.6, y: 0 }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "back.out(2.5)" })
        // 3 · it goes live on the website
        .addLabel("s2", "+=1.2")
        .call(() => setStep(2), [], "s2")
        .to(card, { keyframes: { x: [SPOTS[1].x, 300, SPOTS[2].x], y: [SPOTS[1].y, 20, SPOTS[2].y] }, duration: 0.9, ease: "power1.inOut" }, "s2")
        .to(q(".hj-live"), { autoAlpha: 1, y: 0, duration: 0.35 }, ">-0.05")
        // 4 · a buyer chats and pays
        .addLabel("s3", "+=1.2")
        .call(() => setStep(3), [], "s3")
        .to(card, { x: SPOTS[3].x, y: SPOTS[3].y, scale: 0.9, duration: 0.8, ease: "power2.inOut" }, "s3")
        .to(q(".hj-b"), { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.55 }, ">0.1")
        .to(q(".hj-paid"), { autoAlpha: 1, y: 0, duration: 0.35, ease: "back.out(2)" }, ">0.3")
        .to({}, { duration: 1.8 });
      tlRef.current = tl;
    }, stage);

    // still for people who prefer less motion: the whole journey, finished
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced && tlRef.current) {
      userPaused.current = true;
      setPlaying(false);
      tlRef.current.seek(tlRef.current.duration() - 0.01, true);
      setStep(3);
    }

    // run only while the scene is on screen
    const watcher = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting && document.visibilityState === "visible";
      apply();
    });
    watcher.observe(root);
    const onVisibility = () => {
      visible.current = document.visibilityState === "visible" && visible.current;
      apply();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      sizer.disconnect();
      watcher.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      seekRef.current?.kill();
      ctx.revert();
      tlRef.current = null;
    };
  }, []);

  /** Jump to a step, play just that step, then wait there. */
  const goTo = (index: number) => {
    const tl = tlRef.current;
    if (!tl) return;
    userPaused.current = true;
    setPlaying(false);
    seekRef.current?.kill();
    tl.pause().seek(`s${index}`, true);
    setStep(index);
    const end = index < STEPS.length - 1 ? tl.labels[`s${index + 1}`] - 0.01 : tl.duration() - 0.01;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) tl.seek(end, true);
    else seekRef.current = tl.tweenTo(end);
  };

  const toggle = () => {
    const tl = tlRef.current;
    if (!tl) return;
    seekRef.current?.kill();
    userPaused.current = playing;
    setPlaying(!playing);
    apply();
  };

  return (
    <figure className="hs-visual hj glass" ref={rootRef} aria-labelledby="hjTitle" data-pf>
      <div className="hj-head">
        <span className="hj-title" id="hjTitle">One ad · Four parts · Always in sync</span>
        <button type="button" className="hj-play" onClick={toggle} aria-label={playing ? "Pause the animation" : "Play the animation"}>
          {playing ? (
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.2-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5z" /></svg>
          )}
        </button>
      </div>

      <ol className="hj-steps" style={{ "--hj-done": step / (STEPS.length - 1) } as CSSProperties}>
        {STEPS.map(({ label }, index) => (
          <li key={label}>
            <button type="button" className={index === step ? "is-on" : index < step ? "is-done" : ""} aria-current={index === step ? "step" : undefined} onClick={() => goTo(index)}>
              <i>{index + 1}</i>{label}
            </button>
          </li>
        ))}
      </ol>

      <div className="hj-fit" ref={fitRef}>
        <div className="hj-stage" ref={stageRef} aria-hidden="true">
          <div className="hj-dev hj-phone hj-seller">
            <img src="/buysell/screens/app-results.webp" alt="" decoding="async" />
            <span className="hj-post">+ Post ad</span>
          </div>
          <span className="hj-toast"><i>✓</i>Ad posted</span>

          <div className="hj-dev hj-laptop">
            <div className="hj-lid">
              <img src="/buysell/screens/admin-ads-listing.webp" alt="" decoding="async" />
              <span className="hj-approve">Approve</span>
              <span className="hj-ok">✓ Approved</span>
            </div>
            <div className="hj-base"></div>
          </div>

          <div className="hj-dev hj-browser">
            <div className="hj-bar"><i></i><i></i><i></i></div>
            <img src="/buysell/img/web-home.webp" alt="" decoding="async" />
            <span className="hj-live"><i></i>Live now</span>
          </div>

          <div className="hj-dev hj-phone hj-buyer">
            <div className="hj-chat">
              <span className="hj-chat-head"><i>R</i>Rahul · Seller</span>
              <span className="hj-b">Is it still available?</span>
              <span className="hj-b hj-me">Yes! Pick it up today 👍</span>
              <span className="hj-b">Great, paying now.</span>
              <span className="hj-paid">✓ Payment received</span>
              <span className="hj-chat-input">Message…</span>
            </div>
          </div>

          <div className="hj-card">
            <img src="/buysell/screens/thumb-air-fryer.webp" alt="" decoding="async" />
            <span><b>Air fryer</b><small>₹4,899</small></span>
          </div>
        </div>
      </div>

      <figcaption className="hj-cap" aria-live="polite">{STEPS[step].text}</figcaption>
    </figure>
  );
};

export default HeroJourney;
