// Informations destinées à être publiques. Ne pas saisir ici de documents privés.
// En mode brouillon les pages et leurs liens ne sont visibles que via npm run dev.
export const brouillon = false;
export const afficherMentions = import.meta.env.DEV || !brouillon;

export const editeur = {
  nom: 'Jérome Roy',
  adresseComplete: '3 Le Boisaudais, 37220 Crissay-sur-Manse',
  denominationPrevue: 'Tuile&Ardoise',
  hebergeur: 'Cloudflare, Inc.',
  adresseHebergeur: '101 Townsend Street, San Francisco, CA 94107, États-Unis',
  telHebergeur: '+1 650 319 8930',
  conservation: 'Pour les demandes sans suite, les échanges sont conservés au maximum douze mois après votre dernier contact. Si certaines pièces sont nécessaires au respect d’une obligation légale ou à la gestion d’un litige, elles sont conservées séparément pendant la durée requise.',
  mediateur: { nom: '', adresse: '', site: '' },
};

// Barème TTC pour les particuliers. Supprimer les prestations non proposées.
// Indiquer expressément les frais nuls et les conditions des forfaits.
export const bareme = [
  ['Établissement du devis', 'Gratuit'],
  ['Main-d’œuvre', ''],
  ['Décompte du temps', ''],
  ['Déplacement et zones desservies', ''],
  ['Recherche d’infiltration et bâchage', ''],
  ['Réparations de toiture', ''],
  ['Entretien et démoussage', ''],
  ['Gouttières et évacuation des eaux pluviales', ''],
  ['Fournitures et moyens d’accès', ''],
  ['Majorations et autres frais', ''],
];

export const infos = [
  {slug:'mentions-legales', label:'Mentions légales', description:'Éditeur, hébergement, crédits et contacts du site Tuile & Ardoise.'},
  {slug:'confidentialite', label:'Confidentialité et cookies', description:'Utilisation des informations de contact et des données de navigation sur le site Tuile & Ardoise.'},
  {slug:'tarifs', label:'Tarifs et médiation', description:'Gratuité du devis, préparation de votre projet et modalités de réclamation avant l’ouverture de Tuile & Ardoise.'},
];
