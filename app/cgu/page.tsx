import '@/app/globals.css'
import Breadcrumb from '@/app/Breadcrumb'
import PublicNav from '@/app/PublicNav'
import PublicPied from '@/app/PublicPied'

// 08/12/2026 (décision de Benjamin) : le site public ne présente plus que l'agence IA. Ces conditions encadrent le site et
// la façon dont naît une prestation (toujours sur proposition écrite). Aucun prix, aucun délai, aucune garantie de résultat
// n'est écrit ici : tout cela est fixé, projet par projet, dans la proposition signée. Le contrat du logiciel, déjà accepté
// par ses abonnés, reste tel quel sur /conditions-logiciel (non lié depuis la vitrine, non indexé).

export const metadata = {
  title: 'Conditions générales',
  description: 'Conditions d’utilisation du site prestiapp.fr et cadre des prestations de l’agence IA Presti.',
  alternates: { canonical: '/cgu' },
}

export default function CGU() {
  return (
    <div className="pub">
    <PublicNav />
    <main className="legal-wrap">
      <Breadcrumb label="Conditions générales" path="/cgu" />
      <h1>Conditions générales</h1>
      <div className="legal-updated">Dernière mise à jour : 8 décembre 2026</div>

      <p>Les présentes conditions encadrent l’utilisation du site <strong>prestiapp.fr</strong> et la manière dont sont conclues les prestations de <strong>Presti</strong>, agence IA éditée par Benjamin Filiot (voir les <a href="/mentions-legales">mentions légales</a>).</p>

      <h2>1. Ce que fait Presti</h2>
      <p>Presti conçoit et met en place, pour des entreprises, des solutions à base d’intelligence artificielle : prise en charge des appels et des messages, préparation des devis et des relances, tableau de bord, branchement sur les outils existants. Chaque solution est construite pour l’activité du client ; une personne de son équipe valide ce qui compte avant tout envoi.</p>

      <h2>2. Une prestation naît d’une proposition écrite</h2>
      <ul>
        <li>Les pages du site présentent nos services ; elles ne constituent pas une offre ferme. Les tableaux de bord, demandes et chiffres montrés sur le site sont des <strong>exemples aux données fictives</strong>.</li>
        <li>Chaque projet fait l’objet d’un échange préalable, puis d’une <strong>proposition écrite</strong> (devis) qui fixe le périmètre, le prix, le calendrier, les conditions de paiement et de suivi. La proposition acceptée par le client fait foi ; en cas de différence avec les présentes conditions, elle prime.</li>
        <li>Nos prestations s’adressent aux <strong>professionnels</strong> agissant dans le cadre de leur activité.</li>
      </ul>

      <h2>3. Prise de rendez-vous et formulaire</h2>
      <p>Le bouton « Parlons de votre activité » ouvre la prise de rendez-vous ou notre formulaire de contact. Un rendez-vous ou un message n’engage ni le client ni Presti. Lorsque la réservation passe par un service tiers de prise de rendez-vous, ses propres conditions s’appliquent à la réservation. Les données transmises sont traitées comme décrit dans notre <a href="/confidentialite">politique de confidentialité</a>.</p>

      <h2>4. Utilisation du site</h2>
      <p>Le site s’utilise de façon loyale : il est interdit d’en perturber le fonctionnement, d’y envoyer des contenus illicites ou des envois automatisés abusifs, ou d’en extraire massivement le contenu. Presti peut faire évoluer le site et ces conditions ; la version applicable est celle en ligne au moment de la consultation.</p>

      <h2>5. Propriété intellectuelle</h2>
      <p>La marque « Presti », les textes, visuels, interfaces et le code du site sont protégés et restent la propriété de l’éditeur, sauf mention contraire. Toute reproduction sans autorisation écrite préalable est interdite. Les droits sur les réalisations livrées à un client sont fixés dans sa proposition.</p>

      <h2>6. Responsabilité</h2>
      <p>Les informations du site sont fournies à titre indicatif ; Presti s’efforce de les tenir exactes et à jour, sans garantie d’absence d’erreur ou d’interruption du site. Les engagements de Presti envers un client sont ceux écrits dans sa proposition acceptée.</p>

      <h2 id="support">7. Nous joindre</h2>
      <p>Par <a href="/contact">la page « Nous écrire »</a> ou aux coordonnées des <a href="/mentions-legales">mentions légales</a>. Les clients disposent en plus des modalités de suivi prévues dans leur proposition.</p>

      <h2 id="litiges">8. Droit applicable et litiges</h2>
      <p>Les présentes conditions sont soumises au droit français. En cas de désaccord, écrivez-nous d’abord : nous cherchons une solution amiable. À défaut, le litige est porté devant les juridictions compétentes selon les règles de droit commun.</p>

      <p>Les clients qui ont souscrit un service de Presti avant le 8 décembre 2026 restent régis par les conditions acceptées lors de leur souscription, qui leur sont communiquées sur simple demande.</p>

      <p style={{ marginTop: '2.4rem' }}><a href="/confidentialite">Politique de confidentialité</a> · <a href="/mentions-legales">Mentions légales</a></p>
    </main>
    <PublicPied />
    </div>
  )
}
