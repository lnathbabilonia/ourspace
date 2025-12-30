import Lottie from "lottie-react";
import House from "../assets/Home.json";
import "./Home.css";

function Home() {
  return (
    <div className="tab-content">
      <h2 className="home-title">Welcome Home, Chellie おかえり</h2>

      <p className="home-text">A digital home for our memories.</p>
      <p className="home-text">
        You may navigate the menu to check the surprises.
      </p>

      {/* House Animation */}
      <div className="house-container">
        <Lottie animationData={House} loop className="House" />
      </div>

      {/* Random Notes title */}
      <h3 className="notes-title">Random Notes ❤️</h3>

      {/* Notes */}
      <div className="notes-wrapper">
        <div className="note-card">
          <p>
            Every small step you take today matters.  
            Progress doesn’t have to be loud or fast —  
            it only needs consistency and believe in yourself.
          </p>
        </div>

        <div className="note-card">
          <p>
            Everything you work for today is not just for you.  
            It’s for the people you love, the family you protect,  
            and the future you want to build together.
          </p>
        </div>

        <div className="note-card">
          <p>
            Feeling exhausted? Rest for a bit, then keep moving forward.
            You’ve survived tough days before, and you’ll do it again.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
