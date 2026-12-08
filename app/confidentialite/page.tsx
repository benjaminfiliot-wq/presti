import '@/app/globals.css'
import Breadcrumb from '@/app/Breadcrumb'
import PublicNav from '@/app/PublicNav'
import PublicPied from '@/app/PublicPied'
import NePasCompter from './NePasCompter'
import { actif } from '@/lib/flags'
import { MOIS_AUDIENCE } from '@/lib/audience'
import { NOTICE_URL } from '@/lib/agents/acquisition/contrat'

// 08/12/2026 (décision de Benjamin) : le site public ne présente plus que l'agence IA. Cette politique ne décrit que ce que
// le site collecte : le formulaire de contact (app/api/contact → e-mail Resend, et table demandes_demo sur Supabase quand le
// drapeau demandesDemo est levé), la prise de rendez-vous (Cal.com, lib/rdvEntreprise.ts), la mesure d'audience sans cookie
// (lib/audience.ts) et la prospection (#prospection : l'agent PrestiRecenseur y renvoie, lib/agents/acquisition/contrat.ts).
// La politique du logiciel, déjà acceptée par ses abonnés, reste telle quelle sur /confidentialite-logiciel (non liée, non indexée).

export const metadata = {
  title: 'Politique de confidentialité',
  description: 'Les données que le site prestiapp.fr collecte, pourquoi, combien de temps, et vos droits.',
  alternates: { canonical: '/confidentialite' },
}

export default function Confidentialite() {
  return (
    <div className="pub">
    <PublicNav />
    <main className="legal-wrap">
      <Breadcrumb label="Confidentialité" path="/confidentialite" />
      <h1>Politique de confidentialité</h1>
      <div className="legal-updated">Dernière mise à jour : 8 décembre 2026 · Conforme au RGPD</div>

      <p>Cette politique explique quelles données le site <strong>prestiapp.fr</strong> collecte, pourquoi, combien de temps nous les gardons, et quels sont vos droits.</p>

      <h2>1. Responsable du traitement</h2>
      <p>Le responsable du traitement est <strong>Benjamin Filiot</strong> (Presti, agence IA), 17230 Marans, France — joignable à <a href="mailto:benjaminfiliot+presti@gmail.com">benjaminfiliot+presti@gmail.com</a> ou par <a href="/contact">le formulaire de contact</a> (coordonnées complètes dans les <a href="/mentions-legales">mentions légales</a>).</p>

      <h2>2. Les données que nous collectons</h2>
      <ul>
        <li><strong>Formulaire de contact</strong> : votre nom, votre adresse e-mail, le nom de votre entreprise s’il est indiqué, et votre message (dont les précisions que vous choisissez de donner sur votre activité).</li>
        <li><strong>Prise de rendez-vous</strong> : quand vous réservez un échange, les informations saisies sur la page de réservation (nom, adresse e-mail, créneau, message éventuel).</li>
        <li><strong>Données techniques</strong> : les journaux de connexion tenus par notre hébergeur, strictement nécessaires au fonctionnement et à la sécurité du site.</li>
        {actif('audience') ? <li><strong>Mesure d’audience</strong> : des statistiques de visite sans cookie (voir <a href="#audience">§ 7</a>).</li> : null}
      </ul>
      <p>Nous ne demandons sur ce site ni mot de passe, ni moyen de paiement.</p>

      <h2>3. Pourquoi, et sur quelle base</h2>
      <ul>
        <li>Répondre à votre demande, organiser un échange et vous préparer une proposition — <em>mesures précontractuelles prises à votre demande</em>.</li>
        <li>Assurer la sécurité du site et éviter les envois abusifs — <em>intérêt légitime</em>.</li>
        {actif('audience') ? <li>Mesurer la fréquentation des pages publiques, en statistiques anonymes — <em>intérêt légitime</em>.</li> : null}
        <li>Contacter des entreprises à titre professionnel pour leur présenter nos services (voir <a href="#prospection">§ 8</a>) — <em>intérêt légitime</em>.</li>
      </ul>

      <h2>4. Destinataires et prestataires</h2>
      <p>Vos données sont lues par l’équipe de Presti, et par nos prestataires techniques, chacun pour ce qui lui est nécessaire :</p>
      <ul>
        <li><strong>Vercel</strong> — hébergement du site — <em>États-Unis</em></li>
        <li><strong>Supabase</strong> — base de données — <em>Union européenne (Francfort)</em></li>
        <li><strong>Resend</strong> — acheminement de votre message jusqu’à notre boîte e-mail — <em>États-Unis</em></li>
        <li><strong>Cal.com</strong> — prise de rendez-vous, quand vous réservez un échange — <em>États-Unis</em></li>
      </ul>
      <p>Les transferts hors de l’Union européenne sont encadrés par les <strong>clauses contractuelles types</strong> de la Commission européenne. Aucune de vos données n’est vendue ni cédée.</p>

      <h2>5. Combien de temps</h2>
      <p>Une demande de contact ou de rendez-vous est conservée le temps de lui répondre et, si aucun projet ne s’ensuit, <strong>au plus 3 ans après notre dernier échange</strong>. Si un projet s’ensuit, les données nécessaires à la relation sont conservées le temps de celle-ci, puis selon les durées imposées par la loi (pièces comptables : 10 ans){actif('audience') ? <> ; le détail des visites mesurées, <strong>{MOIS_AUDIENCE} mois</strong></> : null}.</p>

      <h2>6. Vos droits</h2>
      <p>Vous disposez des droits d’<strong>accès</strong>, de <strong>rectification</strong>, d’<strong>effacement</strong>, de <strong>limitation</strong>, de <strong>portabilité</strong> et d’<strong>opposition</strong>. Pour les exercer : <a href="mailto:benjaminfiliot+presti@gmail.com">benjaminfiliot+presti@gmail.com</a> ou <a href="/contact">le formulaire de contact</a>. Vous pouvez aussi introduire une réclamation auprès de la <strong>CNIL</strong> (<a href="https://www.cnil.fr" target="_blank" rel="noopener">cnil.fr</a>).</p>

      <h2 id="audience">7. Cookies{actif('audience') ? ' et mesure d’audience' : ''}</h2>
      <p>Le site ne dépose aucun cookie publicitaire{actif('audience') ? ', et aucun cookie ne sert à mesurer l’audience' : ''}.</p>
      {actif('audience') ? (
        <>
          <p>Sur les principales pages publiques de prestiapp.fr, nous comptons les visites nous-mêmes, <strong>sans cookie, sans traceur et sans prestataire de mesure</strong>. Pour chaque page vue, nous enregistrons la page, le site d’où vous arrivez (son nom seulement) ou la campagne de nos propres liens, le type d’appareil, la famille de navigateur et le pays déduit par notre hébergeur.</p>
          <p><strong>Votre adresse IP n’est pas enregistrée.</strong> Le temps de la requête, elle sert à calculer deux empreintes qui changent chaque jour : l’une pour compter les visiteurs du jour sans compter deux fois la même personne, l’autre pour limiter les envois abusifs. Toutes deux sont effacées le lendemain. Le détail des vues est supprimé au bout de {MOIS_AUDIENCE} mois ; seuls restent des totaux par jour.</p>
          <p>Vous pouvez vous y opposer : un navigateur qui envoie le signal « Global Privacy Control » ou « Do Not Track » n’est jamais compté, et ce bouton retire le vôtre.</p>
          <NePasCompter />
        </>
      ) : null}

      <h2 id="prospection">8. Prospection des professionnels</h2>
      <p>Presti contacte des entreprises, en tant que professionnelles, pour leur présenter des services en rapport avec leur activité. Nous n’utilisons que des informations professionnelles publiques (dénomination, SIREN, adresse, activité, site web, coordonnées professionnelles publiées). Chaque message dit qui nous sommes et comment refuser : répondez « STOP » et l’entreprise est retirée de nos envois, sur tous les canaux. Vous pouvez aussi exercer vos droits auprès du responsable indiqué au § 1.</p>
      {NOTICE_URL ? <p>Le détail complet (sources, prestataires, durées, historique des envois) est dans notre <a href={NOTICE_URL} target="_blank" rel="noopener">notice de prospection</a>.</p> : null}
      <p>Notre robot de lecture, <strong>PrestiRecenseur</strong>, lit au plus une page par seconde et respecte robots.txt. Pour le bloquer, ajoutez à votre fichier robots.txt : <code>User-agent: PrestiRecenseur</code> puis <code>Disallow: /</code>.</p>

      <p style={{ marginTop: '2.4rem' }}><a href="/cgu">Conditions générales</a> · <a href="/mentions-legales">Mentions légales</a></p>
    </main>
    <PublicPied />
    </div>
  )
}
