import './App.css';
import { Routes, Route, Link } from 'react-router-dom';

function Homepage() {
  return <h1>🏠 Homepage</h1>;
}

function Newsapp() {
  return <h1>📰 News App</h1>;
}

function About() {
  return <h1>ℹ️ About Page</h1>;
}

function Contact() {
  return <h1>📧 Contact Page</h1>;
}

function NotFound() {
  return <h1>❌ 404 Not Found</h1>;
}

function Sitenavbar() {
  return (
    <nav style={{ padding: '20px', backgroundColor: '#f0f0f0', marginBottom: '20px' }}>
      <h3 style={{ marginTop: 0 }}>Navigation</h3>
      <Link to="/" style={{ marginRight: '15px' }}>Home</Link>
      <Link to="/news" style={{ marginRight: '15px' }}>News</Link>
      <Link to="/about" style={{ marginRight: '15px' }}>About</Link>
      <Link to="/contact">Contact</Link>
    </nav>
  );
}

function Footer() {
  return <footer style={{ padding: '20px', backgroundColor: '#f0f0f0', marginTop: '20px', textAlign: 'center' }}><p>© 2026 My App - All Rights Reserved</p></footer>;
}

export default function App() {
  return (
    <div className="appshell">
      <Sitenavbar />
      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/news" element={<Newsapp />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}