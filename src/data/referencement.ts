import { entreprise } from './entreprise';

export const pages = {
  accueil: {
    title: 'Couvreur et charpentier près de L’Île-Bouchard | Tuile & Ardoise',
    description: ('Couverture en ardoise et en tuiles, charpente traditionnelle dans un rayon de ' + entreprise.secteur + '. ' + entreprise.ouverturePrevue).trim(),
  },
  couverture: {
    title: 'Couvreur à Crissay-sur-Manse | Tuile & Ardoise',
    description: 'Pose, rénovation et réparation de toitures en ardoise ou en tuiles près de L’Île-Bouchard. Gouttières, zinguerie et fenêtres de toit.',
  },
  charpente: {
    title: 'Charpentier près de L’Île-Bouchard | Tuile & Ardoise',
    description: 'Charpente traditionnelle en bois, rénovation et adaptation de la structure pour une ouverture de toit à Crissay-sur-Manse et dans les environs.',
  },
  contact: {
    title: 'Devis toiture et charpente à Crissay-sur-Manse | Tuile & Ardoise',
    description: 'Demandez un devis gratuit pour vos travaux de toiture dans un rayon de ' + entreprise.secteur + ', de L’Île-Bouchard à Chinon.',
  },
  realisations: {
    title: 'Couverture et charpente en Indre-et-Loire | Nos réalisations',
    description: 'Les premières photos de chantier sont à venir. Découvrez nos métiers de couvreur et de charpentier près de L’Île-Bouchard.',
  },
};
