import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Gallery from "./components/Gallery";
import Music from "./components/Music";
import Note from "./components/Note";
import Lottie from "lottie-react";
import Present from "./assets/Gift.json";
import "./App.css";

function App() {
  // ✅ Load last active tab from localStorage
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("activeTab") || "home";
  });

  const [showPopup, setShowPopup] = useState(false);

  // ✅ Save active tab whenever it changes
  useEffect(() => {
    localStorage.setItem("activeTab", activeTab);
  }, [activeTab]);

  // ✅ Show popup once per browser session
  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem("hasSeenWelcomePopup");
    if (!hasSeenPopup) {
      setShowPopup(true);
    }
  }, []);

  const closePopup = () => {
    sessionStorage.setItem("hasSeenWelcomePopup", "true");
    setShowPopup(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <Home />;
      case "music":
        return <Music />;
      case "gallery":
        return <Gallery />;
      case "letter":
        return <Note />;
      default:
        return <Home />;
    }
  };

  return (
    <>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-card">
            <h2>Welcome to Our Space, Chellie</h2>

            <p>
              I made this little corner of the internet <br></br> just for you <br></br><br></br>
            
              Hope you like it!
            </p>

            <div className="present-container">
              <Lottie
                animationData={Present}
                loop
                className="present-icon"
              />
            </div>

            <button className="popup-button" onClick={closePopup}>
              Open
            </button>
          </div>
        </div>
      )}

      <div style={{ paddingTop: "80px", padding: "40px" }}>
        {renderContent()}
      </div>
    </>
  );
}

export default App;
