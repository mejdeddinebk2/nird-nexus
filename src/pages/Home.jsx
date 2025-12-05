import { Link } from 'react-router-dom'

export default function Home() {
  const year = new Date().getFullYear()
  return (
    <div className="page">
      <h2>Le Nexus Connecté : L’Écho Personnalisé</h2>
      <p>
        Bienvenue dans le portail d’intention du village numérique résistant.
        En {year}, nous avons besoin de renforcer notre canal de communication et de soutien :
        prises de contact, dons, bénévolat et demandes d’information.
      </p>
      <p>
        Choisis ta mission et ouvre un canal vers notre Nexus : ton message sera
        acheminé vers nos druides du NIRD, avec une réponse personnalisée selon ton rôle.
      </p>

      <Link className="primary-btn" to="/nexus">
        Accéder au Nexus connecté
      </Link>
    </div>
  )
}