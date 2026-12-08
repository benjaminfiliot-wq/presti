import { permanentRedirect } from 'next/navigation'

// 08/12/2026 (mission M5 de site-presti) : /offres ne présentait que le SaaS (Essai, Studio, Signature, crédits, site à 300 €, maquette) ;
// il sort du site public (décision de Benjamin du 08/12). La page de l'agence la plus proche est la section des solutions de l'accueil.
// Le tunnel de paiement (/abonnement) et la console restent, simplement plus liés depuis la vitrine.
export default function Offres() {
  permanentRedirect('/#solutions')
}
