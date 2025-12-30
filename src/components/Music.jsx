import { useRef, useState } from "react";
import Jukebox from "../assets/Gramaphone.json";
import PlayerMusic from "../assets/playermusic.json";

import "./Music.css";

import Binibini from "../assets/binibini.mp3";
import Starsmitten from "../assets/starsmitten.mp3";
import Sunshine from "../assets/sunshine.mp3";
import BothSides from "../assets/bothsides.mp3";
import MySunshine from "../assets/mysunshine.mp3";
import Kumpas from "../assets/kumpas.mp3";

import Lottie from "lottie-react";

function Music() {

const audioRef = useRef(null);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

    const songs = [
    { title: "Binibini - Zack Tabudlo", note: "My favorite song", file: Binibini },
    { title: "Starsmitten - LilyPichu", note: "Your go to song", file: Starsmitten },
    { title: "Sunshine in the Rain - Shania Yap ", note: "My comfort song", file: Sunshine },
    { title: "Both Sides Now - Emilia Jones", note: "Your go to comfort song", file: BothSides },
    { title: "Kumpas - Moira  Dela Torre", note: "A song that reminds me of cinema date", file: Kumpas },
    { title: "You are my Sunshine", note: "A lullaby song", file: MySunshine },
  ];

  const playSong = (song) => {
    if (!audioRef.current) return;

    if (currentSong === song) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    } else {
      audioRef.current.src = song;
      audioRef.current.play();
      setCurrentSong(song);
      setIsPlaying(true);
    }
  };

  return (
    <div className="tab-content">
    <div className="header">
        <h2>Music Room 🎵</h2>
        <p>Our favorite and go to songs</p>
    </div>
    <div className="jukebox-container">
      <Lottie 
      animationData={Jukebox} 
      loop={true} 
      className="jukebox-lottie"
      />
    </div>

    <div className="songs-content">

       {songs.map((song) => (
    <div
      key={song.title}
      className="song-card"
      onClick={() => playSong(song.file)}
    >
      <div className="song-icon">
        <Lottie
          animationData={PlayerMusic}
          loop={true}
          style={{ width: 50, height: 50 }}
          play={currentSong === song.file && isPlaying} 
        />
      </div>

      <div className="song-info">
        <p className="song-title">{song.title}</p>
        <p className="song-note">{song.note}</p>
      </div>
    </div>
  ))}

  <audio ref={audioRef} />

    </div>

  </div>
  );
}

export default Music;
