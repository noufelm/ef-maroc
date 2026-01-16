# Page de Maintenance / Maintenance Page

Une page de maintenance simple et élégante en français pour informer vos visiteurs que votre site est temporairement indisponible.

A simple and elegant maintenance page in French to inform your visitors that your site is temporarily unavailable.

## 📋 Fonctionnalités / Features

- ✨ Design moderne et responsive
- ⏱️ Compte à rebours dynamique
- 🎨 Dégradé de couleurs attrayant
- 📱 Compatible mobile, tablette et desktop
- 🌐 Entièrement en français

## 🚀 Installation

1. Clonez ce dépôt :
```bash
git clone https://github.com/votre-username/maintenance-page.git
cd maintenance-page
```

2. Ouvrez `index.html` dans votre navigateur ou déployez sur votre serveur web.

## 🛠️ Configuration

### Modifier le compte à rebours

Dans le fichier `script.js`, ajustez la durée de maintenance :

```javascript
// Exemple: maintenance se termine dans 2 heures
const countdownDate = new Date().getTime() + (2 * 60 * 60 * 1000);

// Ou définissez une date spécifique
const countdownDate = new Date('2026-01-20 15:00:00').getTime();
```

### Personnaliser les couleurs

Dans le fichier `styles.css`, modifiez le dégradé :

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## 📂 Structure du Projet

```
maintenance-page/
│
├── index.html      # Page HTML principale
├── styles.css      # Feuille de styles
├── script.js       # Script JavaScript pour le compte à rebours
└── README.md       # Documentation
```

## 🌐 Déploiement

### GitHub Pages

1. Créez un nouveau dépôt sur GitHub
2. Poussez votre code :
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/votre-username/maintenance-page.git
git push -u origin main
```

3. Allez dans les paramètres de votre dépôt → Pages
4. Sélectionnez la branche `main` et le dossier racine `/`
5. Votre page sera disponible à `https://votre-username.github.io/maintenance-page`

### Serveur Web

Uploadez simplement tous les fichiers dans le répertoire racine de votre serveur web.

## 🎨 Personnalisation

Cette page est conçue pour être facilement personnalisable. Vous pouvez modifier :

- Les textes dans `index.html`
- Les couleurs et le style dans `styles.css`
- Le comportement du timer dans `script.js`

## 📱 Compatibilité

- Chrome (dernière version)
- Firefox (dernière version)
- Safari (dernière version)
- Edge (dernière version)
- Responsive sur tous les appareils

## 📄 Licence

Ce projet est libre d'utilisation. Modifiez-le selon vos besoins !

## 👨‍💻 Auteur

Créé avec ❤️ pour fournir une solution simple et professionnelle de page de maintenance.

---

**Note**: N'oubliez pas de modifier l'année dans le footer et d'ajuster le compte à rebours selon vos besoins !
