export const entreprise = {
  nom: 'Tuile & Ardoise',
  adresse: '37220 Crissay-sur-Manse',
  commune: 'Crissay-sur-Manse',
  rayonKm: 30,
  // Point de référence public de la commune (mairie, API Découpage administratif).
  centre: { latitude: 47.1481, longitude: 0.4864 },
  exemples: ['L’Île-Bouchard', 'Saint-Épain', 'Sainte-Maure-de-Touraine', 'Azay-le-Rideau', 'Chinon', 'Richelieu'],
  get secteur() {
    return this.rayonKm + ' km autour de ' + this.commune;
  },
  get communesCitees() {
    return new Intl.ListFormat('fr', { type: 'conjunction' }).format(this.exemples);
  },
  departement: 'Indre-et-Loire',
  fixe: '02 34 38 12 97',
  mobile: '06 02 35 95 10',
  email: 'contact@tuile-et-ardoise.fr',
  // Vider cette ligne une fois l’entreprise ouverte.
  ouverturePrevue: 'Ouverture prévue en mars 2027.',
  get ouverture() {
    return this.ouverturePrevue ? 'Entreprise en cours de création. ' + this.ouverturePrevue : '';
  },
};

export const telephone = (numero: string) => 'tel:+33' + numero.replace(/\s/g, '').slice(1);
export const navigation = [
  { href: '/', label: 'Accueil' },
  { href: '/couverture/', label: 'Couverture' },
  { href: '/charpente/', label: 'Charpente' },
  { href: '/realisations/', label: 'Réalisations' },
];
