## Semaine 6 : Exercice – Mini-projet intégrateur Angular

### Consigne de l’exercice

Demande au stagiaire de réaliser un mini-portfolio en Angular, en réutilisant les acquis des semaines précédentes.  
**Objectifs :**
- Structurer une application Angular complète et cohérente
- Mettre en œuvre l’ensemble des compétences : composants, interactivité, gestion de l’état, accessibilité, bonnes pratiques, et configuration zoneless
- Présenter et expliquer son travail à l’oral ou à l’écrit

---

### Cahier des charges du mini-portfolio

- **Page d’accueil personnalisée** avec présentation (nom, photo, bio courte)
- **Section “Projets”** listant au moins 3 projets fictifs ou réels (titre, description, image, lien)
- **Section “Contact”** avec un formulaire pour envoyer un message (affiché dynamiquement)
- **Navigation** simple entre les sections (menu ou boutons)
- **Design responsive** et agréable
- **Accessibilité** : labels, navigation clavier, contrastes, balises sémantiques

---

### Correction attendue (exemple d’architecture et de code)

#### 1. Structure des composants

```
src/
  app/
    app.component.ts/html
    header/
    home/
    projects/
    contact/
    message-form/
    navbar/
```

#### 2. Exemple de routing (app-routing.module.ts)

```typescript
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProjectsComponent } from './projects/projects.component';
import { ContactComponent } from './contact/contact.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'projets', component: ProjectsComponent },
  { path: 'contact', component: ContactComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
```

#### 3. Exemple de navbar.component.html

```html
<nav>
  <a routerLink="/">Accueil</a>
  <a routerLink="/projets">Projets</a>
  <a routerLink="/contact">Contact</a>
</nav>
```

#### 4. Exemple de projects.component.ts/html

**projects.component.ts**

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html'
})
export class ProjectsComponent {
  projects = [
    {
      title: 'Site vitrine',
      description: 'Un site vitrine pour une association locale.',
      image: 'assets/projet1.jpg',
      link: 'https://exemple.com/vitrine'
    },
    {
      title: 'Application To-Do',
      description: 'Gestionnaire de tâches avec Angular.',
      image: 'assets/projet2.jpg',
      link: 'https://exemple.com/todo'
    },
    {
      title: 'Blog personnel',
      description: 'Un blog responsive pour partager des articles.',
      image: 'assets/projet3.jpg',
      link: 'https://exemple.com/blog'
    }
  ];
}
```

**projects.component.html**

```html
<h2>Mes projets</h2>
<div class="projects-list">
  <div *ngFor="let project of projects" class="project-card">
    <img [src]="project.image" [alt]="project.title">
    <h3>{{ project.title }}</h3>
    <p>{{ project.description }}</p>
    <a [href]="project.link" target="_blank" rel="noopener">Voir le projet</a>
  </div>
</div>
```

#### 5. Exemple de contact/message-form.component.html

```html
<h2>Contactez-moi</h2>
<app-message-form></app-message-form>
```

**message-form.component.ts/html** : (identique à la semaine 5)

---

#### 6. Points à vérifier

- **Navigation fluide** entre les sections
- **Affichage dynamique** des projets et du message envoyé
- **Responsive design** (test sur mobile et desktop)
- **Accessibilité** (labels, alt, navigation clavier)
- **Configuration zoneless** toujours active
- **Présentation orale ou écrite** claire du projet, des choix techniques et des difficultés rencontrées

---

### Bénéfices pédagogiques

Cet exercice permet au stagiaire de :
- Consolider l’ensemble des compétences front-end et Angular acquises
- S’initier à la structuration d’une vraie application
- Prendre confiance en sa capacité à livrer un projet complet et maintenable

---

**Ce mini-projet constitue une excellente synthèse de tout le parcours, valorisable dans un portfolio ou lors d’un entretien.**

---
### Sources
- [Angular](https://angular.dev/overview)