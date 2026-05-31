import "./VoiceNote.css";

function VoiceNote({ title, src }) {

  return (

    <div className="voice-note">

      <h3>{title}</h3>

      <audio controls>
        <source src={src} type="audio/mp3" />
      </audio>

    </div>

  );
}

export default VoiceNote;