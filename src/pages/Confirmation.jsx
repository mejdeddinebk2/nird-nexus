import { useLocation, useNavigate } from 'react-router-dom'

export default function Confirmation() {
  const navigate = useNavigate()
  const location = useLocation()
  const data = location.state || {}
  const name = data.name || 'Voyageur anonyme'
  const mission = data.mission || 'contact'
  const amount = data.amount
  const recurrence = data.recurrence
  const year = data.year || new Date().getFullYear()

  const renderMessage = () => {
    switch (mission) {
      case 'don':
        return (
          <>
            <p>
              Un immense <strong>GG</strong>, {name} ! 🏆 Ton
              <strong> Don de Ressources</strong> 💎 est une bénédiction pour notre
              cause.
            </p>
            <p>
              Montant indiqué : {amount || 'non précisé'} (mode {recurrence || 'unique'}).
              Il aidera à financer nos actions NIRD en {year} : réemploi de matériel,
              ateliers Linux, sobriété numérique dans les classes.
            </p>
          </>
        )
      case 'benevolat':
        return (
          <>
            <p>
              Salutations, {name} ! 👋 Ta volonté de rejoindre la
              <strong> Guilde des Bénévoles</strong> nous touche beaucoup.
            </p>
            <p>
              En {year}, ton énergie pourra renforcer notre village numérique résistant :
              ateliers de reconditionnement, sensibilisation à la sobriété, entraide libre.
            </p>
          </>
        )
      case 'infos':
        return (
          <>
            <p>
              Message bien reçu, {name} ! 🛰️ Ta demande d’informations a été
              transmise à nos druides du NIRD.
            </p>
            <p>
              Ton soutien en {year} est crucial pour comprendre et faire grandir ce
              village numérique résistant. Reste connecté pour suivre nos exploits
              tout au long de l’année {year} !
            </p>
          </>
        )
      case 'contact':
      default:
        return (
          <>
            <p>
              Salutations, {name} ! 👋 Ton message a bien été acheminé vers nos
              serveurs centraux 📡.
            </p>
            <p>
              Nos agents de support du village NIRD te répondront sous peu.
              Ton soutien en {year} est précieux pour défendre l’école contre les Big Tech.
            </p>
          </>
        )
    }
  }

  return (
    <div className="page">
      <div className="place-card">
        <h2>Nexus connecté : mission accomplie ✅</h2>
        {renderMessage()}
        <p>
          Grâce à toi, nous pouvons avancer sur le projet de{' '}
          <strong>village numérique résistant</strong> cette année {year}. Reste
          connecté pour suivre nos exploits tout au long de l’année {year} !
        </p>

        <button
          className="primary-btn"
          type="button"
          onClick={() => navigate('/village')}
        >
          Retourner au village 🏡
        </button>
      </div>
    </div>
  )
}