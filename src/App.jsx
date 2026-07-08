import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Volume2,
  VolumeX,
  Sparkles,
  Calendar,
  Image as ImageIcon,
  Mail,
  CheckCircle2,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Lock
} from 'lucide-react';

function App() {
  const [isGiftOpened, setIsGiftOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'memories', or 'wish'
  const [loveLevel, setLoveLevel] = useState(50);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizAttempts, setQuizAttempts] = useState(0);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [petals, setPetals] = useState([]);
  const [hearts, setHearts] = useState([]);
  const [imgErrors, setImgErrors] = useState({});
  const [isAudioStarted, setIsAudioStarted] = useState(false);
  const [videoMuted, setVideoMuted] = useState(true);
  const [isLocked, setIsLocked] = useState(true);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [unlockSparkles, setUnlockSparkles] = useState([]);

  // Virtual Cake states
  const [micEnabled, setMicEnabled] = useState(false);
  const [isCandleBlown, setIsCandleBlown] = useState(false);
  const [confetti, setConfetti] = useState([]);

  // Fortune Cookie states
  const [cookieState, setCookieState] = useState('whole'); // 'whole', 'cracking', 'cracked'
  const [currentFortune, setCurrentFortune] = useState('');

  // Slideshow state
  const [slideIndex, setSlideIndex] = useState(0);

  const fortunesList = [
    "Your smile will make Aritra's day brighter today! ☀️",
    "A sweet surprise is coming your way very soon! 🎁",
    "The stars predict a lifetime of laughter and trips together with Aritra! ✈️",
    "You will eat delicious chocolates today (Aritra's treat!) 🍫",
    "A warm hug is waiting for you in the near future! 🤗",
    "You are the luckiest girl, and Aritra is the luckiest boy to have you! 💖",
    "A cozy movie night is in your stars! 🍿",
    "Your dreams are about to come true, step by step! ✨",
    "Aritra loves you 3000! ❤️",
    "The fortune says: You deserve all the happiness in the universe today! 🌌"
  ];

  const memoriesList = [
    {
      id: 1,
      title: "The Start of Us",
      desc: "That magical spark when I first saw you. The day my life changed for the better.",
      img: "/slideshow/IMG20250623190733.jpg",
      emoji: "✨",
      gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)"
    },
    {
      id: 2,
      title: "Your Sweet Laugh",
      desc: "The music that makes my heart skip a beat. Seeing you happy is my greatest joy.",
      img: "/slideshow/1750360954231.jpg",
      emoji: "🌸",
      gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)"
    },
    {
      id: 3,
      title: "Late Night Talks",
      desc: "Whispering secrets under the dim sky, sharing our deepest thoughts and dreams.",
      img: "/slideshow/IMG20251116182120.jpg",
      emoji: "📞",
      gradient: "linear-gradient(135deg, #faddb2 0%, #ffe3ec 100%)"
    },
    {
      id: 4,
      title: "First Walk Together",
      desc: "Holding your hand felt like coming home. The perfect warmth in the cool breeze.",
      img: "/slideshow/1000202725.png",
      emoji: "👫",
      gradient: "linear-gradient(135deg, #f6d365 0%, #fda085 100%)"
    },
    {
      id: 5,
      title: "Mirror Selfie Love",
      desc: "Looking at you looking back at me. Getting lost in your eyes, forever in love.",
      img: "/slideshow/IMG20250602092657~2.jpg",
      emoji: "👀",
      gradient: "linear-gradient(135deg, #cd9cf2 0%, #f6f3ff 100%)"
    },
    {
      id: 6,
      title: "Sweet Adventures",
      desc: "Every little journey we make together, exploring beautiful places side by side.",
      img: "/slideshow/IMG20251219170347~2.jpg",
      emoji: "✈️",
      gradient: "linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)"
    },
    {
      id: 7,
      title: "Cozy Outings",
      desc: "Fun mall hangouts, casual walks, and sharing buckets of laughter and joy.",
      img: "/slideshow/IMG20260117201017~3.jpg",
      emoji: "🍿",
      gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)"
    },
    {
      id: 8,
      title: "Your Warm Hugs & Kisses",
      desc: "The safest and most comforting place in the entire world. Pure affection.",
      img: "/slideshow/IMG20251208182238~2.jpg",
      emoji: "🤗",
      gradient: "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)"
    },
    {
      id: 9,
      title: "Festive Night Out",
      desc: "Dressed up for beautiful celebrations, sharing cold ice cream and warm smiles.",
      img: "/slideshow/17fa7107-8029-46a2-b0df-7babc68f7ac0-1_all_20963.jpg",
      emoji: "😂",
      gradient: "linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)"
    },
    {
      id: 10,
      title: "Cafe Dates",
      desc: "Sharing delicious drinks, finger food, and building a beautiful future conversation by conversation.",
      img: "/slideshow/IMG-20260612-WA0062.jpg",
      emoji: "☕",
      gradient: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)"
    },
    {
      id: 11,
      title: "Your Kind Heart",
      desc: "How selflessly you care, holding my hand and reassuring me through every step.",
      img: "/slideshow/IMG20251102213812.jpg",
      emoji: "😇",
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      id: 12,
      title: "Proudest Moment",
      desc: "Celebrating your achievements and holding your hand as you step into a bright future. So proud of you, my graduate! 🎓❤️",
      img: "/slideshow/graduation.jpg",
      emoji: "🎓",
      gradient: "linear-gradient(135deg, #ff758c 0%, #ff7eb3 100%)"
    }
  ];

  const introAudioRef = useRef(null);
  const videoRef = useRef(null);
  const birthdayAudioRef = useRef(null);
  const memoriesAudioRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const streamRef = useRef(null);

  // Generate particles when gift is opened
  useEffect(() => {
    if (isGiftOpened) {
      const newPetals = Array.from({ length: 25 }).map((_, i) => ({
        id: `p-${i}`,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 5 + Math.random() * 7,
        size: 12 + Math.random() * 18,
        rotate: Math.random() * 360,
      }));
      setPetals(newPetals);

      const newHearts = Array.from({ length: 18 }).map((_, i) => ({
        id: `h-${i}`,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 4 + Math.random() * 6,
        scale: 0.6 + Math.random() * 0.7,
      }));
      setHearts(newHearts);
    }
  }, [isGiftOpened]);

  const generateUnlockSparkles = () => {
    const colors = [
      '#ffe066', // Gold
      '#fff9db', // Light gold/white
      '#ff4d6d', // Bright Pink
      '#ff758c', // Pink
      '#ff8fa3', // Rose Pink
      '#e0aaff', // Lavender
      '#c77dff', // Light Purple
      '#ffeb3b', // Yellow
      '#ffffff'  // White sparkler
    ];
    const sparkles = Array.from({ length: 95 }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 80 + Math.random() * 420; // Expanded burst distance
      return {
        id: `us-${i}`,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 5 + Math.random() * 15,
        delay: Math.random() * 0.15,
        duration: 0.8 + Math.random() * 1.0,
        shape: Math.random() > 0.4 ? 'spark' : 'circle',
        rotate: Math.random() * 360,
      };
    });
    setUnlockSparkles(sparkles);
  };

  const playBurstSound = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();

      // Part 1: Low frequency thud (the pop/boom of the box opening)
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      oscGain.gain.setValueAtTime(0.8, ctx.currentTime);
      oscGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);

      // Part 2: White noise crackle (real sparkles sound)
      const bufferSize = ctx.sampleRate * 0.8;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noiseNode = ctx.createBufferSource();
      noiseNode.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1200;
      filter.Q.value = 1.2;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.4, ctx.currentTime);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7);

      noiseNode.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noiseNode.start();
      noiseNode.stop(ctx.currentTime + 0.85);

      // Part 3: Tiny individual sparkle pops
      for (let i = 0; i < 12; i++) {
        const popTime = ctx.currentTime + Math.random() * 0.55;
        const popOsc = ctx.createOscillator();
        const popGain = ctx.createGain();
        popOsc.type = 'triangle';
        popOsc.frequency.setValueAtTime(900 + Math.random() * 1800, popTime);
        popGain.gain.setValueAtTime(0.05, popTime);
        popGain.gain.exponentialRampToValueAtTime(0.001, popTime + 0.04);
        popOsc.connect(popGain);
        popGain.connect(ctx.destination);
        popOsc.start(popTime);
        popOsc.stop(popTime + 0.05);
      }
    } catch (e) {
      console.log("Audio synthesis failed:", e);
    }
  };

  const handleUnlock = (e) => {
    if (e) e.preventDefault();
    if (password === "24072000") {
      setIsUnlocking(true);
      generateUnlockSparkles();
      playBurstSound();

      // Immediately start the voice / background intro music (inside user click handler context)
      if (introAudioRef.current) {
        introAudioRef.current.play()
          .then(() => {
            setIsPlaying(true);
            setIsAudioStarted(true);
          })
          .catch(err => console.log("Intro audio play failed on unlock:", err));
      }
      // Also play/unmute the video (inside user click handler context)
      setVideoMuted(false);
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.play().catch(err => console.log("Video play failed on unlock:", err));
      }

      // Hide lock screen after sparkles burst animation plays out
      setTimeout(() => {
        setIsLocked(false);
        setIsUnlocking(false);
      }, 1200);
    } else {
      setPasswordError("Incorrect Password! Hint: A very special birthdate... 🎂");
      setPassword("");
      setTimeout(() => setPasswordError(""), 3000);
    }
  };

  const handleIntroStart = () => {
    if (isLocked || isGiftOpened || isAudioStarted) return;

    // Play intro background audio
    if (introAudioRef.current) {
      introAudioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          setIsAudioStarted(true);
        })
        .catch(err => console.log("Intro audio play failed:", err));
    }

    // Unmute and play the video
    setVideoMuted(false);
    if (videoRef.current) {
      videoRef.current.play().catch(err => console.log("Video play failed:", err));
    }
  };

  // Auto-play intro music and unmute video on first user interaction or load
  useEffect(() => {
    if (isLocked) return;

    const handleGesture = () => {
      handleIntroStart();
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('touchstart', handleGesture);
    };

    if (!isGiftOpened && !isAudioStarted) {
      window.addEventListener('click', handleGesture);
      window.addEventListener('touchstart', handleGesture);

      // Attempt autoplay immediately
      if (introAudioRef.current) {
        introAudioRef.current.play()
          .then(() => {
            setIsPlaying(true);
            setIsAudioStarted(true);
          })
          .catch(() => {
            // If background audio fails to autoplay, we will wait for click gesture
          });
      }
    }

    return () => {
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('touchstart', handleGesture);
    };
  }, [isGiftOpened, isAudioStarted, isLocked]);

  // Programmatic muted video autoplay fix (bypasses React JSX muted bug)
  useEffect(() => {
    if (isLocked) return;
    if (!isGiftOpened && videoRef.current) {
      videoRef.current.play().catch(err => {
        console.log("Muted autoplay blocked or pending interaction:", err);
      });
    }
  }, [isGiftOpened, isLocked]);

  // Sync music playback when tab changes
  useEffect(() => {
    if (!isGiftOpened || !isPlaying) return;

    if (activeTab === 'home' || activeTab === 'wish') {
      if (memoriesAudioRef.current) memoriesAudioRef.current.pause();
      if (birthdayAudioRef.current) {
        birthdayAudioRef.current.play().catch(err => console.log("Play error:", err));
      }
    } else {
      if (birthdayAudioRef.current) birthdayAudioRef.current.pause();
      if (memoriesAudioRef.current) {
        memoriesAudioRef.current.play().catch(err => console.log("Play error:", err));
      }
    }
  }, [activeTab, isGiftOpened, isPlaying]);


  // Clean up mic context on tab changes
  useEffect(() => {
    return () => {
      stopMic();
    };
  }, [activeTab]);

  // Auto-rotate memories slideshow (12 slides)
  useEffect(() => {
    if (activeTab !== 'memories') return;
    const interval = setInterval(() => {
      setSlideIndex(prev => (prev + 1) % 12);
    }, 4000);
    return () => clearInterval(interval);
  }, [activeTab]);

  // Handle music play/pause
  const toggleMusic = () => {
    const currentAudio = (activeTab === 'home' || activeTab === 'wish') ? birthdayAudioRef.current : memoriesAudioRef.current;
    if (!currentAudio) return;

    if (isPlaying) {
      currentAudio.pause();
      setIsPlaying(false);
    } else {
      currentAudio.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Audio play failed:", err));
    }
  };


  // Open gift box
  const handleOpenGift = () => {
    setIsGiftOpened(true);
    // Stop intro music
    if (introAudioRef.current) {
      introAudioRef.current.pause();
    }
    // Force music to play when gift is opened
    if ((activeTab === 'home' || activeTab === 'wish') && birthdayAudioRef.current) {
      birthdayAudioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Play on gift open failed:", err));
    } else if (activeTab === 'memories' && memoriesAudioRef.current) {
      memoriesAudioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.log("Play on gift open failed:", err));
    }
  };

  // Playful No button movement
  const handleNoHover = () => {
    const isMobile = window.innerWidth < 600;
    const maxX = isMobile ? 80 : 130;
    const maxY = isMobile ? 40 : 70;
    const randomX = (Math.random() - 0.5) * 2 * maxX;
    const randomY = (Math.random() - 0.5) * 2 * maxY;
    setNoButtonPosition({ x: randomX, y: randomY });
    setQuizAttempts(prev => prev + 1);
  };

  const getLoveMessage = (level) => {
    if (level === 0) return "A little bit?";
    if (level < 25) return "Quite a lot! 😊";
    if (level < 50) return "More than chocolate and coffee! 🍫☕";
    if (level < 75) return "To the top of the mountains! 🏔️❤️";
    if (level < 100) return "To the stars and beyond! ✨🌌";
    return "Infinite! To the moon and back, Saheli! ❤️🚀🎒";
  };

  // Image error fallback
  const handleImgError = (id) => {
    setImgErrors(prev => ({ ...prev, [id]: true }));
  };

  // Start Mic Listening
  const startMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      audioContextRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;
      setMicEnabled(true);

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      const checkVolume = () => {
        if (isCandleBlown) return;
        if (!analyserRef.current) return;

        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const average = sum / bufferLength;

        // Threshold for detecting blow sound
        if (average > 60) {
          handleBlowCandle();
        } else {
          requestAnimationFrame(checkVolume);
        }
      };

      requestAnimationFrame(checkVolume);
    } catch (err) {
      console.log("Microphone access denied or unsupported:", err);
      alert("Microphone permission blocked or not supported on this device. Simply click on the candle flame to blow it out! 🎂");
    }
  };

  // Stop Mic tracks
  const stopMic = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setMicEnabled(false);
  };

  // Blow out candle
  const handleBlowCandle = () => {
    setIsCandleBlown(true);
    stopMic();
    triggerConfettiShower();
  };

  // Confetti particles generator
  const triggerConfettiShower = () => {
    const newConfetti = Array.from({ length: 65 }).map((_, i) => ({
      id: `c-${i}`,
      left: 10 + Math.random() * 80,
      top: -20 - Math.random() * 20,
      delay: Math.random() * 2.5,
      duration: 3 + Math.random() * 3.5,
      color: ['#ff4d6d', '#ff8fa3', '#f5cc00', '#4facfe', '#00f2fe', '#f093fb'][Math.floor(Math.random() * 6)],
      size: 5 + Math.random() * 8,
      shape: Math.random() > 0.5 ? 'circle' : 'square',
      rotate: Math.random() * 360,
    }));
    setConfetti(newConfetti);
  };

  // Crack Cookie
  const crackCookie = () => {
    if (cookieState !== 'whole') return;
    setCookieState('cracking');

    // Pick a random fortune
    const randomIdx = Math.floor(Math.random() * fortunesList.length);
    setCurrentFortune(fortunesList[randomIdx]);

    setTimeout(() => {
      setCookieState('cracked');
    }, 600);
  };

  // Reset Cookie
  const resetCookie = () => {
    setCookieState('whole');
    setCurrentFortune('');
  };

  // Slideshow Navigation (12 items)
  const nextSlide = () => {
    setSlideIndex(prev => (prev + 1) % 12);
  };

  const prevSlide = () => {
    setSlideIndex(prev => (prev - 1 + 12) % 12);
  };

  const timelineEvents = [
    {
      date: "1st March 2016",
      title: "The Start of Us",
      desc: "The day my life changed for the better. The moment I saw you and realized how special you are."
    },
    {
      date: "22nd January 2017",
      title: "Our Favorite Date",
      desc: "Deep conversations, endless laughter, and sharing stories. The comfort of just being next to you."
    },
    {
      date: "27th April 2025",
      title: "Every Single Day",
      desc: "Supporting each other and holding hands in every ups and downs, sharing happiness and tears, cheering each other up, forgeting the past and building a beautiful future step by step."
    }
  ];

  return (
    <>
      {/* Background Audio Files */}
      <audio
        ref={introAudioRef}
        src="/happy-bday-saheli.mp3"
        onPlay={() => setIsPlaying(true)}
      />
      <audio
        ref={birthdayAudioRef}
        src="/happy-birthday.mp3"
        loop
        onPlay={() => setIsPlaying(true)}
      />
      <audio
        ref={memoriesAudioRef}
        src="/memories-song.mp3"
        loop
        onPlay={() => setIsPlaying(true)}
      />

      {isLocked ? (
        <div className="lock-screen-container">
          <div className={`lock-screen-card glass-panel ${isUnlocking ? 'unlocking' : ''}`}>
            <div className={`gift-box-wrapper ${isUnlocking ? 'bursting' : ''}`}>
              <div className="gift-box-bow" />
              <div className="gift-box-lid" />
              <div className="gift-box-body">
                <div className="gift-box-ribbon-v" />
                <div className="gift-box-ribbon-h" />
              </div>
            </div>
            <h2>A Surprise is Waiting! 🎁</h2>
            <p className="lock-hint">Please enter the secret password to unlock my surprise.</p>
            <form onSubmit={handleUnlock} className="lock-form">
              <div className="password-input-wrapper">
                <input
                  type="password"
                  className="password-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter the special date ..."
                  maxLength={8}
                  autoFocus
                />
              </div>
              <button type="submit" className="unlock-btn">
                Unlock Surprise 💖
              </button>
            </form>
            {passwordError && <div className="password-error-msg">{passwordError}</div>}
          </div>

          {/* Burst sparkles elements */}
          {unlockSparkles.map(s => (
            <div
              key={s.id}
              className={`unlock-sparkle-particle ${s.shape}`}
              style={{
                '--tx': `${s.tx}px`,
                '--ty': `${s.ty}px`,
                '--rot': `${s.rotate}deg`,
                backgroundColor: s.color,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.duration}s`,
              }}
            />
          ))}
        </div>
      ) : (
        <>
          {/* Falling particles */}
          {isGiftOpened && (
            <div className="decorations-container">
              {petals.map(petal => (
                <div
                  key={petal.id}
                  className="falling-petal"
                  style={{
                    left: `${petal.left}%`,
                    animationDelay: `${petal.delay}s`,
                    animationDuration: `${petal.duration}s`,
                    width: `${petal.size}px`,
                    height: `${petal.size * 0.7}px`,
                    transform: `rotate(${petal.rotate}deg)`,
                  }}
                />
              ))}
              {hearts.map(heart => (
                <div
                  key={heart.id}
                  className="floating-heart"
                  style={{
                    left: `${heart.left}%`,
                    animationDelay: `${heart.delay}s`,
                    animationDuration: `${heart.duration}s`,
                    transform: `scale(${heart.scale})`,
                  }}
                >
                  ❤️
                </div>
              ))}
            </div>
          )}

          <div className={`gift-screen ${isGiftOpened ? 'hidden' : ''}`}>
            {!isGiftOpened && (
              <>
                <img src="/bubundudu1.png" alt="Bubu Dudu Birthday" className="intro-sticker sticker-1" />
                <img src="/bubundudu2.png" alt="Bubu Dudu Rose" className="intro-sticker sticker-2" />
                <img src="/bubundudu3.png" alt="Bubu Dudu Cake" className="intro-sticker sticker-3" />
                <img src="/bubundudu4.png" alt="Bubu Dudu Cake Cutting" className="intro-sticker sticker-4" />
              </>
            )}
            <div className="gift-screen-content fade-in">
              <div className="hero-badge">
                <Sparkles size={14} style={{ marginRight: '6px' }} />
                For Someone Very Special
              </div>
              <h1>Happy Birthday, Saheli!</h1>
              <p>I made something special to celebrate your beautiful day. Watch this video first!</p>

              <div
                className="youtube-container"
                onClick={handleIntroStart}
                onTouchStart={handleIntroStart}
              >
                {!isGiftOpened && (
                  <video
                    ref={videoRef}
                    width="100%"
                    height="100%"
                    src="/intro-video.mp4"
                    controls
                    autoPlay
                    muted={videoMuted}
                    playsInline
                    onPlay={handleIntroStart}
                    style={{ objectFit: 'cover' }}
                  >
                    Your browser does not support the video tag.
                  </video>
                )}
              </div>

              <button className="unwrap-btn" onClick={handleOpenGift}>
                Unwrap Your Gift 🎁
              </button>
            </div>
          </div>

          {/* Floating Music Widget */}
          {isGiftOpened && (
            <div className="music-player-widget fade-in">
              <div className={`vinyl-disc ${isPlaying ? 'playing' : ''}`} />
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <button className="music-control-btn" onClick={toggleMusic}>
                    {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
                  </button>
                  <span className="music-title">
                    {(activeTab === 'home' || activeTab === 'wish') ? 'Happy Birthday.mp3' : 'Memories Song.mp3'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Main Content Webpage */}
          {isGiftOpened && (
            <div className="app-wrapper fade-in">

              {/* Hero Section */}
              <header className="hero-section">
                <div className="hero-badge">
                  <Heart size={14} fill="currentColor" style={{ marginRight: '6px' }} />
                  Happy Birthday, My Love
                </div>
                <h1>Happy Birthday, Saheli!</h1>
                <p className="subtitle">Celebrating the most wonderful girl in the universe</p>

                {/* Elegant Tab Navigation */}
                <nav className="tab-navigation">
                  <button
                    className={`nav-tab-btn ${activeTab === 'home' ? 'active' : ''}`}
                    onClick={() => setActiveTab('home')}
                  >
                    <Heart size={16} fill={activeTab === 'home' ? "currentColor" : "none"} />
                    Home
                  </button>
                  <button
                    className={`nav-tab-btn ${activeTab === 'memories' ? 'active' : ''}`}
                    onClick={() => setActiveTab('memories')}
                  >
                    <BookOpen size={16} />
                    Our Memories (12)
                  </button>
                  <button
                    className={`nav-tab-btn ${activeTab === 'wish' ? 'active' : ''}`}
                    onClick={() => setActiveTab('wish')}
                  >
                    <Sparkles size={16} />
                    Make a Wish 🎂
                  </button>
                </nav>
              </header>

              <main className="content-grid">

                {/* Tab 1: HOME PAGE */}
                {activeTab === 'home' && (
                  <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>

                    {/* Love Letter Section */}
                    <section className={`glass-panel ${isEnvelopeOpen ? 'envelope-active' : ''}`}>
                      <h2 className="panel-title">
                        <Mail className="love-icon" size={24} style={{ color: 'var(--secondary-pink)' }} />
                        A Message for You
                      </h2>
                      <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>
                        {isEnvelopeOpen ? "Here is my heart in words..." : "Click the envelope to open my birthday letter for you!"}
                      </p>

                      <div
                        className={`envelope-wrapper ${isEnvelopeOpen ? 'open' : ''}`}
                        onClick={() => setIsEnvelopeOpen(!isEnvelopeOpen)}
                      >
                        <div className="envelope-flap" />
                        <div className="envelope-pockets" />
                        <div className="letter-card">
                          <div className="letter-content">
                            <h3>Dearest Saheli,</h3>
                            <p className="letter-text">
                              Happy Birthday to the most beautiful, caring, and amazing girl in the world!
                              From the moment you entered my life, you have made every single day brighter, happier, and filled with true love. I am so incredibly grateful for all the laughter, the sweet late-night talks, and the beautiful memories we've shared.
                              On your special day, I want to promise you that I will always stand by your side, supporting your dreams and doing my absolute best to make you smile. You deserve all the happiness, joy, and magic in the universe.
                            </p>
                            <p className="letter-signature">
                              All my love,<br />
                              Aritra ❤️
                            </p>
                          </div>
                        </div>
                      </div>

                      {!isEnvelopeOpen && <div className="letter-click-hint">Click to Open 💌</div>}
                    </section>

                    {/* Timeline of Love */}
                    <section className="glass-panel">
                      <h2 className="panel-title">
                        <Calendar className="love-icon" size={24} style={{ color: 'var(--secondary-pink)' }} />
                        Our Beautiful Journey
                      </h2>
                      <div className="timeline">
                        {timelineEvents.map((event, index) => (
                          <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                            <div className="timeline-card">
                              <div className="timeline-date">{event.date}</div>
                              <h3>{event.title}</h3>
                              <p>{event.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Interactive Love Scale */}
                    <section className="glass-panel">
                      <h2 className="panel-title">
                        <Heart className="love-icon" size={24} fill="currentColor" style={{ color: 'var(--secondary-pink)' }} />
                        How Much I Love You
                      </h2>
                      <div className="love-meter-box">
                        <div className="meter-heart-display">
                          <Heart
                            className="love-scale-heart"
                            size={64 + (loveLevel * 0.8)}
                            fill="currentColor"
                            style={{ transform: `scale(${1 + (loveLevel / 200)})` }}
                          />
                          <div className="love-meter-message">{getLoveMessage(loveLevel)}</div>
                        </div>

                        <div className="slider-container">
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={loveLevel}
                            onChange={(e) => setLoveLevel(Number(e.target.value))}
                            className="love-slider"
                          />
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            <span>A Lot</span>
                            <span>To Infinity</span>
                          </div>
                        </div>
                      </div>
                    </section>

                    {/* Interactive Fortune Cookie */}
                    <section className="glass-panel">
                      <h2 className="panel-title">
                        <Sparkles className="love-icon" size={24} style={{ color: 'var(--gold-accent)' }} />
                        Fortune Cookie of Love 🥠
                      </h2>
                      <p style={{ color: 'var(--text-muted)', marginBottom: '15px', fontSize: '0.95rem' }}>
                        Click the fortune cookie below to crack it open and reveal a secret prediction or sweet message!
                      </p>

                      <div className="cookie-box">
                        <div
                          className={`cookie-wrapper ${cookieState === 'cracking' ? 'wiggle' : ''} ${cookieState === 'cracked' ? 'cracked' : ''}`}
                          onClick={crackCookie}
                        >
                          <div className="cookie-left" />
                          <div className="cookie-right" />
                        </div>

                        {cookieState === 'cracked' && (
                          <div className="fortune-paper">
                            {currentFortune}
                          </div>
                        )}
                      </div>

                      {cookieState === 'cracked' && (
                        <div style={{ textAlign: 'center' }}>
                          <button className="cookie-btn" onClick={resetCookie}>
                            Crack Another Cookie! 🥠
                          </button>
                        </div>
                      )}
                    </section>

                    {/* Playful Interactive Quiz */}
                    <section className="glass-panel">
                      <h2 className="panel-title">
                        <Sparkles className="love-icon" size={24} style={{ color: 'var(--secondary-pink)' }} />
                        A Quick Question...
                      </h2>

                      {!quizAnswered ? (
                        <div>
                          <div className="quiz-question">
                            Do you agree that Aritra is the best thing that happened to you, turning all your bad days into good ones and all your good days into better ones?
                          </div>
                          <div className="quiz-buttons-container">
                            <button
                              className="quiz-btn yes"
                              onClick={() => setQuizAnswered(true)}
                              style={{ transform: `scale(${1 + (quizAttempts * 0.15)})` }}
                            >
                              Yes, absolutely! ❤️
                            </button>
                            <button
                              className="quiz-btn no"
                              onMouseEnter={handleNoHover}
                              onClick={handleNoHover}
                              style={{
                                position: quizAttempts > 0 ? 'absolute' : 'relative',
                                left: quizAttempts > 0 ? `${noButtonPosition.x}px` : 'auto',
                                top: quizAttempts > 0 ? `${noButtonPosition.y}px` : 'auto',
                                transition: 'all 0.15s ease'
                              }}
                            >
                              No
                            </button>
                          </div>
                          {quizAttempts > 3 && (
                            <div style={{ fontSize: '0.85rem', color: 'var(--primary-pink)', marginTop: '20px', fontStyle: 'italic' }}>
                              Psttt... The "No" button is a bit stubborn. You might have to say yes! 😉
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="quiz-celebration">
                          <div className="quiz-celebration-title">Yay! Correct Answer! 🎉</div>
                          <CheckCircle2 size={48} style={{ color: 'var(--gold-accent)', margin: '15px auto' }} />
                          <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', lineHeight: '1.5' }}>
                            I really am the luckiest guy to call you mine, Saheli. Thank you for being you, for your kindness,
                            and for filling my life with so much happiness. I love you more than words can say! ❤️
                          </p>
                        </div>
                      )}
                    </section>
                  </div>
                )}

                {/* Tab 2: MEMORIES PAGE (12 Memories Slideshow) */}
                {activeTab === 'memories' && (
                  <div className="fade-in">
                    <section className="glass-panel">
                      <h2 className="panel-title">
                        <ImageIcon className="love-icon" size={24} style={{ color: 'var(--secondary-pink)' }} />
                        Our Memories Slideshow
                      </h2>
                      <p style={{ color: 'var(--text-muted)', marginBottom: '30px', maxWidth: '600px', margin: '0 auto 30px', fontSize: '0.95rem', lineHeight: '1.5' }}>
                        A transition of our 12 most special moments together.
                      </p>

                      {/* Fading Memory Slideshow containing 12 items */}
                      <div className="slideshow-card">
                        <div className="slideshow-container">
                          {memoriesList.map((slide, idx) => {
                            const isErr = imgErrors[slide.id];
                            return (
                              <div
                                key={slide.id}
                                className={`slide-item ${idx === slideIndex ? 'active' : ''}`}
                              >
                                {(!slide.img || isErr) ? (
                                  <div
                                    className="slide-fallback"
                                    style={{ background: slide.gradient }}
                                  >
                                    <span style={{ fontSize: '4.5rem', marginBottom: '15px' }}>{slide.emoji}</span>
                                    <h3 style={{ fontSize: '1.4rem', color: 'white', textShadow: '0 2px 4px rgba(0,0,0,0.3)', fontFamily: 'var(--font-serif)' }}>
                                      {slide.title}
                                    </h3>
                                  </div>
                                ) : (
                                  <img
                                    src={slide.img}
                                    alt={slide.title}
                                    className="slide-img"
                                    onError={() => handleImgError(slide.id)}
                                  />
                                )}
                                <div className="slide-overlay">
                                  <h3 className="slide-title">{slide.title}</h3>
                                  <p className="slide-desc">{slide.desc}</p>
                                </div>
                              </div>
                            );
                          })}

                          {/* Nav Controls */}
                          <button className="slide-arrow left" onClick={prevSlide}>
                            <ChevronLeft size={20} />
                          </button>
                          <button className="slide-arrow right" onClick={nextSlide}>
                            <ChevronRight size={20} />
                          </button>

                          {/* Dot indicators */}
                          <div className="slide-dots">
                            {memoriesList.map((_, idx) => (
                              <button
                                key={idx}
                                className={`slide-dot ${idx === slideIndex ? 'active' : ''}`}
                                onClick={() => setSlideIndex(idx)}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>
                )}

                {/* Tab 3: MAKE A WISH PAGE (Interactive Cake) */}
                {activeTab === 'wish' && (
                  <div className="fade-in">
                    <section className="glass-panel" style={{ overflow: 'hidden' }}>
                      <h2 className="panel-title">
                        <Sparkles className="love-icon" size={24} style={{ color: 'var(--gold-accent)' }} />
                        Make a Wish, Saheli!
                      </h2>
                      <p style={{ color: 'var(--text-muted)', marginBottom: '20px', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto 20px', lineHeight: '1.5' }}>
                        {!isCandleBlown
                          ? "🎙️ Click 'Enable Microphone' below and blow into your mic, or simply click/tap the flame to blow out the candle!"
                          : "🎉 Yay! Happy Birthday Saheli! May all your dreams and wishes come true! ❤️"}
                      </p>

                      {!isCandleBlown && (
                        <button
                          className={`mic-btn ${micEnabled ? 'active' : ''}`}
                          onClick={startMic}
                        >
                          {micEnabled ? '🎙️ Mic Active - Blow into mic now!' : '🎤 Enable Microphone'}
                        </button>
                      )}

                      {/* Render CSS Birthday Cake */}
                      <div className="cake-container">
                        {/* Top Tier */}
                        <div className="cake-tier top">
                          <div className="cake-cream" />
                          {/* Candle */}
                          <div className="cake-candle">
                            <div className="candle-wick" />
                            <div
                              className={`candle-flame ${isCandleBlown ? 'blown' : ''}`}
                              onClick={handleBlowCandle}
                            />
                          </div>
                        </div>
                        {/* Bottom Tier */}
                        <div className="cake-tier bottom">
                          <div className="cake-cream" />
                        </div>
                        {/* Plate */}
                        <div className="cake-plate" />
                      </div>

                      {isCandleBlown && (
                        <div className="cake-wishes-text">
                          Happy Birthday Saheli! 🎂✨💖
                        </div>
                      )}

                      {/* Confetti celebration shower */}
                      {isCandleBlown && (
                        <div className="decorations-container" style={{ position: 'absolute' }}>
                          {confetti.map(p => (
                            <div
                              key={p.id}
                              className="confetti-particle"
                              style={{
                                left: `${p.left}%`,
                                top: `${p.top}px`,
                                animationDelay: `${p.delay}s`,
                                animationDuration: `${p.duration}s`,
                                backgroundColor: p.color,
                                width: `${p.size}px`,
                                height: p.shape === 'circle' ? `${p.size}px` : `${p.size * 0.6}px`,
                                borderRadius: p.shape === 'circle' ? '50%' : '2px',
                                transform: `rotate(${p.rotate}deg)`,
                              }}
                            />
                          ))}
                        </div>
                      )}
                    </section>
                  </div>
                )}

              </main>

              {/* Footer */}
              <footer className="romantic-footer">
                <p>Made with all my <Heart className="love-icon" size={14} fill="currentColor" /> for Saheli</p>
                <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>&copy; {new Date().getFullYear()} Aritra. All rights reserved.</p>
              </footer>

            </div>
          )}
        </>
      )}
    </>
  );
}

export default App;
