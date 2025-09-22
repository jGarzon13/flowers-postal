import React, { useState, useRef } from "react";
import "./App.css";

function Sunflower({ delay, scale = 1, offsetY = 0 }) {
  const petals = 24; // número de pétalos

  return (
    <div
      className="flower"
      style={{
        animationDelay: `${delay}s`,
        transform: `scale(${scale}) translateY(${offsetY}px)`,
      }}
    >
      {/* Tallo y hojas */}
      <div className="stem"></div>
      <div className="leaf"></div>
      <div className="leaf right"></div>

      {/* Centro */}
      <div className="center"></div>

      {/* Pétalos exteriores */}
      {[...Array(petals)].map((_, i) => (
        <div
          key={`outer-${i}`}
          className="petal outer"
          style={{
            transform: `rotate(${i * (360 / petals)}deg) translateY(-55px)`,
            animationDelay: `${delay + i * 0.05}s`,
          }}
        ></div>
      ))}

      {/* Pétalos interiores */}
      {[...Array(petals)].map((_, i) => (
        <div
          key={`inner-${i}`}
          className="petal inner"
          style={{
            transform: `rotate(${i * (360 / petals) + 10}deg) translateY(-38px)`,
            animationDelay: `${delay + i * 0.05 + 0.3}s`,
          }}
        ></div>
      ))}
    </div>
  );
}

function App() {
  const [started, setStarted] = useState(false);
  const audioRef = useRef(null);

  const startExperience = () => {
    setStarted(true);
    if (audioRef.current) {
      audioRef.current.play().catch(err => {
        console.log("Error al reproducir:", err);
      });
    }
  };

  return (
    <div className="container">
      {!started ? (
        <div className="start-screen">
          <h1>🌻 Hola Isita :)</h1>
          <button onClick={startExperience} className="start-button">
            Inicia aquí
          </button>
        </div>
      ) : (
        <>
          {/* Cita principal */}
          <h1>"Caminante, no hay camino, se hace camino al andar."</h1>
          <p>— Antonio Machado</p>

          {/* Texto personal */}
          <p className="message">
            La distancia es parte de este andar, y reconozco que a veces no lo hacemos fácil.
            Aunque hoy no podamos compartir el mismo espacio, quise acercarme con este detalle.
            Por eso te dejo esta postal digital que florece por ti.
          </p>

          {/* Ramo */}
          <div className="flowers">
            <Sunflower delay={0.3} scale={0.9} offsetY={40} />
            <Sunflower delay={0.6} scale={1.1} offsetY={0} />
            <Sunflower delay={0.9} scale={0.9} offsetY={40} />
          </div>

          {/* Césped */}
          <div className="grass"></div>

          {/* Luna */}
          <div className="moon"></div>

          {/* Estrellas */}
          {[...Array(60)].map((_, i) => (
            <div
              key={`star-${i}`}
              className="star"
              style={{
                top: `${Math.random() * 40}vh`,
                left: `${Math.random() * 100}vw`,
                animationDuration: `${2 + Math.random() * 3}s`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}

          {/* Luciérnagas */}
          {[...Array(25)].map((_, i) => (
            <div
              key={`particle-${i}`}
              className="particle"
              style={{
                left: `${Math.random() * 100}vw`,
                animationDuration: `${3 + Math.random() * 4}s`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </>
      )}

      {/* 🎵 Audio siempre presente */}
      <audio ref={audioRef} src="/audio.mp3" loop preload="auto" />
    </div>
  );
}

export default App;
