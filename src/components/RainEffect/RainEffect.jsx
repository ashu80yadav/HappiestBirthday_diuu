import "./RainEffect.css";

function RainEffect() {

  const drops = Array.from({ length: 70 });

  return (

    <div className="rain-container">

      {drops.map((_, index) => (

        <span
          key={index}
          className="rain-drop"
          style={{
            left:`${Math.random() * 100}%`,
            animationDuration:`${0.6 + Math.random()}s`,
            animationDelay:`${Math.random() * 2}s`
          }}
        />

      ))}

    </div>

  );
}

export default RainEffect;