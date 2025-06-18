## Semaine 4 : Exercice Git, Accessibilité et Bonnes Pratiques

### Consigne de l’exercice

1. **Initialiser un dépôt Git pour le projet**
    - Créer un dépôt local, faire un premier commit avec les fichiers existants.
    - Ajouter un fichier `.gitignore` pour ignorer les fichiers inutiles (ex : `node_modules/`, fichiers temporaires…).

2. **Travailler avec les branches**
    - Créer une branche nommée `ameliorations`.
    - Sur cette branche, apporter au moins une amélioration au projet (ex : meilleure mise en page, ajout d’un nouveau centre d’intérêt, correction d’un bug JS, etc.).
    - Fusionner la branche `ameliorations` dans la branche principale (`main` ou `master`) après validation.

3. **Améliorer l’accessibilité de la page**
    - Vérifier que toutes les images ont un attribut `alt` pertinent.
    - S’assurer que le contraste texte/fond est suffisant.
    - Vérifier que la navigation au clavier fonctionne (tabulation sur les liens, boutons, champs de formulaire).
    - Ajouter des labels explicites aux champs de formulaire.

---

### Correction attendue

#### 1. Initialisation git

```bash
git init
git add .
git commit -m "Initialisation du projet de présentation"
echo "node_modules/" > .gitignore
git add .gitignore
git commit -m "Ajout du fichier .gitignore"
```

#### 2. Gestion des branches

```bash
git checkout -b ameliorations
# Apporter une modification, par exemple :
# - Ajouter un nouveau centre d’intérêt dans la liste
# - Améliorer le style CSS
git add .
git commit -m "Ajout d'un centre d’intérêt et amélioration du style"
git checkout main
git merge ameliorations
```

#### 3. Accessibilité (extraits de code)

- **Images avec attribut `alt` descriptif :**
  ```html
  <img src="photo.jpg" alt="Photo de Prénom Nom" class="photo">
  ```

- **Contraste suffisant :**
    - Utiliser des couleurs de texte et de fond qui respectent un ratio de contraste d’au moins 4.5:1.
    - Exemple dans le CSS :
      ```css
      body {
        background: #f0f4f8;
        color: #222;
      }
      h1, h2 {
        color: #1a73e8;
      }
      ```

- **Navigation clavier :**
    - Tous les éléments interactifs (boutons, liens, champs de formulaire) sont accessibles via la touche Tab.
    - Les boutons et liens sont créés avec les balises `<button>` et `<a>`.

- **Labels explicites pour les champs de formulaire :**
  ```html
  <form id="messageForm">
      <label for="message">Votre message :</label>
      <input type="text" id="message" name="message" required aria-label="Votre message">
      <button type="submit">Envoyer</button>
  </form>
  ```

---

### Points à vérifier

- Le dépôt Git contient un historique clair des modifications.
- Les branches sont bien utilisées pour isoler les améliorations.
- Les images, liens et formulaires sont accessibles (test avec un lecteur d’écran ou la navigation clavier).
- Les contrastes et labels sont conformes aux recommandations d’accessibilité.

---

**Bénéfices pour le stagiaire :**  
Cet exercice lui permet de découvrir le versioning, la collaboration via les branches, et d’adopter des réflexes d’accessibilité essentiels au métier de développeur front-end moderne.

---
### Sources
 - [Accessibilité](https://www.w3.org/WAI/ARIA/apg/patterns/) 
 - [Contrast Checker](https://webaim.org/resources/contrastchecker/)
 - [RGAA](https://accessibilite.numerique.gouv.fr/)
 - [Git](https://cyberinstitut.fr/git-guide-complet-debutants/)