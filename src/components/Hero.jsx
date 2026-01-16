import heroBg from "../assets/HeroBackgound.png"
import farmerImg from "../assets/farmer.png"
import { Link } from "react-router-dom"

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="language-selector-hero">
        <img
          src="https://cdn-icons-png.flaticon.com/512/44/44386.png"
          alt="Language Icon"
        />
        <select className="language-select">
          <option>English</option>
          <option>Hindi</option>
          <option>Malayalam</option>
          <option>Tamil</option>
          <option>Bhojpuri</option>
          <option>Bengali</option>
          <option>Marathi</option>
          <option>Punjabi</option>
        </select>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1>Your Digital Krishi Officer</h1>
          <p>
            Ask queries, get expert advice instantly in voice, text, or images.
          </p>
          <div className="buttons">
            <Link to="/chat" className="btn">Start Chat</Link>
          </div>
        </div>

        <div className="hero-image">
          <div className="farmer-quote">കൃഷിയാണ് നമ്മുടെ ശക്തി</div>
          <img src={farmerImg} alt="Farmer with crops" />
        </div>
      </div>
    </section>
  )
}

export default Hero
