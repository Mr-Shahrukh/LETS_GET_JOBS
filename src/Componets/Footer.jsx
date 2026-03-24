import "../css/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        <h2>Lets_Get_Job</h2>
        <p>Find Your Jobs</p>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

        <p className="footer-copy">
          © {new Date().getFullYear()} Lets_Get_Job | Made by Shahrukh_S ❤️
        </p>

      </div>
    </footer>
  );
}

export default Footer;
