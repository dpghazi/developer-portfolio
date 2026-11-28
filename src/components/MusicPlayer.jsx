import { useEffect, useRef, useState } from 'react';

const YOUTUBE_VIDEO_ID = 'gmgz6KmPM2E';

// Simulated electronic tempo (~124 BPM = 484ms per beat) for Shazam-style beat accents
// since cross-origin YouTube iframes block direct Web Audio frequency analysis.
const BEAT_INTERVAL_MS = 484;

function WhirlwindIcon({ spinning }) {
  return (
    <svg
      className={`whirlwind-svg ${spinning ? 'whirlwind-svg--spin' : ''}`}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer arm */}
      <path
        d="M24 6 C36 6 42 14 40 24 C38 34 28 38 20 34"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      />
      {/* Middle arm */}
      <path
        d="M24 11 C33 11 38 18 36 24 C34 31 25 34 18 30"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      />
      {/* Inner arm */}
      <path
        d="M24 16 C30 16 34 21 32 26 C30 31 23 33 18 29"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      {/* Tight inner spiral */}
      <path
        d="M24 20 C27 20 29 23 28 26 C27 29 23 30 21 27"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
      {/* Center dot */}
      <circle cx="24" cy="24" r="2.2" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [beatPhase, setBeatPhase] = useState(0);
  const iframeRef = useRef(null);
  const playerRef = useRef(null);

  useEffect(() => {
    if (window.YT && window.YT.Player) {
      setLoaded(true);
      return;
    }
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
    window.onYouTubeIframeAPIReady = () => setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded || playerRef.current) return;
    playerRef.current = new window.YT.Player(iframeRef.current, {
      videoId: YOUTUBE_VIDEO_ID,
      playerVars: {
        autoplay: 0,
        controls: 0,
        loop: 1,
        playlist: YOUTUBE_VIDEO_ID,
        modestbranding: 1,
        rel: 0,
        playsinline: 1,
      },
      events: {
        onStateChange: (e) => setPlaying(e.data === 1),
      },
    });
  }, [loaded]);

  useEffect(() => {
    if (!playing) {
      setBeatPhase(0);
      return;
    }
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const interval = setInterval(() => {
      setBeatPhase((prev) => (prev + 1) % 4);
    }, BEAT_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [playing]);

  const toggle = () => {
    if (!playerRef.current) return;
    playing ? playerRef.current.pauseVideo() : playerRef.current.playVideo();
  };

  const beatClass = playing
    ? beatPhase === 0
      ? 'music-btn--kick'
      : beatPhase === 2
        ? 'music-btn--snare'
        : 'music-btn--groove'
    : '';

  return (
    <div className="music-player" aria-label="Background music player">
      <div ref={iframeRef} className="music-iframe-host" aria-hidden="true" />

      <button
        type="button"
        className={`music-btn ${playing ? 'music-btn--playing' : ''} ${beatClass}`}
        onClick={toggle}
        aria-label={playing ? 'Pause background music' : 'Play background music'}
        title={playing ? 'Pause music' : 'Play music'}
      >
        {playing && (
          <>
            <span className="whirl-halo" aria-hidden="true" />
            <span className="whirl-ring whirl-ring--1" aria-hidden="true" />
            <span className="whirl-ring whirl-ring--2" aria-hidden="true" />
            <span className="whirl-ring whirl-ring--3" aria-hidden="true" />
            <span className="whirl-ring whirl-ring--4" aria-hidden="true" />
          </>
        )}
        <WhirlwindIcon spinning={playing} />
      </button>
    </div>
  );
}
