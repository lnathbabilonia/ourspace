import { useState, useEffect } from "react";
import "./Gallery.css";

// FIRST SLIDESHOW (7 images)
import t1 from "../assets/together/t1.jpg";
import t2 from "../assets/together/t2.jpg";
import t3 from "../assets/together/t3.jpg";
import t4 from "../assets/together/t4.jpg";
import t5 from "../assets/together/t5.jpg";
import t6 from "../assets/together/t6.jpg";
import t7 from "../assets/together/t7.jpg";
import t8 from "../assets/together/t8.jpg";

// SECOND SLIDESHOW (10 messenger images)
import m1 from "../assets/messenger/m1.jpg";
import m2 from "../assets/messenger/m2.jpg";
import m3 from "../assets/messenger/m3.jpg";
import m4 from "../assets/messenger/m4.jpg";
import m5 from "../assets/messenger/m5.jpg";
import m6 from "../assets/messenger/m6.jpg";
import m7 from "../assets/messenger/m7.jpg";
import m8 from "../assets/messenger/m8.jpg";
import m9 from "../assets/messenger/m9.jpg";
import m10 from "../assets/messenger/m10.jpg";

// THIRD SLIDESHOW (combined c1-c10 + n1-n6)
import c1 from "../assets/pics/c1.jpg";
import c2 from "../assets/pics/c2.jpg";
import c3 from "../assets/pics/c3.jpg";
import c4 from "../assets/pics/c4.jpg";
import c5 from "../assets/pics/c5.jpg";
import c6 from "../assets/pics/c6.jpg";
import c7 from "../assets/pics/c7.jpg";
import c8 from "../assets/pics/c8.jpg";
import c9 from "../assets/pics/c9.jpg";
import c10 from "../assets/pics/c10.jpg";
import n1 from "../assets/pics/n1.jpg";
import n2 from "../assets/pics/n2.jpg";
import n3 from "../assets/pics/n3.jpg";
import n4 from "../assets/pics/n4.jpg";
import n5 from "../assets/pics/n5.jpg";
import n6 from "../assets/pics/n6.jpg";

// ARRAYS
const firstImages = [t1, t2, t3, t4, t5, t6, t7, t8];
const secondImages = [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10];
const thirdImages = [
  c10, n6, c8, c9, n5, n4, c4,  c1, c2, 
  c3, c5, n3, c6, c7, n1, n2,    
];

function Gallery() {
  const [firstIndex, setFirstIndex] = useState(0);
  const [secondIndex, setSecondIndex] = useState(0);
  const [thirdIndex, setThirdIndex] = useState(0);

  const [showPopup, setShowPopup] = useState(false);
  const [popupImages, setPopupImages] = useState([]);

  // AUTO SLIDESHOWS
  useEffect(() => {
    const interval1 = setInterval(() => {
      setFirstIndex(prev => prev === firstImages.length - 1 ? 0 : prev + 1);
    }, 4000);

    const interval2 = setInterval(() => {
      setSecondIndex(prev => prev === secondImages.length - 1 ? 0 : prev + 1);
    }, 4000);

    const interval3 = setInterval(() => {
      setThirdIndex(prev => prev === thirdImages.length - 1 ? 0 : prev + 1);
    }, 4000);

    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
      clearInterval(interval3);
    };
  }, []);

  return (
    <div className="tab-content">
      {/* FIRST SLIDESHOW */}
      <h2>Gallery of Memories 📸</h2>
      <p> Captured pictures of our moments together. </p>

      <h3><br></br>Our Pictures Together 💕</h3>
      <div className="gallery-container">
        <img
          src={firstImages[firstIndex]}
          className="gallery-image"
          alt="Memory"
          onClick={() => { setPopupImages(firstImages); setShowPopup(true); }}
        />
      </div>

      {/* SECOND SLIDESHOW */}
      <h3><br></br>Messenger Screenshots 🫣</h3>
      <div className="gallery-container">
        <img
          src={secondImages[secondIndex]}
          className="gallery-image"
          alt="Memory"
          onClick={() => { setPopupImages(secondImages); setShowPopup(true); }}
        />
      </div>

      {/* THIRD SLIDESHOW (combined) */}
      <h3><br></br>Captured Moments 📷</h3>
      <div className="gallery-container">
        <img
          src={thirdImages[thirdIndex]}
          className="gallery-image"
          alt="Memory"
          onClick={() => { setPopupImages(thirdImages); setShowPopup(true); }}
        />
      </div>

      {/* POPUP */}
      {showPopup && (
        <div className="modal-overlay" onClick={() => setShowPopup(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="popup-images">
              {popupImages.map((img, idx) => (
                <img key={idx} src={img} alt={`Memory ${idx + 1}`} />
              ))}
            </div>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;
