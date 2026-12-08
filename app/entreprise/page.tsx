import { permanentRedirect } from 'next/navigation'

// 08/12/2026 (mission M5 de site-presti) : /entreprise est fusionnée avec l'accueil de l'agence (décision de Benjamin du 08/12 : le site ne
// parle plus que de l'agence IA). Les solutions par métier et par niveau sont sur /#solutions ; une page par métier : /artisans et
// /grossistes-fabricants. La redirection est permanente : les liens existants (cadrage, signatures, tunnel d'abonnement) ne cassent pas.
export default function Entreprise() {
  permanentRedirect('/#solutions')
}
