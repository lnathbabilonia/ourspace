import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser"; // Import the library
import App from "./App.jsx";
import "./Front.css";
import Oreo from "./assets/oreo.svg";

function Front() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showApp, setShowApp] = useState(() => {
    return sessionStorage.getItem("currentView") === "app";
  });

  useEffect(() => {
    if (isCorrect) {
      sendNotification();

      const timer = setTimeout(() => {
        setShowApp(true);
        sessionStorage.setItem("currentView", "app");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isCorrect]);


  const sendNotification = () => {
    const serviceId = "service_ourspace";
    const templateId = "template_x90dd9e"; 
    const publicKey = "ViChWu4brnOlDrT-W"; 

    const templateParams = {
      message: "The special someone has entered the gift site!",
      time: new Date().toLocaleString(),
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        console.log("Email sent successfully!", response.status);
      })
      .catch((err) => {
        console.error("Failed to send email.", err);
      });
  };
  
  const handleLogin = (e) => {
    e.preventDefault();
    const secretName = "chellie"; 

    if (password.toLowerCase() === secretName.toLowerCase()) {
      setIsCorrect(true);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  if (showApp) return <App />;

  const hearts = Array.from({ length: 6 });

  return (
    <div className="front-container">
      <div className="heart-bg">
        {hearts.map((_, i) => (
          <div key={i} className="floating-heart" style={{ left: `${(i * 15) + 5}%`, animationDelay: `${i * 1.5}s` }}>
            ❤️
          </div>
        ))}
      </div>

      <div className={`login-card ${isCorrect ? "blur-out" : ""}`}>
        <div className="heart-badge"><img src={Oreo} alt="Oreo" className="dogicon"/>
        </div>
        <h1 className="title">Welcome to Our Space!</h1>
        <p className="subtitle">A special gift to someone very special to me<br></br><br></br>
          But first, a little question...<br></br>
        What is the name that I call you?</p>

        <form onSubmit={handleLogin} className="login-form">
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Type it here..."
            className={`password-input ${error ? "input-error" : ""}`}
            disabled={isCorrect}
          />
          <button type="submit" className="submit-button" disabled={isCorrect}>
            Open the present 🎁
          </button>
        </form>
        <p className="subtitle">Clue: Need pa po ba? 🫢</p>
        {error && <p className="error-message">Laahhh bakit po mali 🥹🥹</p>}
      </div>

      {isCorrect && (
        <div className="popup-overlay">
          <div className="popup-content">
            <div className="spinner"></div>
            <h2>Yay! Correct! 🎉</h2>
            <p>The answer is correct, loading the gift...</p>
          </div>
        </div>
      )}
      
    </div>
  );
}

export default Front;