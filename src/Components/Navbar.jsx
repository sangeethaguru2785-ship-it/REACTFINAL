import { Link } from "react-router-dom";
 
export default function navbar() {
  return (
    <nav className="navbar">
      <h1>RoyalStay</h1>
 
      <div className="nav-links">
        <Link to="/">Home</Link>
 
        <Link to="/about">About</Link>
 
        <Link to="/services">
          Services
        </Link>
 
        <Link to="/projects">
          projects
        </Link>
 
       
 
        <Link to="/contact">
          Contact
        </Link>
      </div>
    </nav>
  );
}
 
 