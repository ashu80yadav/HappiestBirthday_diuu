import { useRef, useState } from "react";
import "./MusicPlayer.css";

function MusicPlayer() {

  const audioRef = useRef(null);

  const [playing, setPlaying] = useState(false);

  const toggleMusic = () => {

    if(playing){
      audioRef.current.pause();
    }else{
      audioRef.current.play();
    }

    setPlaying(!playing);
  };

  return (
    <div className="music-player">

      <button onClick={toggleMusic}>
        {playing ? "Pause Music ♫" : "Play Music ♫"}
      </button>

      <audio
        ref={audioRef}
        loop
        src="/music/emotional-piano.mp3"
      />

    </div>
  );
}

export default MusicPlayer;