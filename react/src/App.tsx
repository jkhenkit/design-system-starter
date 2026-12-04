import { useState } from 'react';
// 2. Les composants de VOTRE design system (remplacez le nom du package).
import { Button, Chip, Divider, Text } from '@votre-pseudo/agora-ds';

export function App() {
  const [sombre, setSombre] = useState(false);
  const [inscrit, setInscrit] = useState(false);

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

      {/* 3. La carte d'événement de la maquette, uniquement avec le design system */}
      <article className="carte">
        <Chip status="info">Nouveau</Chip>
        <Text as="h2" variant="heading-sm">
          Conférence : les métiers du design system
        </Text>
        <Text variant="body-sm" tone="subtle">
          Mer. 13 janv. · 10h00 · Amphi A
        </Text>
        <Divider />
        <div className="carte__pied">
          <Chip>Gratuit</Chip>
          <Button size="sm" disabled={inscrit} onClick={() => setInscrit(true)}>
            {inscrit ? 'Inscrit·e' : "S'inscrire"}
          </Button>
        </div>
      </article>

      <Button variant="tertiary" size="sm" onClick={basculerTheme}>
        {sombre ? 'Passer en thème clair' : 'Passer en thème sombre'}
      </Button>
    </main>
  );
}
