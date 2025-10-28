import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import './index.css';

const BIRTHDAY = new Date('2025-10-29T00:00:00');

function App() {
  const [timeLeft, setTimeLeft] = useState({});
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    '/images/1.jpg',
    '/images/2.jpg',
    '/images/3.jpg',
    '/images/4.jpg',
    '/images/5.jpg',
    '/images/6.jpg',
    '/images/7.jpg',
    '/images/8.jpg',
    '/images/9.jpg',
    '/images/10.jpg'
  ];

  // Tính thời gian còn lại
  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const difference = BIRTHDAY - now;
      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
      }
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        expired: false
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Bắn pháo hoa khi sinh nhật đến
  useEffect(() => {
    if (timeLeft.expired) {
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#ff69b4', '#ff1493', '#fff', '#000']
      });
      setTimeout(() => {
        confetti({ particleCount: 100, angle: 60, spread: 55, origin: { x: 0 } });
        confetti({ particleCount: 100, angle: 120, spread: 55, origin: { x: 1 } });
      }, 500);
    }
  }, [timeLeft.expired]);

  // Trái tim bay
  useEffect(() => {
    const interval = setInterval(() => {
      const heart = document.createElement('div');
      heart.className = 'heart';
      heart.innerHTML = '🖤';
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.animationDuration = Math.random() * 3 + 3 + 's';
      document.querySelector('.hearts').appendChild(heart);
      setTimeout(() => heart.remove(), 6000);
    }, 400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
  const container = document.querySelector('.floating-hearts');
  if (!container) return;

  const interval = setInterval(() => {
    const heart = document.createElement('div');
    heart.textContent = ['💖', '💗', '💞', '💕', '💓'][Math.floor(Math.random() * 5)];
    heart.style.position = 'absolute';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = Math.random() * 100 + '%';
    heart.style.fontSize = Math.random() * 16 + 10 + 'px';
    heart.style.opacity = Math.random() * 0.7 + 0.3;
    heart.style.animation = `flyHeart ${3 + Math.random() * 3}s ease-in-out`;
    container.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
  }, 150); // nhiều tim hơn (mỗi 0.15s)

  return () => clearInterval(interval);
}, []);



  // Phát nhạc
  const toggleMusic = () => {
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  // Tự động chuyển slide
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000); // 3 giây
    return () => clearInterval(slideInterval);
  }, [images.length]);


  useEffect(() => {
  const interval = setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'bottom-heart';
    heart.textContent = ['💖', '💗', '💞', '💕', '💓'][Math.floor(Math.random() * 5)];

    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.opacity = Math.random() * 0.8 + 0.2;
    heart.style.animationDuration = 3 + Math.random() * 3 + 's';

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }, 150); // càng nhỏ => càng nhiều tim bay lên

  return () => clearInterval(interval);
}, []);

  return (
    <>
      <div className="hearts"></div>

      <div className="container">
        <h1>HAPPY BIRTHDAY</h1>
        <h2 style={{ margin: '1rem 0', fontSize: '1.8rem', color: '#ff69b4' }}>
          NGUYỄN PHÚ MINH CHÂU
        </h2>
        <p style={{ color: '#ccc', marginBottom: '1rem' }}>
          29/10/2002 - 29/10/2025
        </p>

        <div className="birthday-card">
          {timeLeft.expired ? (
            <div>
              <h3 style={{ fontSize: '2rem', color: '#ff69b4' }}>🎉 CHÚC MỪNG SINH NHẬT 🎉</h3>
              <p style={{ margin: '1rem 0', fontSize: '1.2rem' }}>
                Chúc Châu tuổi mới thật xinh đẹp, thành công và hạnh phúc như BLACKPINK trên sân khấu! 💖
              </p>
              <p style={{ fontWeight: 'bold', color: '#ff1493' }}>
                #MinhChau23 #BLACKPINKstyle
              </p>
            </div>
          ) : (
            <>
              <h3>Đếm ngược đến sinh nhật:</h3>
              <div className="countdown">
                <div className="time-box">{timeLeft.days}<br /><small>Ngày</small></div>
                <div className="time-box">{timeLeft.hours}<br /><small>Giờ</small></div>
                <div className="time-box">{timeLeft.minutes}<br /><small>Phút</small></div>
                <div className="time-box">{timeLeft.seconds}<br /><small>Giây</small></div>
              </div>
            </>
          )}
        </div>

        {/* ✅ Slider ảnh */}
        <div className="photo-frame">
          <div className="floating-hearts"></div>

          <div className="slider">
            <div
              className="slides"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
                transition: 'transform 0.8s ease-in-out'
              }}
            >
              {images.map((img, index) => (
                <img key={index} src={img} alt={`slide-${index}`} className="slide-image" />
              ))}
            </div>
          </div>
        </div>

         <p style={{ marginTop: '2rem', fontStyle: 'italic', color: '#ff69b4' }}>
          "Cảm ơn bé đã đến bên anh" 💅
        </p>

      </div>

      <button className="music-toggle" onClick={toggleMusic}>
        {isPlaying ? '🔇' : '🎵'}
      </button>
      <audio ref={audioRef} loop>
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>
    </>
  );
}

export default App;
