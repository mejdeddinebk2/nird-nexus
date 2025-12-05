import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const MISSIONS = [
  { value: 'contact', label: 'Établir le contact' },
  { value: 'don', label: 'Offrir un don' },
  { value: 'benevolat', label: 'Rejoindre la guilde des bénévoles' },
  { value: 'infos', label: 'Demander des informations' },
]

const missionDescriptions = {
  contact:
    "Tu ouvres un canal classique : ton message sera transmis à nos agents du village numérique résistant.",
  don:
    "Tu prépares un Don de Ressources : ton soutien alimente les ateliers NIRD, le reconditionnement et la sobriété numérique.",
  benevolat:
    "Tu frappes à la porte de la Guilde des Bénévoles : tu veux offrir du temps, des compétences, de l’énergie.",
  infos:
    "Tu cherches des réponses : ta requête parcourra les circuits du Nexus jusqu’aux druides du NIRD.",
}

export default function ContactPortal() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [mission, setMission] = useState('contact')
  const [amount, setAmount] = useState('')
  const [recurrence, setRecurrence] = useState('unique')
  const [message, setMessage] = useState('')
  const [agree, setAgree] = useState(false)
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)

  const currentYear = new Date().getFullYear()

  const validate = () => {
    const e = {}
    if (!name.trim()) e.name = 'Un nom ou pseudo est requis.'
    if (!email.trim()) e.email = 'Un email est requis.'
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Email invalide.'
    if (mission === 'don' && !amount.trim()) e.amount = 'Montant du don requis.'
    if (!agree) e.agree = 'Merci de consentir au traitement de vos données.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return

    setSending(true)

    // Ici on pourrait appeler une API ; pour le défi on simule juste une petite latence
    setTimeout(() => {
      navigate('/confirmation', {
        state: {
          name,
          mission,
          amount,
          recurrence,
          year: currentYear,
        },
      })
      setSending(false)
    }, 400)
  }

  const renderMissionFields = () => {
    if (mission === 'don') {
      return (
        <>
          <div className="form-row">
            <label htmlFor="amount">Montant du don (en crédits galactiques) 💰</label>
            <input
              id="amount"
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              aria-invalid={!!errors.amount}
            />
            {errors.amount && <div className="error">{errors.amount}</div>}
          </div>
          <div className="form-row">
            <fieldset>
              <legend>Récurrence 🔄</legend>
              <label>
                <input
                  type="radio"
                  name="recurrence"
                  value="unique"
                  checked={recurrence === 'unique'}
                  onChange={() => setRecurrence('unique')}
                />
                Don unique
              </label>
              <label>
                <input
                  type="radio"
                  name="recurrence"
                  value="mensuel"
                  checked={recurrence === 'mensuel'}
                  onChange={() => setRecurrence('mensuel')}
                />
                Mensuel
              </label>
            </fieldset>
          </div>
        </>
      )
    }

    return (
      <div className="form-row">
        <label htmlFor="message">Message pour le Nexus 💬</label>
        <textarea
          id="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
    )
  }

  return (
    <div className="page">
      <div className="context-box">
        <h2>Le Nexus Connecté : Portail d’intention</h2>
        <p>
          Ici, chaque voyageur du village numérique résistant peut choisir sa
          <strong> mission</strong> : prendre contact, soutenir la cause,
          rejoindre la guilde des bénévoles ou demander des informations.
        </p>
        <p>
          Les flux de données sont protégés, validés et prêts à rejoindre nos
          druides du NIRD. L’année du cycle actuel est {currentYear}.
        </p>
      </div>

      <form className="place-card" onSubmit={handleSubmit} noValidate>
        <h2>Choisis ta mission 🎯</h2>

        <p
          style={{
            fontSize: '0.9rem',
            color: '#e5e7eb',
            marginBottom: '0.6rem',
          }}
        >
          {missionDescriptions[mission]}
        </p>

        <div className="form-row">
          <label htmlFor="name">Nom / Pseudo 🧙</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={!!errors.name}
          />
          {errors.name && <div className="error">{errors.name}</div>}
        </div>

        <div className="form-row">
          <label htmlFor="email">Adresse email 📡</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!errors.email}
          />
          {errors.email && <div className="error">{errors.email}</div>}
        </div>

        <div className="form-row">
          <label htmlFor="mission">Mission choisie 🛡️</label>
          <select
            id="mission"
            value={mission}
            onChange={(e) => {
              const value = e.target.value
              setMission(value)

              // auto-suggestions de message pour les missions non-don
              if (value === 'contact' && !message.trim()) {
                setMessage(
                  "Bonjour, j’aimerais prendre contact avec le village numérique résistant pour…",
                )
              }
              if (value === 'benevolat' && !message.trim()) {
                setMessage(
                  "Je souhaite rejoindre la Guilde des Bénévoles. Je peux aider sur…",
                )
              }
              if (value === 'infos' && !message.trim()) {
                setMessage(
                  "Je voudrais en savoir plus sur la démarche NIRD et sur…",
                )
              }
            }}
          >
            {MISSIONS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        {renderMissionFields()}

        <div className="form-row">
          <label className="checkbox">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            Je consens à ce que mon message soit transmis via un tunnel chiffré
            vers le village numérique résistant.
          </label>
          {errors.agree && <div className="error">{errors.agree}</div>}
        </div>

        <button type="submit" className="primary-btn" disabled={sending}>
          {sending ? 'Transmission en cours… ⏳' : 'Envoyer ma requête au Nexus ✉️'}
        </button>
      </form>
    </div>
  )
}