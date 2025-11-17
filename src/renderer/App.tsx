import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type CSSProperties,
} from 'react';
import { MemoryRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import backgroundVideo from '../../assets/background.mp4';
import './App.css';

function Scene({
  children,
  videoSrc = backgroundVideo,
  playbackRate = 1,
  dimBackground = false,
}: {
  children: ReactNode;
  videoSrc?: string;
  playbackRate?: number;
  dimBackground?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = playbackRate;
  }, [videoSrc, playbackRate]);

  return (
    <div className={`scene${dimBackground ? ' scene--dimmed' : ''}`}>
      <video
        ref={videoRef}
        className="background-video"
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className="page">{children}</div>
    </div>
  );
}

function Landing() {
  const navigate = useNavigate();

  const handlePortalClick = useCallback(() => {
    navigate('/signup');
  }, [navigate]);

  return (
    <Scene>
      <div className="welcome-card">
        <section className="intro-panel">
          <div className="brand-row">
            <div>
              <p className="eyebrow">ENTER</p>
              <h1 className="hero-wordmark">STATE OF MIND.</h1>
              <p className="lead">Take Back Your Time.</p>
            </div>
          </div>
          <button className="cta-button" onClick={handlePortalClick} title="Go to sign-up">
            Sign up
          </button>
          <p className="terms">
            By signing up, you agree to our Terms of Service and Privacy Policy.
          </p>
        </section>
      </div>
    </Scene>
  );
}

const TASK_SUGGESTIONS = [
  'I need to write an essay on health care',
  'I need to finish my university applications',
  'I need to apply to jobs',
];
const TYPING_SPEED = 70;
const DELETING_SPEED = 40;
const HOLD_DURATION = 1500;

function Signup() {
  const navigate = useNavigate();
  const maxTimeMinutes = 120;
  const [timeNeeded, setTimeNeeded] = useState(60);
  const [now, setNow] = useState(new Date());
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [typedPlaceholder, setTypedPlaceholder] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const sentence = TASK_SUGGESTIONS[placeholderIndex];
    if (!sentence) return undefined;

    let timeoutId: number;

    if (!isDeleting && typedPlaceholder === sentence) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), HOLD_DURATION);
    } else if (isDeleting && typedPlaceholder === '') {
      setIsDeleting(false);
      setPlaceholderIndex((prev) => (prev + 1) % TASK_SUGGESTIONS.length);
    } else {
      const nextLength = typedPlaceholder.length + (isDeleting ? -1 : 1);
      const nextText = sentence.slice(0, Math.max(0, nextLength));
      timeoutId = window.setTimeout(() => setTypedPlaceholder(nextText), isDeleting ? DELETING_SPEED : TYPING_SPEED);
    }

    return () => window.clearTimeout(timeoutId);
  }, [typedPlaceholder, isDeleting, placeholderIndex]);

  const taskPlaceholder = typedPlaceholder || ' ';

  useEffect(() => {
    const tick = () => setNow(new Date());
    const intervalId = window.setInterval(tick, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const formattedTime = useMemo(() => {
    const rawHours = now.getHours();
    const hours12 = rawHours % 12 || 12;
    const hours = hours12.toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return { hours, minutes };
  }, [now]);

  const formattedDate = useMemo(() => {
    const weekday = now.toLocaleDateString(undefined, { weekday: 'short' }).toUpperCase();
    const day = now.getDate().toString().padStart(2, '0');
    const month = now.toLocaleDateString(undefined, { month: 'short' }).toUpperCase();
    return { weekday, day, month };
  }, [now]);

  const formatTimeNeeded = (minutes: number) => {
    if (minutes === 0) return '0 Minutes';
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    const hourLabel =
      hours > 0 ? `${hours} ${hours === 1 ? 'Hour' : 'Hours'}` : '';
    const minuteLabel =
      remainingMinutes > 0
        ? `${remainingMinutes} ${remainingMinutes === 1 ? 'Minute' : 'Minutes'}`
        : '';
    return [hourLabel, minuteLabel].filter(Boolean).join(' ');
  };

  const sliderProgress = `${(timeNeeded / maxTimeMinutes) * 100}%`;
  const sliderStyle = {
    '--slider-progress': sliderProgress,
  } as CSSProperties;

  return (
    <Scene videoSrc={backgroundVideo} playbackRate={0.55} dimBackground>
      <button className="back-button" onClick={() => navigate('/')}>
        &larr;
      </button>
      <div className="som-layout">
        <section className="som-left">
          <div className="som-logo-lockup">
            <span className="som-logo-text">SOM</span>
            <span className="som-logo-dot">.</span>
          </div>
          <div className="task-card">
            <p className="task-card__prompt">What Would You Like To Accomplish?</p>
            <input
              className="task-card__input"
              type="text"
              placeholder={taskPlaceholder}
            />
            <div className="task-card__meta">
              <span>Time Needed</span>
              <span>{formatTimeNeeded(timeNeeded) || '0 Minutes'}</span>
            </div>
            <div className="task-card__slider-shell" style={sliderStyle}>
              <div className="task-card__slider-fill" />
              <input
                type="range"
                className="task-card__slider"
                min={0}
                max={maxTimeMinutes}
                step={5}
                value={timeNeeded}
                onChange={(event) => setTimeNeeded(Number(event.target.value))}
                aria-label="Time needed"
              />
            </div>
          </div>
        </section>
        <section className="stats-card">
          <div className="stats-clock">
            <div className="stats-clock-time">
              <span className="stats-clock-hour">{formattedTime.hours}</span>
              <span className="stats-clock-minute">{formattedTime.minutes}</span>
            </div>
            <div className="stats-clock-date">
              <span>{formattedDate.weekday}</span>
              <span>
                {formattedDate.day}, {formattedDate.month}
              </span>
            </div>
          </div>
          <div className="stats-divider" />
          <p className="stats-title">STATS</p>
          <div className="stats-grid">
            {['Time Saved', 'Time Saved', 'Focus', 'Consistency'].map((label) => (
              <div className="stats-badge" key={label}>
                <div className="stats-badge-circle" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Scene>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}


