export const entreprise = {
  nom: 'Tuile & Ardoise',
  adresse: '37220 Crissay-sur-Manse',
  secteur: 'L’Île-Bouchard et environs',
  departement: 'Indre-et-Loire',
  fixe: '02 34 38 12 97',
  mobile: '06 02 35 95 10',
  email: 'contact@tuile-et-ardoise.fr',
  // Vider cette ligne une fois l’entreprise ouverte.
  ouverture: 'Entreprise en cours de création. Ouverture prévue en mars 2027.',
};

export const telephone = (numero: string) => 'tel:+33' + numero.replace(/\s/g, '').slice(1);
export const navigation = [
  { href: '/', label: 'Accueil' },
  { href: '/couverture/', label: 'Couverture' },
  { href: '/charpente/', label: 'Charpente' },
  { href: '/realisations/', label: 'Réalisations' },
];
