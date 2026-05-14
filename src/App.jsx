import React, { useState, useEffect, useRef } from 'react';
import { Music, Play, Heart, Star } from 'lucide-react';

const App = () => {
  const [scene, setScene] = useState(1);
  const [lightsOn, setLightsOn] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);
  const [typingText, setTypingText] = useState('');

  const audioRef = useRef(null);

  // Constants
  const messages = ["You are special", "Wishing you happiness", "May all your dreams come true"];
  const photos = [
    '/images/photo1.jpeg',
    '/images/photo2.jpeg',
    'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  ];

  useEffect(() => {
    // Initialize audio
    audioRef.current = new Audio('https://cdn.pixabay.com/download/audio/2022/01/21/audio_31743c58bb.mp3?filename=happy-birthday-music-box-12246.mp3');
    audioRef.current.loop = true;

    // Generate background particles
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.width = `${Math.random() * 5 + 2}px`;
        particle.style.height = particle.style.width;
        particle.style.animationDuration = `${Math.random() * 5 + 5}s`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        particlesContainer.appendChild(particle);
      }
    }
  }, []);

  const handleStart = () => setScene(2);

  const openGift = () => {
    const gift = document.getElementById('gift');
    gift.classList.add('shake');
    setTimeout(() => {
      gift.classList.remove('shake');
      gift.classList.add('open');

      // Generate sparkles
      for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.setProperty('--tx', `${(Math.random() - 0.5) * 300}px`);
        sparkle.style.setProperty('--ty', `${(Math.random() - 0.5) * 300 - 100}px`);
        sparkle.style.left = '50%';
        sparkle.style.top = '50%';
        gift.appendChild(sparkle);
      }

      setTimeout(() => setScene(3), 2500);
    }, 500);
  };

  const turnOnLights = () => {
    setLightsOn(true);
    setTimeout(() => setScene(4), 3000);
  };

  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log('Audio play failed', e));
      setMusicPlaying(true);
    }
    setTimeout(() => setScene(5), 2000);
  };

  useEffect(() => {
    if (scene === 5) {
      // Scene 5 auto transitions to 6
      setTimeout(() => setScene(6), 4000);
    }

    if (scene === 6) {
      setTimeout(() => {
        setCurtainOpen(true);
        setTimeout(() => setScene(7), 3500);
      }, 1000);
    }

    if (scene === 7) {
      // Slideshow logic
      let current = 0;
      const interval = setInterval(() => {
        if (current < photos.length - 1) {
          current++;
          setActivePhoto(current);
        } else {
          clearInterval(interval);
          setTimeout(() => setScene(8), 2000);
        }
      }, 3000);
      return () => clearInterval(interval);
    }

    if (scene === 8) {
      // Typing animation logic
      let messageIndex = 0;
      let charIndex = 0;
      let currentText = '';

      const typeWriter = () => {
        if (messageIndex < messages.length) {
          if (charIndex < messages[messageIndex].length) {
            currentText += messages[messageIndex].charAt(charIndex);
            setTypingText(currentText);
            charIndex++;
            setTimeout(typeWriter, 100);
          } else {
            setTimeout(() => {
              currentText = '';
              setTypingText('');
              charIndex = 0;
              messageIndex++;
              typeWriter();
            }, 2000);
          }
        } else {
          setTimeout(() => setScene(9), 1000);
        }
      };

      typeWriter();
    }
  }, [scene]);

  return (
    <div className={`app-container ${lightsOn ? 'lights-on' : ''}`}>
      <div className="cinematic-fog"></div>
      <div className="ambient-rays"></div>
      <div id="particles" className="particles-container"></div>

      {/* Scene 1: Intro */}
      <div className={`scene ${scene === 1 ? 'active' : ''}`}>
        <h1 className="glowing-text">Happy Birthday Shiva</h1>
        <button className="btn" onClick={handleStart}>Start Surprise</button>
      </div>

      {/* Scene 2: Gift Box */}
      <div className={`scene ${scene === 2 ? 'active' : ''}`}>
        <div id="gift" className="gift-container" onClick={openGift}>
          <div className="golden-burst"></div>
          <div className="gift-box">
            <div className="gift-ribbon-v"></div>
            <div className="gift-ribbon-h"></div>
          </div>
          <div className="gift-lid">
            <div className="gift-ribbon-v" style={{ left: '70px', width: '30px', height: '100%', position: 'absolute', top: 0 }}></div>
          </div>
        </div>
        {scene === 2 && <button className="btn" style={{ marginTop: '100px' }} onClick={openGift}>Open Your Gift</button>}
      </div>

      {/* Scene 3: Lights */}
      <div className={`scene bright-mode ${scene === 3 ? 'active' : ''} ${lightsOn ? 'lights-on' : ''}`}>
        <div className="lights-container">
          {[...Array(10)].map((_, i) => <div key={i} className="light-bulb"></div>)}
        </div>
        <h1 className="glowing-text" style={{ fontSize: '3rem', marginBottom: '40px' }}>It's Your Special Day</h1>
        {!lightsOn && <button className="btn" onClick={turnOnLights}>Turn On Lights</button>}
      </div>

      {/* Scene 4: Music Scene */}
      <div className={`scene bright-mode lights-on ${scene === 4 ? 'active' : ''}`}>
        <div className="lights-container">
          {[...Array(10)].map((_, i) => <div key={i} className="light-bulb"></div>)}
        </div>
        <Music className="music-icon" />
        <button className="btn" onClick={playMusic}>
          <Play style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '10px' }} size={20} />
          Play Music
        </button>
      </div>

      {/* Scene 5: Balloons */}
      <div className={`scene bright-mode lights-on ${scene === 5 ? 'active' : ''}`}>
        <div className="lights-container">
          {[...Array(10)].map((_, i) => <div key={i} className="light-bulb"></div>)}
        </div>
        {scene === 5 && [...Array(15)].map((_, i) => (
          <div
            key={i}
            className="balloon"
            style={{
              left: `${Math.random() * 90}vw`,
              backgroundColor: `hsl(${Math.random() * 360}, 80%, 60%)`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          ></div>
        ))}
      </div>

      {/* Scene 6 & 7: Theater Curtain & Gallery */}
      <div className={`scene bright-mode lights-on ${scene === 6 || scene === 7 ? 'active' : ''}`}>
        <div className={`curtain-container ${curtainOpen ? 'curtain-open' : ''}`}>
          <div className="curtain-left"></div>
          <div className="curtain-right"></div>
        </div>

        {scene === 7 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h2 className="glowing-text" style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Moments in Time</h2>
            <div className="gallery-container">
              {photos.map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt={`Memory ${index + 1}`}
                  className={`gallery-photo ${index === activePhoto ? 'active' : ''}`}
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&q=80'; }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Scene 8: Typing */}
      <div className={`scene bright-mode lights-on ${scene === 8 ? 'active' : ''}`}>
        <div className="typing-text">{typingText}</div>
      </div>

      {/* Scene 9: Final Scene */}
      <div className={`scene bright-mode lights-on ${scene === 9 ? 'active' : ''}`}>
        {scene === 9 && [...Array(10)].map((_, i) => (
          <div
            key={i}
            className="firework"
            style={{
              left: `${10 + Math.random() * 80}vw`,
              top: `${10 + Math.random() * 40}vh`,
              animationDelay: `${Math.random() * 2}s`
            }}
          ></div>
        ))}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10 }}>
          <h1 className="glowing-text" style={{ fontSize: '4rem', marginBottom: '20px' }}>
            Happy Birthday Once Again <Heart fill="#ff4d4d" color="#ff4d4d" style={{ display: 'inline-block', verticalAlign: 'middle', animation: 'pulseGlow 1s infinite alternate' }} />
          </h1>
          <p className="final-message">
            May your life always be filled with<br />
            happiness and success
          </p>
          <div style={{ marginTop: '40px', display: 'flex', gap: '20px' }}>
            <Star color="#f1c40f" fill="#f1c40f" size={40} style={{ animation: 'pulseGlow 2s infinite alternate' }} />
            <Star color="#f1c40f" fill="#f1c40f" size={40} style={{ animation: 'pulseGlow 2s infinite alternate', animationDelay: '0.5s' }} />
            <Star color="#f1c40f" fill="#f1c40f" size={40} style={{ animation: 'pulseGlow 2s infinite alternate', animationDelay: '1s' }} />
          </div>
        </div>
      </div>

    </div>
  );
};

export default App;
