"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { GearIcon, ShieldIcon, ClockIcon, UsersIcon, ArrowRightIcon } from "./icons";

const POSTER = "/videos/combine-harvest-poster.jpg";
const VIDEO = "/videos/combine-harvest.mp4"; // 1920x1080 — desktop
const VIDEO_MOBILE = "/videos/combine-harvest-mobile.mp4"; // 1280x720, lighter — phones/tablets
const MEDIA_ALT = "Aerial view of a combine harvester harvesting a wheat field";

// Exact palette from the brief.
const CHARCOAL = "#201E1B";
const BODY = "#41413D";
const COPPER_DEEP = "#9C431C";
const COPPER_BTN = "#A64C22";

const trustPoints = [
  { icon: ClockIcon, label: `Since ${siteConfig.since}` },
  { icon: UsersIcon, label: `${siteConfig.repeatClients} Repeat Clients` },
  { icon: GearIcon, label: "Precision Engineering" },
  { icon: ShieldIcon, label: "Made in India" },
];

/**
 * Homepage hero with scroll-scrubbed combine video.
 *
 * Desktop (≥1024px): the approved design — full-bleed video behind the nav
 * with a frosted ivory text panel on the LEFT; pinned + scrubbed, releases to
 * the Stats bar, reverses on scroll-up. Unchanged.
 *
 * Phone / tablet (<1024px, motion, tall enough): the video is a clean full-width
 * area directly below the nav with NOTHING over it (the complete combine and
 * header stay visible); that video area is pinned while scroll scrubs the clip,
 * then releases so the separate warm off-white text section below scrolls into
 * view. Uses a lighter 540p variant for smoother mobile scrubbing.
 *
 * Reduced-motion / video failure / very short viewports (landscape phones) /
 * no-JS: a stacked static poster with the content below, in normal flow — the
 * server-render default, so the full copy is always present.
 */
export function HeroSection() {
  const [enhance, setEnhance] = useState(false); // mounted + motion allowed
  const [isLg, setIsLg] = useState(false); // desktop-overlay vs mobile-banner layout
  const [short, setShort] = useState(false); // viewport too short to pin cleanly
  const [failed, setFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false); // first frame decoded
  const [scrolled, setScrolled] = useState(false); // user has scrolled at least once
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const active = enhance && !failed && !short;

  useEffect(() => {
    const lg = window.matchMedia("(min-width: 1024px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sv = window.matchMedia("(max-height: 559px)"); // landscape phones
    const sync = () => {
      setIsLg(lg.matches);
      setEnhance(!rm.matches);
      setShort(sv.matches);
    };
    sync();
    lg.addEventListener("change", sync);
    rm.addEventListener("change", sync);
    sv.addEventListener("change", sync);
    return () => {
      lg.removeEventListener("change", sync);
      rm.removeEventListener("change", sync);
      sv.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const video = videoRef.current;
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!video || !track || !sticky) return;

    video.muted = true;
    video.setAttribute("webkit-playsinline", "true");

    // Lazily start the heavy video download + decode priming only once the user
    // begins scrolling — the scrub is the only thing that needs the clip. This
    // stops a multi-MB fetch from starving the hero poster/content at load, so
    // the page paints fast; `preload="metadata"` still gives us the duration.
    // (play()/pause() also unlocks frame-accurate currentTime seeking on iOS.)
    let primeStarted = false;
    const primeVideo = () => {
      if (primeStarted) return;
      primeStarted = true;
      const p = video.play();
      if (p && typeof p.then === "function") {
        p.then(() => video.pause()).catch(() => {});
      } else {
        video.pause();
      }
    };

    let raf = 0;
    let running = false; // rAF loop currently scheduled
    let visible = false; // track is on (or near) screen
    let eased = -1; // last currentTime we eased to (-1 = not yet synced)
    let lastSeek = -1; // last currentTime we actually asked the decoder to seek to

    // Scroll position → target time in the clip. Null until duration is known.
    const targetTime = () => {
      const rect = track.getBoundingClientRect();
      // travel = the pinned scroll distance, from stable layout heights so the
      // mobile toolbar collapsing/expanding doesn't make progress jump.
      const travel = Math.max(1, track.offsetHeight - sticky.offsetHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      // Finish the clip at 90% of the track, then hold the final frame for the
      // last 10% so the video is fully done before the hero releases.
      const scrubbed = Math.min(1, progress / 0.9);
      const d = video.duration;
      if (!d || Number.isNaN(d)) return null;
      return scrubbed * (d - 0.05);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const wake = () => {
      if (running || !visible) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };

    const loop = () => {
      const target = targetTime();
      if (target == null || video.readyState < 2) {
        // Not scrub-ready yet. Keep waiting a frame only if the clip is already
        // loading (first scroll happened); otherwise idle so a resting hero at
        // the top does no per-frame work until a scroll primes the video.
        if (primeStarted) raf = requestAnimationFrame(loop);
        else running = false;
        return;
      }
      if (eased < 0) eased = video.currentTime;
      const diff = target - eased;
      const settled = Math.abs(diff) <= 0.01;
      eased = settled ? target : eased + diff * 0.2; // light easing

      // Only issue a seek when the decoder is idle (never queue seeks faster
      // than it can satisfy them — the main cause of scrub stutter) AND when
      // the new frame differs enough to be worth decoding (~one frame step).
      if (!video.seeking && Math.abs(eased - lastSeek) >= 0.03) {
        lastSeek = eased;
        video.currentTime = eased;
      }

      // Keep ticking only while there is work left; otherwise go idle until the
      // next scroll wakes us — so a resting hero does zero seeking/CPU.
      if (!settled || video.seeking) {
        raf = requestAnimationFrame(loop);
      } else {
        running = false;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) wake();
        else stop();
      },
      { rootMargin: "200px" }
    );
    io.observe(track);

    const onScroll = () => {
      primeVideo(); // begin loading the clip on the first scroll, not at page load
      setScrolled(true); // reveal the video (fade the poster) once scrolling starts
      wake();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // Once the lazily-loaded clip is scrub-ready, sync it to the current scroll
    // position without waiting for another scroll event.
    const onReady = () => wake();
    video.addEventListener("loadeddata", onReady);

    return () => {
      stop();
      io.disconnect();
      video.removeEventListener("loadeddata", onReady);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [active, isLg]);

  // ── Text content (shared). `frosted` = glass panel (desktop overlay);
  //    otherwise the plain block used in the warm text section / fallback. ──
  const content = (frosted: boolean) => (
    <div
      className={
        frosted
          ? "w-full max-w-[560px] rounded-2xl bg-[#FAF7F1]/95 p-6 shadow-[0_24px_60px_-18px_rgba(32,30,27,0.55)] supports-[backdrop-filter]:bg-[#FAF7F1]/[0.88] supports-[backdrop-filter]:backdrop-blur-[12px] sm:p-8 lg:w-[44%]"
          : "w-full"
      }
    >
      <span className="label-mono block text-[11px]" style={{ color: COPPER_DEEP }}>
        {siteConfig.tagline}
      </span>

      <h1
        className="mt-3 font-heading text-[1.8rem] font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.6rem]"
        style={{ color: CHARCOAL }}
      >
        Precision Agricultural Machinery{" "}
        <span style={{ color: COPPER_DEEP }}>Components</span> Since{" "}
        {siteConfig.since}
        <span style={{ color: COPPER_DEEP }}>.</span>
      </h1>

      <span
        className="mt-4 block h-0.5 w-14 rounded-full"
        style={{ backgroundColor: COPPER_BTN }}
      />

      <p
        className="mt-4 max-w-lg text-[15px] leading-relaxed sm:text-base"
        style={{ color: BODY }}
      >
        Manufacturer of sprockets, pulleys, bearing housings, gears, shafts,
        hubs, flanges, bushes, sleeves and custom CNC components for combine
        harvesters and agricultural machinery — trusted by{" "}
        {siteConfig.repeatClients} repeat clients.
      </p>

      <ul className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2.5">
        {trustPoints.map(({ icon: I, label }, idx) => (
          <li key={label} className="flex items-center gap-3">
            {idx > 0 && (
              <span
                className="hidden h-4 w-px sm:block"
                style={{ backgroundColor: "rgba(32,30,27,0.18)" }}
                aria-hidden
              />
            )}
            <span
              className="flex items-center gap-2 text-[13px] font-medium"
              style={{ color: CHARCOAL }}
            >
              <I className="h-[17px] w-[17px]" style={{ color: COPPER_BTN }} />
              {label}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href="/contact"
          className="group inline-flex items-center justify-center gap-2 rounded-md px-7 py-3.5 font-heading text-[15px] font-medium tracking-tight text-white shadow-[0_10px_24px_-10px_rgba(166,76,34,0.75)] transition-all duration-300 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          style={{ backgroundColor: COPPER_BTN }}
        >
          Request a Quote
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        <Link
          href="/products"
          className="group inline-flex items-center justify-center gap-2 rounded-md px-7 py-3.5 font-heading text-[15px] font-medium tracking-tight transition-all duration-300 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
          style={{
            backgroundColor: "rgba(250,247,241,0.9)",
            color: CHARCOAL,
            boxShadow: "inset 0 0 0 1px rgba(32,30,27,0.18)",
          }}
        >
          View Products
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );

  // Shared video element props (ref/events/muted/inline).
  const videoCommon = {
    ref: videoRef,
    // No raw `poster` attribute: an optimized next/image poster is layered
    // behind each <video> instead, so the heavy raw JPG is never fetched and
    // the poster loads once (as WebP) rather than twice.
    muted: true,
    playsInline: true,
    // `metadata` (not `auto`) keeps the multi-MB clip from blocking the LCP;
    // the effect's play() prime kicks off the real load right after first paint.
    preload: "metadata" as const,
    "aria-label": MEDIA_ALT,
    onLoadedData: () => setVideoReady(true),
    onError: () => setFailed(true),
  };

  // Optimized poster (WebP via next/image) layered ON TOP of the <video>. It is
  // the LCP element — small and preloaded — and the poster IS video-frame-0, so
  // at rest it is identical to the video. It only fades out on the first scroll
  // (which is also when scrubbing starts), so with no interaction the small
  // poster — not the heavy video — stays the LCP. `alt=""` because it is
  // decorative; the <video> carries the aria-label.
  const posterLayer = (objectPosition: string) => (
    <Image
      src={POSTER}
      alt=""
      fill
      priority
      sizes="100vw"
      className={`pointer-events-none object-cover ${objectPosition} transition-opacity duration-500 ${
        scrolled && videoReady ? "opacity-0" : "opacity-100"
      }`}
    />
  );

  // ── Desktop overlay (≥1024px): full-bleed video + left frosted panel. ──
  if (active && isLg) {
    return (
      <div ref={trackRef} className="relative h-[185vh]">
        <div ref={stickyRef} className="sticky top-0 h-screen overflow-hidden">
          <section className="relative h-full w-full overflow-hidden bg-navy">
            <video
              {...videoCommon}
              src={VIDEO}
              className="absolute inset-0 h-full w-full object-cover [object-position:50%_50%]"
            />
            {posterLayer("[object-position:50%_50%]")}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/25 via-transparent to-transparent" />
            <div className="relative z-10 flex h-full items-center pt-20">
              <div className="container-x w-full">{content(true)}</div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // ── Phone / tablet: clean pinned video area, warm text section below. ──
  if (active && !isLg) {
    return (
      <>
        <div ref={trackRef} className="relative h-[180svh] bg-steel-light">
          {/* The sticky fills the viewport and the video fills it below the nav,
              so there is NO warm gap under the video while it is pinned. The
              text section that follows provides the clean ~32px transition. */}
          <div
            ref={stickyRef}
            className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-navy pt-20"
          >
            {/* video directly below the nav, full width, nothing over it */}
            <div className="relative w-full flex-1 overflow-hidden bg-navy">
              <video
                {...videoCommon}
                src={VIDEO_MOBILE}
                className="absolute inset-0 h-full w-full object-cover [object-position:64%_42%] sm:[object-position:56%_48%]"
              />
              {posterLayer("[object-position:64%_42%] sm:[object-position:56%_48%]")}
            </div>
          </div>
        </div>

        <section className="bg-steel-light pb-14 pt-8">
          <div className="container-x">{content(false)}</div>
        </section>
      </>
    );
  }

  // ── Stacked fallback (reduced-motion / video failure / short / SSR). ──
  return (
    <section className="bg-steel-light pt-20">
      <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9]">
        <Image
          src={POSTER}
          alt={MEDIA_ALT}
          fill
          priority
          sizes="100vw"
          className="object-cover [object-position:62%_50%]"
        />
      </div>
      <div className="container-x py-10 sm:py-12">{content(false)}</div>
    </section>
  );
}
