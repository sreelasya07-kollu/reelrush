import { Clapperboard } from "lucide-react";

function SiteFooter({ onChangeView }) {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-brand">
        <Clapperboard size={20} />
        <strong>REELRUSH</strong>
      </div>
      <p>Discover. Watch. Save.</p>
      <nav className="footer-links">
        <button onClick={() => onChangeView("browse")}>Home</button>
        <a href="#discover">Discover</a>
        <a href="#genres">Genres</a>
        <button onClick={() => onChangeView("saved")}>Watchlist</button>
        <a href="#contact">Contact</a>
      </nav>
      <small>© 2026 ReelRush</small>
    </footer>
  );
}

export default SiteFooter;
