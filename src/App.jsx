import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ContactPortal from './pages/ContactPortal.jsx'
import Confirmation from './pages/Confirmation.jsx'

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>

      <header className="topbar">
        <h1>Nexus Connecté – Village NIRD</h1>
        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/nexus">Nexus connecté</Link>
        </nav>
      </header>

      <main className="content" id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nexus" element={<ContactPortal />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
      </main>
    </>
  )
}

export default App