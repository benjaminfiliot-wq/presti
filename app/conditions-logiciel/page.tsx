import '@/app/globals.css'
import Breadcrumb from '@/app/Breadcrumb'
import PublicNav from '@/app/PublicNav'
import PublicPied from '@/app/PublicPied'
import { TRAITEMENTS, SOUS_TRAITANTS, DESTINATAIRES_PUBLICS } from '@/lib/legalArtisan'
import { ESSAI_JOURS } from '@/lib/plans'
import { DELAI_LIVRAISON_JOURS_OUVRES, PRIX_PACK_STUDIO_TEXTE, VIDEOS_PACK_STUDIO } from '@/lib/studio/offre'

export const metadata = {
  title: 'Conditions générales du logiciel Presti',
  // 08/12/2026 : le site public ne présente plus que l'agence IA. Ce texte reste, mot pour mot, le contrat du logiciel déjà accepté
  // par ses abonnés (inscription, abonnement, commandes) ; il n'est plus lié depuis la vitrine et n'est pas indexé.
  robots: { index: false, follow: false },
  // Sans cette ligne, la canonique du layout racine ('/') s'applique : la page se déclare
  // comme étant l'accueil, alors qu'elle figure au sitemap — donc jamais indexée.
  alternates: { canonical: '/conditions-logiciel' },
}

const Back = () => <Breadcrumb label="Conditions générales du logiciel" path="/conditions-logiciel" />

export default function CGU() {
  return (
    <div className="pub">
    <PublicNav />
    <main className="legal-wrap">
      <Back />
      <h1>Conditions Générales d’Utilisation et de Vente</h1>
      {/* Cette date FAIT la version des CGU acceptée à l'inscription : app/signup/page.tsx la recopie
          dans CGU_VERSION et l'écrit dans les métadonnées du compte. Si les deux divergent, on ne
          sait plus quel texte un abonné a accepté — la preuve du consentement tombe. Toute
          modification de fond ici doit donc être suivie de la même date dans app/signup/page.tsx. */}
      <div className="legal-updated">Dernière mise à jour : 26 octobre 2026</div>

      <p>Les présentes conditions (les « Conditions ») régissent l’accès et l’utilisation du service <strong>Presti</strong>, édité par Benjamin Filiot (voir <a href="/mentions-legales">Mentions légales</a>). En créant un compte, vous acceptez ces Conditions.</p>

      <h2>1. Objet du service</h2>
      <p>Presti est un outil en ligne d’assistance pour artisans permettant, notamment, de répondre aux demandes de devis, de générer des devis et factures, et de gérer son activité. Presti fournit une <strong>assistance</strong> : les contenus proposés (réponses, devis, factures) sont des propositions que l’utilisateur doit vérifier et valider.</p>
      {/* 25/10/2026 (décision de Benj) : deux offres. Studio prépare tout et n'envoie rien sans validation ; Signature envoie seule
          la réponse (mode « Automatique », lib/plateformeConfig.ts modeEffectif), les relances de conversation (app/api/cron/relances)
          et d'impayés une fois activées (lib/relancesImpayesTour.ts) — capacités `plateforme.ia.auto`, `relances.auto`,
          `factures.relances.auto` (lib/plans.ts). */}
      <p>Le service est proposé en <strong>deux offres</strong>. Avec l’offre <strong>Studio</strong>, les réponses aux demandes, les devis, les relances et les actions de l’assistant de gestion sont préparés automatiquement, mais <strong>rien n’est envoyé à un client sans la validation de l’utilisateur</strong>. Avec l’offre <strong>Signature</strong>, ces messages partent automatiquement en son nom : la réponse aux demandes lorsqu’il a choisi le mode « Automatique », les relances des conversations, et les relances des factures impayées lorsqu’il les a activées. L’abonné Signature qui laisse ces messages partir sans relecture en assume le contenu comme s’il l’avait validé ; il peut à tout moment repasser la réponse en mode « Assistée », ou mettre sa page en pause, ce qui arrête les envois automatiques.</p>
      <p>Par exception, l’abonné à l’offre Signature peut activer lui-même, type par type, le <strong>Pilote automatique</strong> : un message préparé (réponse à un prospect, relance de devis ou d’impayé, envoi d’un devis ou d’une facture déjà émise, message de l’assistant à un client) part alors <strong>en son nom</strong> au bout de 10 minutes, sauf s’il l’annule entre-temps. Restent toujours soumis à sa validation : un devis dont un prix ne provient pas de ses tarifs, l’émission d’une facture, tout encaissement ou remboursement. L’envoi automatique est limité à 20 messages par jour et par compte, s’arrête pendant une pause, et sa désactivation annule tout ce qui attendait.</p>

      <h2>2. Compte</h2>
      <p>L’utilisateur s’engage à fournir des informations exactes et à préserver la confidentialité de ses identifiants. Il est responsable de toute activité réalisée depuis son compte.</p>

      <h2>3. Abonnements, crédits et paiement</h2>
      <ul>
        <li>Le service s’adresse aux <strong>professionnels</strong> (artisans, entreprises du bâtiment et des services) agissant dans le cadre de leur activité. Il n’est pas destiné aux consommateurs.</li>
        <li>Presti propose une offre d’essai gratuite (limitée) et des abonnements payants fonctionnant à base de <strong>crédits</strong>. Les prix affichés sur la page <a href="/abonnement">Abonnement</a> sont exprimés en euros ; <strong>TVA non applicable, art. 293 B du CGI</strong> (franchise en base) : le montant affiché est le montant payé. Si Presti devient assujetti, les prix et la mention seront mis à jour avant tout prélèvement au nouveau régime.</li>
        <li><strong>Essai gratuit sans carte</strong> : le premier abonnement payant (Studio ou Signature) s’essaie gratuitement et sans carte bancaire, <strong>{ESSAI_JOURS.studio} jours</strong> en Studio, <strong>{ESSAI_JOURS.signature} jours</strong> en Signature, une seule fois par compte (et par adresse email). Les crédits de l’essai sont proportionnels à sa durée. À la fin de l’essai, si vous avez ajouté une carte, l’abonnement démarre et le premier prélèvement a lieu ce jour-là ; sans carte, l’abonnement s’arrête, rien n’est prélevé, et le compte repasse à l’offre d’essai, vos données restant en place.</li>
        <li>Les paiements sont traités par <strong>Stripe</strong>. Les abonnements sont sans engagement et résiliables à tout moment ; l’accès reste actif jusqu’à la fin de la période payée.</li>
        <li>Les crédits inclus dans un abonnement sont valables pour la période concernée et ne sont pas reportables sauf mention contraire.</li>
        <li>Sauf disposition légale impérative, les sommes versées ne sont pas remboursables une fois le service consommé.</li>
      </ul>

      {/* L'offre Signature vend un « support prioritaire » (lib/plans.ts, ligne de la grille
          publique) sans qu'aucun engagement n'ait jamais été écrit : l'audit final (B) l'a relevé
          comme une promesse de vente invérifiable — donc, entre professionnels, un argument
          commercial attaquable (art. L. 121-2 c. conso via L. 121-5). On écrit ici le minimum
          tenable par UNE personne : un délai de PREMIÈRE réponse, pas de résolution ; des jours
          ouvrés, pas du 24/7 ; une réparation bornée au prorata du mois, pas un dédommagement
          ouvert. Le délai de l'Essai (et de l'ancienne offre Essentiel, plus vendue depuis le 25/10) reste plus long que la promesse « en général sous
          24 h » du formulaire de contact : cette dernière décrit l'usage constaté, celui-ci est
          l'engagement — l'engagement ne doit jamais être plus court que ce qu'on peut tenir un
          jour de chantier. */}
      <h2 id="site">3 bis. Le site à la demande</h2>
      <ul>
        <li>Le site vitrine n’est pas compris dans les abonnements. Il se commande à part, au prix indiqué au moment de la commande (TVA non applicable, art. 293 B du CGI), payé une seule fois via <strong>Stripe</strong>. Aucune fabrication ne commence avant le paiement.</li>
        <li>Le site est livré après une <strong>validation humaine</strong> par Presti, dans un délai annoncé de 48 h ouvrées à compter du paiement d’un dossier complet ; il est mis en ligne au moment de cette validation. Presti ne promet ni position dans les moteurs de recherche, ni délai de classement : le référencement local est fait selon les règles de l’art ; le classement dépend du temps, des avis et de la concurrence.</li>
        <li>Le nom de domaine reste la propriété de l’artisan, à son nom. Les textes et photos qu’il fournit restent les siens ; il garantit en détenir les droits.</li>
        <li><strong>Si le compte Presti est supprimé</strong>, le site commandé reste en ligne <strong>douze mois</strong> à compter de la suppression, sans frais ; à l’issue de ce délai, ou avant sur simple demande, l’artisan reçoit le dossier complet de son site (pages, images, plan du site) pour l’héberger où il le souhaite. Passé ce délai, le site est retiré.</li>
      </ul>

      <h2 id="retractation">3 ter. Droit de rétractation (site à la demande)</h2>
      <p>Conformément à l’article L221-3 du Code de la consommation, une entreprise de cinq salariés ou moins bénéficie des règles de rétractation lorsque le contrat est conclu hors établissement et que la création d’un site ne relève pas du champ de son activité principale. Le délai de rétractation est de <strong>14 jours</strong> à compter de la conclusion du contrat.</p>
      <p>Pour permettre la réalisation du site avant la fin de ce délai, la commande recueille votre demande expresse de commencer la prestation sans attendre et votre reconnaissance de la perte du droit de rétractation <strong>une fois le site entièrement livré</strong> (article L221-28 du Code de la consommation). Si vous vous rétractez après le début de la réalisation, mais avant son achèvement, vous devez régler un montant proportionnel au travail déjà effectué jusqu’à votre demande (article L221-25).</p>
      <p>Pour exercer ce droit, envoyez votre décision par email à l’adresse indiquée sur la <a href="/contact">page de contact</a>. Vous pouvez utiliser le modèle ci-dessous, sans y être obligé.</p>
      <h3>Modèle de formulaire de rétractation (annexe à l’article R221-1)</h3>
      <div className="legal-note">
        <p>À l’attention de Presti (coordonnées postales et électroniques indiquées dans les <a href="/mentions-legales">mentions légales</a>) :</p>
        <p>Je/Nous vous notifie/notifions par la présente ma/notre rétractation du contrat portant sur la prestation de services ci-dessous : création de mon/notre site à la demande.</p>
        <p>Commandé le : …</p>
        <p>Nom : …</p>
        <p>Adresse : …</p>
        <p>Date : …</p>
        <p>Signature (uniquement pour un envoi sur papier) : …</p>
      </div>

      <h2 id="pubs">3 quater. Le pack pubs locales</h2>
      <ul>
        <li>Le pack pubs locales comprend trois vidéos verticales de 15 secondes, trois visuels carrés, les textes d’annonce et une fiche « lancer la pub en 10 minutes », au prix indiqué au moment de la commande (TVA non applicable, art. 293 B du CGI), payé une seule fois via <strong>Stripe</strong>. Aucune fabrication ne commence avant le paiement.</li>
        <li>Les photos fournies par l’artisan restent les siennes ; il garantit en détenir les droits, et les personnes visibles ont donné leur accord. Presti n’ajoute aucune personne générée et ne modifie pas ce que montrent les photos : seuls le recadrage, la lumière et le mouvement sont retouchés.</li>
        <li>Si l’artisan choisit une voix, il s’agit d’une voix de synthèse, signalée « Voix générée par IA » à l’écran pendant toute la vidéo.</li>
        <li>L’artisan est l’annonceur : il diffuse les créations depuis son compte, dans le respect des règles publicitaires de Meta. Presti ne gère pas les campagnes et ne dépense rien pour son compte. Aucun résultat n’est garanti : ni nombre de contacts, ni chantiers.</li>
        <li>Le pack est livré sous <strong>5 jours ouvrés</strong> après le paiement et un dossier complet. La livraison se fait par un lien de téléchargement valable 30 jours ; les fichiers sont ensuite effacés de nos serveurs.</li>
        <li>Une retouche est comprise si l’artisan la demande dans les 30 jours suivant la livraison.</li>
        <li>Les textes affichés dans les créations ne reprennent que des faits donnés par l’artisan.</li>
      </ul>
      <p>Conformément à l’article L221-3 du Code de la consommation, une entreprise de cinq salariés ou moins bénéficie des règles de rétractation lorsque le contrat est conclu hors établissement et que la commande du pack pubs locales ne relève pas du champ de son activité principale. Le délai de rétractation est de <strong>14 jours</strong> à compter de la conclusion du contrat.</p>
      <p>Le pack est réalisé à partir de vos propres photos et selon vos spécifications : c’est un contenu personnalisé au sens de l’article L221-28 du Code de la consommation. Pour permettre la fabrication avant la fin de ce délai, la commande recueille votre demande expresse de commencer la prestation sans attendre et votre reconnaissance de la perte du droit de rétractation dès le début de la fabrication.</p>
      <p>Pour exercer ce droit avant le début de la fabrication, envoyez votre décision par email à l’adresse indiquée sur la <a href="/contact">page de contact</a>.</p>

      <h2 id="studio">3 quinquies. Le pack vidéos du Studio</h2>
      <ul>
        <li>Le pack vidéos du Studio comprend {VIDEOS_PACK_STUDIO} vidéos de démonstration du produit de la marque, au prix affiché au moment de la commande ({PRIX_PACK_STUDIO_TEXTE}, TVA non applicable, art. 293 B du CGI), payé une seule fois via <strong>Stripe</strong>. Aucune fabrication ne commence avant le paiement.</li>
        <li>Chaque vidéo porte la mention « Vidéo générée par IA ». Aucun témoignage ni avis n’est inventé.</li>
        <li>Les photos de la marque ne sont utilisées qu’avec son accord écrit. Presti ne diffuse rien sans l’accord écrit de la marque.</li>
        <li>La marque reste l’annonceur : elle diffuse les vidéos depuis ses propres comptes et répond de leur diffusion. Aucun résultat n’est promis : ni ventes, ni contacts, ni audience.</li>
        <li>Les {VIDEOS_PACK_STUDIO} vidéos sont livrées sous <strong>{DELAI_LIVRAISON_JOURS_OUVRES} jours ouvrés</strong> après le paiement.</li>
      </ul>

      <h2 id="support">4. Support et assistance</h2>
      <p>Le support se fait <strong>par écrit et en français</strong>, par <a href="/contact">le formulaire de contact</a> ou à l’adresse email des <a href="/mentions-legales">mentions légales</a> : les deux arrivent au même endroit.</p>
      <ul>
        <li><strong>Délai de première réponse</strong>, décompté en <strong>jours ouvrés</strong> (du lundi au vendredi, hors jours fériés français, heure de Paris) : <strong>Essai (et ancienne offre Essentiel) — 3 jours ouvrés</strong> ; <strong>Studio — 2 jours ouvrés</strong> ; <strong>Signature — 1 jour ouvré</strong>. Un message reçu après 18 h, un samedi, un dimanche ou un jour férié est décompté à partir du jour ouvré suivant.</li>
        <li><strong>Ce que « support prioritaire » veut dire</strong> (offre <a href="/abonnement">Signature</a>) : le délai d’un jour ouvré ci-dessus, et le passage en tête de file quand plusieurs demandes attendent. Rien d’autre : pas de ligne téléphonique dédiée, pas d’astreinte de nuit, de week-end ou de jour férié, pas d’interlocuteur attitré.</li>
        <li><strong>Première réponse, pas résolution</strong> : le délai porte sur une réponse humaine qui prend la demande en charge. Le temps de correction dépend de la nature du problème et parfois d’un prestataire tiers (hébergement, paiement, IA, email) sur lequel l’éditeur n’a pas la main.</li>
        <li><strong>Sécurité</strong> : une faille ou une violation de données se signale par les mêmes canaux et passe avant tout le reste, quelle que soit l’offre.</li>
        <li><strong>Si le délai n’est pas tenu</strong> : signalez-le par écrit, la demande passe en tête de file. Les abonnements sont sans engagement (article 9) : vous pouvez résilier à tout moment, sans frais. Aucune autre réparation n’est due au titre du délai de réponse.</li>
        <li><strong>Ce que le support ne couvre pas</strong> : le conseil juridique, comptable ou fiscal, et la rédaction de vos documents à votre place. Ces contenus restent sous votre responsabilité (article 6).</li>
      </ul>
      <div className="legal-note">
        Aucun taux de disponibilité n’est garanti : le service peut être interrompu pour maintenance ou du fait d’un prestataire. Presti est édité par une seule personne — les engagements ci-dessus sont ceux qu’elle peut tenir, et rien de plus.
      </div>

      <h2>5. Obligations de l’utilisateur</h2>
      <ul>
        <li>Utiliser le service conformément à la loi et aux présentes Conditions.</li>
        <li><strong>Vérifier, corriger et valider</strong> tout contenu généré avant de l’envoyer à un client ou de l’utiliser à des fins officielles (devis, facture, réponse).</li>
        <li>S’il active le Pilote automatique, en choisir les types d’envoi en connaissance de cause et surveiller la liste des envois en attente : un message parti automatiquement est envoyé en son nom et sous sa responsabilité, comme s’il l’avait validé lui-même.</li>
        <li>Ne donner le lien de pointage d’un chantier qu’à une personne qui y travaille, et le révoquer quand elle n’y travaille plus.</li>
        <li>Pour une situation de travaux, saisir l’avancement réel du chantier : le Service calcule le montant à partir de l’avancement cumulé déclaré par l’utilisateur, qui en reste seul responsable, sans constater ni vérifier l’avancement réel. Il refuse une situation dont l’avancement recule, dépasse 100 % ou ferait facturer plus que le devis ; les montants sont arrondis au centime. La retenue de garantie (loi n° 71-584 du 16 juillet 1971) n’est pas gérée par le Service : si elle est convenue, l’utilisateur la traite en dehors du Service.</li>
        <li>Ne relier un bot Telegram, une boîte recevant des notifications de réseaux tiers, ou n’importer des prospects, que s’il en a le droit et que les personnes concernées ont demandé à être recontactées. Le Service n’utilise aucune voie non officielle d’accès aux réseaux et n’envoie jamais de message à un prospect importé.</li>
        <li>S’assurer de la conformité de ses documents à la réglementation applicable à son activité (mentions obligatoires, TVA, assurance, etc.).</li>
        <li>Ne pas détourner le service, ni porter atteinte à sa sécurité.</li>
      </ul>

      <h2 id="responsabilite">6. Limitation de responsabilité</h2>
      <div className="legal-note">
        Presti est un <strong>outil d’aide à la rédaction et à la gestion</strong>, s’appuyant notamment sur l’intelligence artificielle. Les contenus générés peuvent comporter des inexactitudes.
      </div>
      <ul>
        <li>Presti ne garantit pas l’exactitude, l’exhaustivité ou la conformité légale des contenus générés (devis, factures, réponses). <strong>L’utilisateur en demeure seul responsable</strong> et doit les vérifier avant usage.</li>
        <li>Presti ne saurait être tenu responsable des décisions prises, des documents envoyés, ni des conséquences (commerciales, fiscales, juridiques) résultant de l’usage du service.</li>
        <li>La responsabilité de l’éditeur, à supposer qu’elle soit engagée, est limitée au montant effectivement payé par l’utilisateur au titre des douze (12) derniers mois.</li>
        <li>Presti n’est pas responsable des interruptions liées à ses prestataires (hébergement, paiement, IA, email) ou à des cas de force majeure.</li>
      </ul>

      <h2>7. Propriété intellectuelle</h2>
      <p>La marque, l’interface et le code de Presti restent la propriété de l’éditeur. Les contenus que vous saisissez et les documents que vous générez vous appartiennent ; vous accordez à Presti une licence limitée nécessaire à la fourniture du service.</p>

      <h2>8. Données personnelles</h2>
      <p>Le traitement des données est décrit dans la <a href="/confidentialite-logiciel">Politique de confidentialité</a>.</p>

      <h2>9. Résiliation</h2>
      <p>Vous pouvez cesser d’utiliser le service et supprimer votre compte à tout moment. L’éditeur peut suspendre un compte en cas de manquement grave aux présentes Conditions.</p>

      <h2>10. Modification des Conditions</h2>
      <p>L’éditeur peut faire évoluer ces Conditions. Les utilisateurs sont informés des modifications substantielles ; la poursuite de l’utilisation vaut acceptation.</p>

      {/* Beaucoup de conditions générales recopient encore un lien vers la plateforme européenne
          de règlement en ligne des litiges : elle a fermé le 20 juillet 2025. Renvoyer un client
          vers une adresse morte, c'est le défaut que l'audit reproche déjà à contact@prestiapp.fr,
          en version juridique. On dit donc pourquoi il n'y a pas de lien, plutôt que d'en mettre un.
          Et on ne nomme AUCUN médiateur de la consommation : Presti n'a adhéré à aucun (le service
          est vendu à des professionnels), et afficher un nom sans adhésion serait la même faute que
          celle qu'on interdit aux artisans dans lib/legalArtisan.ts — inventer une mention. */}
      <h2 id="litiges">11. Droit applicable et règlement des litiges</h2>
      <p>Les présentes Conditions sont soumises au <strong>droit français</strong>. En cas de difficulté, écrivez-nous d’abord : une solution amiable est recherchée en priorité, dans les délais de réponse de l’article 4.</p>
      <ul>
        <li><strong>Médiation de la consommation</strong> : Presti contracte avec des <strong>professionnels</strong> agissant dans le cadre de leur activité (article 3). Le dispositif de médiation de la consommation (art. L. 611-1 et suivants du code de la consommation) ne s’applique donc pas à ce contrat, et aucun médiateur n’y est désigné — plutôt que d’en afficher un auquel l’éditeur n’a pas adhéré.</li>
        <li><strong>Si vous avez souscrit en dehors de toute activité professionnelle</strong>, vous conservez le bénéfice des règles impératives du code de la consommation. Signalez-le dès votre réclamation : le service n’étant pas destiné aux consommateurs, la situation est traitée au cas par cas, et à défaut de solution amiable les sommes versées vous sont intégralement remboursées.</li>
        <li><strong>Règlement en ligne des litiges</strong> : aucun lien n’est donné vers la plateforme européenne de règlement en ligne des litiges. Elle a <strong>cessé de fonctionner le 20 juillet 2025</strong> (règlement (UE) 2024/3228, qui abroge le règlement (UE) n° 524/2013).</li>
        <li><strong>Vos clients à vous</strong> : si vous intervenez chez des particuliers, c’est <em>vous</em> qui devez adhérer à un médiateur de la consommation et l’indiquer (art. L. 616-1 du code de la consommation). Renseignez-le dans <strong>Paramètres → Entreprise &amp; légal</strong> : Presti le reprend alors sur vos devis, vos factures, vos mentions légales et la page « Informations légales » de votre site. Tant qu’il manque, la mention est signalée comme manquante — Presti n’en invente aucun.</li>
        <li><strong>Compétence</strong> : à défaut d’accord amiable, les tribunaux français sont compétents, sous réserve des règles protectrices applicables aux consommateurs.</li>
      </ul>

      <h2>12. Contact</h2>
      <p>Pour toute question sur ces Conditions ou sur le service : <a href="/contact">le formulaire de contact</a>, ou l’adresse email publiée dans les <a href="/mentions-legales">mentions légales</a> — qui portent aussi les coordonnées complètes de l’éditeur. Les délais de réponse sont ceux de l’<a href="#support">article 4</a>.</p>

      <h2 id="sous-traitance">13. Annexe — Traitement des données pour le compte de l’artisan (art. 28 RGPD)</h2>
      <p>Quand vous utilisez Presti pour recevoir des demandes, converser avec vos clients, établir des devis et des factures, <strong>vous êtes responsable du traitement</strong> des données de vos clients et prospects, et <strong>Presti est votre sous-traitant</strong>. La présente annexe est le contrat écrit qu’exige l’article 28.3 du RGPD ; elle fait partie des Conditions que vous acceptez à l’inscription.</p>
      <h3>Objet, durée, nature et finalités</h3>
      <ul>
        {TRAITEMENTS.map((t) => (
          <li key={t.finalite}><strong>{t.finalite}</strong> — données : {t.donnees.toLowerCase()} ; durée : {t.duree}.</li>
        ))}
      </ul>
      <p>Le traitement dure le temps de votre compte, puis le temps de la suppression ou de l’anonymisation décrite ci-dessous. Personnes concernées : vos clients et prospects. Nature : hébergement, rédaction assistée des réponses, génération de documents, envoi d’emails, relève de votre messagerie si vous l’avez reliée, et, si vous utilisez le CRM, gestion de vos chantiers (planning, photos et pièces du chantier, lien de suivi donné à votre client, messages d’après-chantier que vous relisez avant l’envoi, agenda, carte des chantiers, lien de pointage donné à vos compagnons) et assistant de gestion ; si vous l’avez activé, envoi automatique des messages que vous avez choisis (Pilote automatique).</p>

      {/* Art. 28.3 exige que le contrat dise OÙ, COMBIEN DE TEMPS, avec QUELLES mesures, et ce que
          deviennent les données à la fin. Les trois premiers points étaient implicites ou éparpillés
          (politique de confidentialité, liste des sous-traitants) : un responsable de traitement à
          qui la CNIL demande son contrat de sous-traitance ne peut pas répondre « c'est ailleurs sur
          le site ». */}
      <h3>Lieu du traitement et transferts</h3>
      <p>Les données de vos clients sont <strong>stockées dans l’Union européenne</strong> : base de données et photos chez Supabase, région de Francfort. L’hébergement applicatif, le modèle d’intelligence artificielle et l’envoi des emails sont opérés depuis les <strong>États-Unis</strong> ; ces transferts sont encadrés par les <strong>clauses contractuelles types</strong> de la Commission européenne (décision d’exécution (UE) 2021/914). Le lieu de chaque prestataire est rappelé dans la liste ci-dessous. Aucun transfert vers un autre pays n’a lieu sans mise à jour de la présente annexe et information préalable.</p>

      <h3>Durées de conservation</h3>
      <ul>
        <li>Les durées propres à chaque finalité figurent dans la liste ci-dessus ; elles courent tant que votre compte existe. Une conversation sans échange depuis trois ans est supprimée, sauf si elle est liée à un devis signé ou à une facture : elle suit alors la durée des pièces comptables.</li>
        <li>Quand vous demandez la suppression du compte, un <strong>délai de grâce de 30 jours</strong> s’ouvre — vous pouvez revenir en arrière et exporter — puis la purge est automatique.</li>
        <li>Les pièces comptables (devis acceptés, factures) sont conservées <strong>10 ans</strong> (art. L. 102 B du livre des procédures fiscales), débarrassées des coordonnées qui ne sont pas nécessaires à leur valeur probante.</li>
        <li>Les traces techniques de protection contre les abus (empreinte pseudonymisée de l’adresse IP, horodatages) : <strong>12 mois</strong>.</li>
      </ul>

      <h3>Engagements de Presti</h3>
      <ul>
        <li><strong>Instructions</strong> : Presti ne traite ces données que sur vos instructions documentées — celles que vous donnez en configurant votre plateforme (mode de réponse, règles d’automatisation, canaux reliés) — et pour aucune autre finalité. Si une instruction nous paraît contraire au RGPD, nous vous en informons.</li>
        <li><strong>Confidentialité</strong> : les personnes autorisées à accéder aux données sont tenues à la confidentialité. Presti n’accède aux conversations de vos clients que pour le support, à votre demande, ou pour la sécurité du service.</li>
        {/* Cette liste ne cite QUE des mesures qui existent et se vérifient dans le dépôt (RLS,
            lib/motDePasse.ts, double authentification, chiffrement des canaux, ipPseudonyme,
            plafonds d'envoi). La version précédente annonçait « journal des accès, sauvegardes » :
            il n'existe aucune table de journal d'accès, et l'audit final (F-12) a établi qu'aucune
            sauvegarde n'est prouvée. Annoncer une mesure de sécurité qu'on n'a pas, c'est ce qui
            transforme un incident en manquement à l'art. 32 — on ne les remet qu'une fois faites. */}
        <li><strong>Sécurité</strong> (art. 32) : connexions chiffrées (HTTPS/TLS), <strong>cloisonnement par compte appliqué par la base elle-même</strong> (politiques de sécurité au niveau des lignes), mots de passe hachés et refusés s’ils figurent dans une fuite connue, double authentification disponible sur votre compte, identifiants de messagerie chiffrés et jamais réaffichés, secrets conservés côté serveur uniquement, adresses IP pseudonymisées dès l’enregistrement partout où elles servent à mesurer (preuves d’acceptation, statistiques) — et conservées en clair, côté serveur uniquement et pour douze mois, dans le seul registre anti-abus, où l’adresse EST la preuve qu’on oppose à une source abusive, bornes anti-abus (plafonds d’envoi, bannissement des sources abusives), journalisation des erreurs et des évènements de la plateforme. La disponibilité de vos données ne dépend pas de nous seuls : l’export complet est à votre main à tout moment, depuis <strong>Paramètres → Données &amp; confidentialité</strong>.</li>
        <li><strong>Sous-traitants ultérieurs</strong> : vous autorisez le recours aux prestataires suivants, chacun encadré par un contrat imposant les mêmes obligations. Aucun d’eux n’est autorisé à utiliser vos données pour son propre compte, ni à s’en servir pour entraîner ses modèles. Tout changement vous est notifié par email au moins 30 jours avant ; vous pouvez alors vous y opposer en résiliant.
          <ul>{SOUS_TRAITANTS.filter((s) => s.nom !== 'Presti').map((s) => <li key={s.nom}><strong>{s.nom}</strong> — {s.role} — {s.lieu}</li>)}</ul>
        </li>
        <li><strong>Destinataires publics</strong> : pour placer un chantier sur la carte du CRM, le serveur de Presti interroge un service public, sans contrat de sous-traitance puisqu’il ne s’agit pas d’un prestataire de Presti. Il ne reçoit que ce qui suit, et rien d’autre.
          <ul>{DESTINATAIRES_PUBLICS.map((s) => <li key={s.nom}><strong>{s.nom}</strong> — {s.role} — {s.lieu}</li>)}</ul>
        </li>
        <li><strong>Assistance</strong> : Presti vous aide à répondre aux demandes d’exercice de droits de vos clients (accès, rectification, effacement, portabilité) — vous disposez pour cela de la suppression par brique et de l’export depuis Paramètres → Données &amp; confidentialité — et à respecter vos obligations de sécurité, d’analyse d’impact et de consultation de l’autorité, dans la mesure du possible.</li>
        <li><strong>Violation de données</strong> : Presti vous notifie toute violation affectant ces données sans retard injustifié après en avoir eu connaissance, avec les éléments utiles à votre propre notification à la CNIL. Presti tient un registre interne des violations (art. 33.5) et suit une procédure écrite de détection, de qualification et de notification.</li>
        <li><strong>Sort des données à la fin du contrat</strong> : à la résiliation ou à la suppression du compte, le choix vous appartient. <em>Restitution</em> : l’export complet (archive téléchargeable, formats ouverts) est à votre main pendant tout le délai de grâce de 30 jours, depuis Paramètres → Données &amp; confidentialité. <em>Suppression</em> : elle est automatique au terme de ces 30 jours, ou immédiate sur votre demande écrite. Presti efface alors les données de vos clients de ses systèmes actifs et demande la même chose à ses sous-traitants ultérieurs. Ne subsistent que les pièces comptables que la loi impose de conserver dix ans — anonymisées de ce qui n’y est pas nécessaire — et les traces techniques anti-abus, jusqu’à 12 mois. Aucune copie n’est conservée à une autre fin ; la suppression vous est confirmée par écrit si vous le demandez.</li>
        <li><strong>Information et audit</strong> : Presti met à votre disposition les informations nécessaires pour démontrer le respect de ces obligations (cette annexe, la politique de confidentialité, la liste des sous-traitants) et se prête à un audit raisonnable que vous mandateriez, à vos frais, avec un préavis de 30 jours.</li>
      </ul>
      <p>Presti tient un registre des catégories d’activités de traitement effectuées pour votre compte (art. 30.2). Cette annexe vous est aussi présentée, sous une forme adaptée à vos clients, sur la page « Informations légales » de votre site et de votre plateforme.</p>

      <p style={{ marginTop: '2.4rem' }}><a href="/confidentialite-logiciel">Politique de confidentialité</a> · <a href="/mentions-legales">Mentions légales</a></p>
    </main>
    <PublicPied />
    </div>
  )
}
