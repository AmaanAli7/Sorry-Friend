import { useState, useRef } from "react";
import "./App.css";
import song from "./assets/song.mp3"; // ✅ import like this

export default function App() {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showCrash, setShowCrash] = useState(false);
  const audioRef = useRef(null);
const [revealed, setRevealed] = useState([false, false, false]);

const toggleReveal = (index) => {
  const updated = [...revealed];
  updated[index] = !updated[index];
  setRevealed(updated);
};

  const startLoading = () => {
    let value = 0;
    const interval = setInterval(() => {
      value += 2;
      setProgress(value);
      if (value >= 120) {
        clearInterval(interval);
        setShowCrash(true);
      }
    }, 50);
  };

  const playMusic = () => {
    audioRef.current.play();
  };

  return (
    <div className="container">
      <audio ref={audioRef} src={song}
       />

      {/* MUSIC BUTTON */}
      <button className="music-btn" onClick={playMusic}>
        🎵 Play Music
      </button>

      {/* STEP 0 - HOME */}
      {step === 0 && (
        <div className="card">
          <p>Play the Music My Butterfly 🦋✨🙈.</p>
          <img
            src="https://media.giphy.com/media/ASd0Ukj0y3qMM/giphy.gif"
            alt="hello"
          />
          <h2>Hey 😊</h2>
          <p>Do you know how cute you are?</p>
          <button onClick={() => setStep(1)}>Let’s Check 💖</button>
        </div>
      )}

      {/* STEP 1 - LOADING */}
      {step === 1 && (
        <div className="card">
          <h2>Let's calculate your cuteness 🙈Goodie... 💕</h2>

          <div className="progress-bar">
            <div
              className="progress"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {!showCrash && (
            <button onClick={startLoading}>Start 💫</button>
          )}

          {showCrash && (
            <>
              <h3>💥 CRASHED: Too Cute (999%) 💥</h3>
              <img
                src="https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
                alt="cute"
              />
              <button onClick={() => setStep(2)}>Continue ➡️</button>
            </>
          )}
        </div>
      )}

      {/* STEP 2 - OPTIONS */}
      {step === 2 && (
  <div className="card">
    <h2>Tap the hearts 💖</h2>

    <div className="options">
      {[ 
        { title: "I’m really sorry 🥺", text: "I didn’t mean to hurt you 💔" },
        { title: "You matter a lot 💖", text: "I value you more than anything" },
        { title: "Please forgive me 😔", text: "I miss our happy moments" }
      ].map((item, index) => (
        <button key={index} onClick={() => toggleReveal(index)}>
          
          {!revealed[index] ? (
            <span className="heart">💗</span>
          ) : (
            <>
              <div>{item.title}</div>
              <span>{item.text}</span>
            </>
          )}

        </button>
      ))}
    </div>

    <button onClick={() => setStep(3)}>See More 💕</button>
  </div>
)}

      {/* STEP 3 - FINAL NOTE */}
      {step === 3 && (
        <div className="card">
          <h2>💖 A Little Note 💖</h2>
          <p>
            I know I made a mistake...  
            But trust me, you are really special to me.  
            Our friendship means everything.  
            I never want to lose you.  

            <br /><br />
            I’m truly sorry 💔  
            And I hope you can forgive me...  

            <br /><br />
            Always yours 🌸
          </p>

          <img
            src="https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif"
            alt="love"
          />
          <p>👉👈By Mr.Perfect🫣💖</p>
        </div>
      )}
      
    </div>
  );
}