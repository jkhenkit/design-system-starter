# Agora — application de test du design system

Une application minuscule pour vérifier que **votre design system publié sur npm** s'intègre bien
dans un vrai projet.

## Récupérer l'application

1. Sur GitHub, cliquez sur **Use this template → Create a new repository** : nommez le dépôt
   `agora-app`, en public, à votre nom.
2. Clonez-le à côté de votre dossier `agora-ds`, pas dedans (une commande par ligne) :

   ```bash
   git clone https://github.com/<votre-compte>/agora-app.git
   cd agora-app
   ```

3. Dans `LICENSE`, remplacez « Votre Nom » par votre nom.

Choisissez ensuite **une** des deux variantes :

| Variante | Pour qui ? | Ce qu'elle montre |
| --- | --- | --- |
| [`html/`](html/) | Aucune installation, un simple fichier | Le CSS du design system fonctionne seul, avec les classes `ds-…` |
| [`react/`](react/) | Vite + React + TypeScript, le strict nécessaire | Les composants React s'installent et s'importent comme n'importe quelle librairie |

Dans les deux cas, **remplacez `@votre-pseudo/agora-ds` par le nom de votre package**.

## Variante HTML

1. Ouvrez `html/index.html` et remplacez `@votre-pseudo/agora-ds` dans la balise `<link>`.
2. Ouvrez le fichier dans votre navigateur (double-clic), ou servez le dossier :

   ```bash
   npx serve html
   ```

Le CSS est chargé depuis [jsDelivr](https://www.jsdelivr.com/), un CDN qui sert les fichiers de
tous les packages npm publics. Juste après une publication, attendez quelques minutes ou précisez la
version dans l'adresse (`…/agora-ds@0.1.0/dist/styles.css`).

## Variante React

```bash
cd react
npm install
npm install @votre-pseudo/agora-ds
npm run dev
```

La troisième commande installe **votre** package depuis npm : remplacez `@votre-pseudo/agora-ds` par
son nom, ici et dans `src/main.tsx` et `src/App.tsx`.

Pour tester une nouvelle version de votre design system : `npm install @votre-pseudo/agora-ds@latest`.

## Votre mission (TP 1, étape 8)

Reproduisez la **carte d'événement** de la maquette Figma (page *Écrans*) en n'utilisant **que** votre
design system. Son emplacement vous attend dans `html/index.html` ou `react/src/App.tsx`, avec les
classes `carte` et `carte__pied` pour sa mise en page. Si un style manque, ne l'écrivez pas dans l'application : notez-le, il ira dans le
design system.

## Captures et commits

Chaque rendu attend une capture de l'application dans le dossier `captures/`, affichée dans ce README :

| Rendu | Capture |
| --- | --- |
| TP 1 | `captures/tp1-carte.png` : la carte d'événement |
| TP 2 | `captures/tp2-formulaire.png` : le formulaire d'inscription |
| Projet final | `captures/agenda-mobile.png` et `captures/agenda-ordinateur.png` : la page Agenda |

Ajoutez la capture à la fin de ce README :

```markdown
![La carte d'événement avec mon design system](captures/tp1-carte.png)
```

Puis enregistrez et envoyez votre travail :

```bash
git add .
git commit -m "feat(app): reproduire la carte d'événement"
git push
```

Chaque commande Git est expliquée dans le guide
[Git et npm, pas à pas](https://github.com/jkhenkit/design-system-template/blob/main/docs/guide-git-npm.md).
