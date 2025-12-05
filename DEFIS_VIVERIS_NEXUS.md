# Défi 2 – Le Nexus Connecté : L’Écho Personnalisé

## 1. Application et accès

- URL de l’application : https://nird-village.vercel.app
- Le formulaire d’interaction dynamique est accessible via le lien **« Nexus connecté »** dans la barre de navigation.
- Chemin direct : `/nexus`
- La zone de confirmation personnalisée est accessible après envoi du formulaire, via la route `/confirmation`.

---

## 2. Description de la réalisation

### 2.1. Formulaire d’Interaction Dynamique

Le formulaire, appelé **« Le Nexus Connecté : Portail d’intention »**, permet à l’utilisateur de choisir une **mission** :

- **Établir le contact** 📞
- **Offrir un don** 💰
- **Rejoindre la guilde des bénévoles** 🛡️
- **Demander des informations** ❓

En fonction de la mission choisie, les champs affichés s’adaptent :

- Champs communs :
  - Nom / Pseudo
  - Adresse email (avec validation de format)
  - Case de consentement au traitement des données

- Champs spécifiques :
  - Pour *Établir le contact* et *Demander des informations* :
    - Zone de texte « Message pour le Nexus »
  - Pour *Rejoindre la guilde des bénévoles* :
    - Zone de texte pré‑remplie pour expliquer comment l’utilisateur souhaite aider
  - Pour *Offrir un don* :
    - Montant du don (champ numérique)
    - Récurrence (radio : don unique / mensuel)

Un **résumé narratif** dynamique sous le titre du formulaire décrit la mission en cours (ex. : “Tu ouvres un canal classique…”, “Tu frappes à la porte de la Guilde des Bénévoles…”).

### 2.2. Validation et sécurité du flux

- Les champs obligatoires (nom, email, montant pour un don, consentement) sont vérifiés côté client.
- L’email est validé par une expression régulière.
- Le formulaire ne peut pas être soumis sans consentement explicite (case à cocher).
- Un état « Transmission en cours… » s’affiche brièvement pour simuler le passage par un « tunnel chiffré » et améliorer l’UX.
- Aucun secret (clé API) n’est envoyé côté client ni stocké dans le dépôt : le traitement se fait localement.

### 2.3. Page de confirmation personnalisée

Après soumission, l’utilisateur est redirigé vers `/confirmation`, qui affiche :

- Son **nom / pseudo**.
- Sa **mission spécifique** (contact, don, bénévolat, information).
- Pour la mission *Don* :
  - le **montant** du don,
  - la **récurrence** (unique / mensuel),
  - un message expliquant l’impact sur les actions NIRD.
- L’**année du cycle actuel** (calculée dynamiquement via `new Date().getFullYear()`), intégrée dans plusieurs phrases :

Exemples :
- « Ton soutien en 2025 est précieux pour défendre l’école contre les Big Tech. »
- « En 2025, ton énergie pourra renforcer notre village numérique résistant. »
- « Grâce à toi, nous pouvons avancer sur le projet de village numérique résistant cette année 2025. »
- « Reste connecté pour suivre nos exploits tout au long de l’année 2025 ! »

La confirmation propose un bouton pour **retourner au village**.

---

## 3. Innovation / Originalité (20 pts)

- Le formulaire est présenté comme un **« Nexus connecté »** dans l’univers du **village numérique résistant** :
  - vocabulaire narratif (Nexus, guilde des bénévoles, don de ressources, druides du NIRD),
  - style proche d’un jeu de rôle / univers héroïque comme dans l’énoncé (missions, quêtes).
- Le résumé de la mission est dynamiquement mis à jour et décrit de façon immersive ce que fait l’utilisateur.
- L’intégration avec le reste du site (fond dégradé NIRD, mêmes couleurs, même ton) donne un ensemble cohérent, à la fois sérieux (transition NIRD) et ludique.

---

## 4. Normes d’accessibilité (20 pts)

- Navigation accessible au clavier :
  - Lien « Aller au contenu principal » (skip‑link) au début de la page (`href="#main-content"`).
  - Champs de formulaire focusables avec styles visibles.
- Usage correct des labels :
  - Attributs `htmlFor` et `id` pour lier les labels aux champs.
  - `fieldset` / `legend` pour regrouper les boutons radio de récurrence.
- Messages d’erreur textuels affichés sous les champs invalides (`div.error`).
- Contraste suffisant :
  - Cartes bleu foncé avec texte blanc cassé,
  - Boutons de quiz foncés avec texte clair,
  - Boutons actifs en dégradé NIRD bien lisibles.
- Le formulaire utilise `noValidate` mais implémente sa propre validation pour contrôler précisément les messages affichés.

---

## 5. Thème de l’année dans le formulaire et les retours (20 pts)

Le thème de la Nuit 2025 (NIRD / village numérique résistant / fin de Windows 10 / dépendance aux Big Tech) est intégré à plusieurs niveaux :

- Vocabulaire :
  - “village numérique résistant”, “druides du NIRD”, “Guilde des Bénévoles”, “Don de Ressources”.
- Phrases explicites dans le portail :
  - “Les flux de données sont protégés, validés et prêts à rejoindre nos druides du NIRD.”
- Phrases explicites dans la confirmation :
  - “Ton soutien en [année actuelle] est précieux pour défendre l’école contre les Big Tech.”
  - “Il aidera à financer nos actions NIRD : réemploi de matériel, ateliers Linux, sobriété numérique…”
  - “Grâce à toi, nous pouvons avancer sur le projet de village numérique résistant cette année [année actuelle].”
  - “Reste connecté pour suivre nos exploits tout au long de l’année [année actuelle] !”

L’année est calculée dynamiquement pour ne pas être figée.

---

## 6. UX intuitive et efficace (10 pts)

- Le formulaire est organisé en blocs lisibles :
  - info de contexte en haut,
  - section “Choisis ta mission” avec champs groupés,
  - résumé dynamique sous le titre,
  - consentement en bas.
- Pré‑remplissage du champ message selon la mission (contact / bénévolat / infos) pour guider l’utilisateur.
- Bouton d’envoi avec feedback “Transmission en cours… ⏳” pour indiquer que l’action est prise en compte.
- Post‑soumission, l’utilisateur n’est pas laissé dans le vide :
  - message personnalisé,
  - rappel de l’impact concret,
  - bouton de retour au village.
