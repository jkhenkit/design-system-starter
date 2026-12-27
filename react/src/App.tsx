import { useState } from 'react';
// 2. Les composants de VOTRE design system (remplacez le nom du package).
import { Button, Text } from '@votre-pseudo/agora-ds';

export function App() {
  const [sombre, setSombre] = useState(false);

  const basculerTheme = () => {
    const suivant = !sombre;
    document.documentElement.dataset.theme = suivant ? 'dark' : 'light';
    setSombre(suivant);
  };

  return (
    <main className="page">
      <header>
        <Text as="h1" variant="heading-lg" tone="brand">
          Agora
        </Text>
        <Text tone="subtle">L'agenda des événements du campus</Text>
      </header>

      {/* 3. À vous : reproduisez ici la carte d'événement de la maquette (TP 1, étape 8),
             uniquement avec vos composants : importez aussi Chip et Divider.
             Les classes « carte » et « carte__pied » d'app.css la mettent déjà en page. */}
      <article className="carte">
        <Text tone="subtle">Votre carte d'événement</Text>
      </article>

      <Button variant="tertiary" size="sm" onClick={basculerTheme}>
        {sombre ? 'Passer en thème clair' : 'Passer en thème sombre'}
      </Button>
    </main>
  );
}
