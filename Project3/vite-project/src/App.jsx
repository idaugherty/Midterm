import "./App.css";
import Resume from "./Resume";
import { Link } from "react-router-dom";

function App() {
  return (
    <div className="app">
      <h1 className="title">Mini Dachshund</h1>
      <div className="description">
        This is an app created to talk about the best dog a human can have.
      </div>
      <h2 className="subtitle">Why Mini Dachshunds are the Best:</h2>
      <img
        src="/mini_dachshund1.jpg"
        alt="cute picture of the mini dachshund"
        className="dog-image"
      />
      <ul className="features">
        <li>Small size, perfect for apartments</li>
        <li>Playful and energetic personality</li>
        <li>Loyal and affectionate companions</li>
        <li>Low grooming needs</li>
        <li>Long lifespan (up to 15-17 years)</li>
      </ul>
      <img
        src="/mini_dachshund2.jpg"
        alt="another cute picture of the mini dachshund"
        className="dog-image"
      />
      <p className="summary">
        Mini Dachshunds are the best dog a person can have because they are
        playful and yappy. They have very large personalities for such small
        dogs. They are the perfect family dog.
      </p>
      <Link to="/resume">
        <button className="button">Click Me</button>
      </Link>
    </div>
  );
}
export default App;
