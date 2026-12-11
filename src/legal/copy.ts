import { CONTACT_EMAIL } from "../config/contact";

export const BETA_NOTICE = "Pas un dispositif médical, version bêta, sans garantie.";

export const LEGAL_UPDATED = "Dernière mise à jour : 11 décembre 2026.";

export const CONSENT_CHECKBOX =
  "Je confirme que je n'importe que des données dont j'ai le droit, que j'ai lu l'avertissement sur les données de santé, et que je comprends le stockage local et l'envoi éventuel des adresses.";

export const HOST = {
  name: "Netlify, Inc.",
  address: "101 2nd Street, San Francisco, CA 94105, États-Unis",
  site: "https://www.netlify.com",
};

export const PUBLISHER: { term: string; detail: string }[] = [
  {
    term: "Éditeur",
    detail:
      "Un particulier, qui édite Ambux à titre non professionnel. Pour préserver son anonymat, il ne publie pas son identité : il l'a communiquée à l'hébergeur, comme le permet l'article 6 III-2 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique (LCEN).",
  },
  { term: "Projet", detail: "Ambux" },
  { term: "Contact", detail: CONTACT_EMAIL },
  {
    term: "Hébergeur",
    detail: `${HOST.name}, ${HOST.address}. Site : ${HOST.site}.`,
  },
];

export interface LegalSection {
  title: string;
  paragraphs: string[];
}

export const MENTIONS: LegalSection[] = [
  {
    title: "Objet",
    paragraphs: [
      "Ambux prépare le planning du lendemain pour une société de transport sanitaire. Il fonctionne à côté du logiciel de régulation déjà en place, Lomaco ou un autre, sans le remplacer.",
      "Cette version est une bêta publique et gratuite. L'accès n'est pas un abonnement. Un avis peut être donné en échange.",
    ],
  },
  {
    title: "Ce qu'Ambux n'est pas",
    paragraphs: [
      BETA_NOTICE,
      "Ambux n'est pas un dispositif médical, ni un dossier patient, ni un hébergeur de données de santé. Les kilomètres affichés ne sont pas facturables.",
      "Aucun tarif n'est en vigueur. Les montants éventuellement affichés sur l'accueil sont indicatifs et futurs.",
    ],
  },
  {
    title: "Conditions d'utilisation",
    paragraphs: [
      "Ambux est fourni en l'état, à titre de bêta, sans garantie d'exactitude, de disponibilité ou de résultat. Le service peut être modifié, interrompu ou arrêté à tout moment.",
      "Les plannings, horaires, trajets et kilomètres proposés par Ambux sont des aides à la préparation. Ils peuvent contenir des erreurs. Ils ne doivent pas être utilisés tels quels sans vérification.",
      "Le régulateur, ou la personne qui organise les transports, reste seul responsable des décisions de régulation et de dispatch : affectation des courses, horaires, équipages et véhicules. L'éditeur ne peut pas être tenu responsable des conséquences d'une décision prise à partir d'un planning proposé par Ambux, dans les limites permises par la loi.",
      "L'utilisateur est responsable des données qu'il saisit ou importe dans Ambux, et du droit de les traiter.",
      "Les contenus de l'application (textes, interface, code) sont protégés. Aucune licence d'utilisation commerciale n'est accordée.",
    ],
  },
  {
    title: "Données",
    paragraphs: [
      "Les courses, les noms, les adresses et le planning restent sur l'appareil, dans ce navigateur. Le détail est dans la politique de confidentialité. Les adresses peuvent être envoyées au géocodage ou au routage seulement si ces services sont utilisés et si le mode « Pas d'envoi d'adresse » est éteint.",
      "Dans la démo publique, n'utilisez que des données fictives. N'y saisissez pas et n'y importez pas de données de santé réelles de patients.",
      "Un avis facultatif peut quitter l'appareil : une note, un texte, une capture choisie, et des compteurs techniques. Ambux n'y joint aucun patient, aucune adresse et aucun planning détaillé.",
    ],
  },
  {
    title: "Droit et contact",
    paragraphs: ["Droit applicable : droit français.", `Contact : ${CONTACT_EMAIL}.`],
  },
];

export const PRIVACY: LegalSection[] = [
  {
    title: "En bref",
    paragraphs: [
      "Ambux n'a pas de compte et pas de serveur métier. Vos données de planning restent dans votre navigateur, sur votre appareil. Ambux ne dépose pas de cookie et ne fait aucune mesure d'audience.",
      "Certaines fonctions envoient quand même des informations à des services extérieurs : l'hébergement du site, le fond de carte, le géocodage et le calcul d'itinéraires, et l'envoi d'un avis si vous en donnez un. Cette page explique lesquels.",
    ],
  },
  {
    title: "Responsable du traitement",
    paragraphs: [
      "Le responsable est l'éditeur d'Ambux, un particulier qui édite le service à titre non professionnel. Il a choisi de ne pas publier son identité et l'a communiquée à l'hébergeur, comme le permet l'article 6 III-2 de la LCEN.",
      `Pour toute question sur vos données, écrivez à ${CONTACT_EMAIL}.`,
    ],
  },
  {
    title: "Ce qui est enregistré dans votre navigateur",
    paragraphs: [
      "Ambux enregistre dans le stockage local de ce navigateur (localStorage) : les brouillons de planning, avec les courses, les patients, les adresses, les équipages et les véhicules ; le profil de la société (nom, ville, dépôt) ; les règles de planning ; les profils d'import et d'export Lomaco ; et vos préférences (thème, visite guidée déjà vue, choix d'export, consentement d'import, mode « Pas d'envoi d'adresse » et avertissement d'envoi lu).",
      "Si vous enregistrez une clé OpenRouteService ou une adresse de fond de carte personnalisée, elles restent aussi dans ce navigateur. Le formulaire « Noter ma société » (société, ville, nombre de véhicules, e-mail) est enregistré dans ce navigateur et n'est envoyé nulle part.",
      "Quelques indicateurs techniques de courte durée sont gardés dans le stockage de session (sessionStorage), le temps de l'onglet.",
      "Une copie peut être téléchargée (CSV, Excel, feuilles de route, sauvegarde .ambux.json). Ce fichier ne quitte l'appareil que si vous le déplacez vous-même.",
    ],
  },
  {
    title: "Hébergement du site",
    paragraphs: [
      `L'application est hébergée par ${HOST.name} (${HOST.address}). Comme tout hébergeur, Netlify reçoit votre adresse IP et des informations techniques de connexion (navigateur, page demandée, date) pour livrer le site et le protéger. Il peut les conserver dans ses journaux, selon sa propre politique : https://www.netlify.com/privacy/.`,
      "Les polices de caractères sont fournies avec l'application. Aucune police ni aucun script n'est chargé depuis un service extérieur.",
    ],
  },
  {
    title: "Fond de carte",
    paragraphs: [
      "La carte charge les images du secteur affiché (les « tuiles ») auprès d'OpenStreetMap : tile.openstreetmap.org, ou en cas de panne tile.openstreetmap.de puis tile.openstreetmap.fr. Si une adresse de fond de carte a été indiquée dans ce navigateur (clé ambux.tiles), les tuiles viennent d'abord de ce service.",
      "Le fournisseur de tuiles reçoit votre adresse IP, les informations de votre navigateur et les numéros des tuiles demandées, qui indiquent la zone de la carte affichée. Aucun nom de patient n'est envoyé. Le mode « Pas d'envoi d'adresse » ne coupe pas le chargement des tuiles. L'attribution OpenStreetMap reste visible sur la carte.",
    ],
  },
  {
    title: "Géocodage et itinéraires",
    paragraphs: [
      "Le mode « Pas d'envoi d'adresse », dans Réglages, rubrique Routage, coupe le géocodage et le calcul d'itinéraires. Les coordonnées se saisissent alors à la main, et les kilomètres sont estimés dans le navigateur. En mode entreprise, ce choix est proposé dans l'assistant, avant le premier géocodage.",
      "Si ce mode est éteint, un avertissement s'affiche avant le premier envoi. Votre réponse est mémorisée dans ce navigateur (clé ambux.routing.notice.v1) et peut être révoquée dans Réglages.",
      "Géocodage : le bouton « Localiser », ou la recherche d'une adresse à l'import d'un fichier ou dans une fiche, envoie le texte de l'adresse à Photon (photon.komoot.io), avec un point de repère (le centre de Rouen pour la démo, le dépôt en mode entreprise). Le nom d'une personne n'est pas ajouté à cette requête.",
      "Itinéraires : sauf en estimation locale, Ambux envoie les coordonnées de départ et d'arrivée de chaque trajet à OSRM (router.project-osrm.org). Si OSRM ne répond pas, le service de secours routing.openstreetmap.de est appelé. Si une clé OpenRouteService est enregistrée dans ce navigateur (clé ambux.ors), les coordonnées peuvent aussi être envoyées à OpenRouteService (api.openrouteservice.org), avec cette clé.",
      "Chacun de ces services reçoit aussi votre adresse IP et les informations de votre navigateur. Ce sont des services publics ou tiers, indépendants d'Ambux, qui appliquent leurs propres règles.",
    ],
  },
  {
    title: "Avis",
    paragraphs: [
      "« Donner mon avis » est facultatif. L'avis contient la note, le texte saisi, une capture d'écran seulement si vous choisissez une image, et un contexte technique : version, écran, mode (données fictives ou entreprise), nombre de courses, d'équipages et de véhicules. Ambux n'y joint aucun patient, aucune adresse, aucun nom d'équipage et aucun planning détaillé. N'écrivez pas de nom, d'adresse ou de dossier dans le texte, et vérifiez la capture avant de la joindre.",
      `Tant qu'aucun service de formulaire n'est configuré, l'avis ouvre un courriel préparé dans votre logiciel de messagerie, adressé à ${CONTACT_EMAIL}. Il ne part que si vous l'envoyez vous-même. Il passe alors par votre fournisseur de messagerie, puis par celui de l'éditeur.`,
    ],
  },
  {
    title: "Données de santé",
    paragraphs: [
      "La démo publique utilise des patients, des équipages et un dépôt inventés. N'y saisissez pas et n'y importez pas de données de santé réelles de patients, ni de données qui permettent de les identifier.",
      "Un import CSV, Excel ou Lomaco peut contenir des données de santé. Ambux ne fournit pas d'hébergement agréé de données de santé. La personne qui importe doit avoir le droit de traiter ces données, et en reste responsable.",
    ],
  },
  {
    title: "Consentement d'import",
    paragraphs: [
      "En mode entreprise, le premier import de fichier est bloqué tant qu'une case n'a pas été cochée. Le consentement est mémorisé dans ce navigateur (clé ambux.consent.v1). Il se révoque dans Réglages. La révocation bloque l'import suivant, mais n'efface pas les données déjà présentes.",
    ],
  },
  {
    title: "Bases légales",
    paragraphs: [
      "Stockage local : les données restent sur votre appareil, sous votre contrôle. Le stockage est nécessaire pour vous fournir le service que vous demandez (article 6.1.b du RGPD). Le consentement d'import sert à vous informer et à confirmer que vous avez le droit de traiter les données importées.",
      "Hébergement et fond de carte : l'intérêt légitime de l'éditeur à fournir et protéger l'application (article 6.1.f du RGPD).",
      "Géocodage et itinéraires : votre demande d'utiliser ces fonctions, après l'avertissement affiché avant le premier envoi (article 6.1.b du RGPD).",
      "Avis : votre démarche volontaire pour contacter l'éditeur (article 6.1.b du RGPD).",
    ],
  },
  {
    title: "Durée de conservation",
    paragraphs: [
      "Les données enregistrées dans votre navigateur restent jusqu'à ce que vous les effaciez, ou jusqu'à ce que le navigateur supprime les données du site. Ambux ne fixe pas d'autre durée, car il ne les reçoit pas.",
      "Les avis reçus par courriel sont gardés le temps de les traiter et d'améliorer la bêta, puis au plus trois ans après le dernier contact.",
      "Les services extérieurs (hébergeur, fonds de carte, géocodage, itinéraires) conservent leurs journaux selon leurs propres règles.",
    ],
  },
  {
    title: "Vos droits",
    paragraphs: [
      "Vous avez un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité sur vos données personnelles.",
      "Pour les données enregistrées dans votre navigateur, vous exercez ces droits directement dans l'application : vous pouvez consulter, modifier et supprimer vos données, et exporter une sauvegarde.",
      `Pour un avis que vous avez envoyé, ou pour toute autre demande, écrivez à ${CONTACT_EMAIL}.`,
      "Vous pouvez aussi déposer une réclamation auprès de la Commission nationale de l'informatique et des libertés (CNIL) : https://www.cnil.fr.",
    ],
  },
  {
    title: "Effacer vos données locales",
    paragraphs: [
      "Dans le planning, ouvrez Réglages, puis cliquez sur « Effacer toutes mes données de ce navigateur » et confirmez. Toutes les données Ambux de ce navigateur sont supprimées, y compris les consentements et préférences. Les données des autres sites ne sont pas touchées.",
      "Vous pouvez aussi supprimer les données du site dans les réglages de votre navigateur. Les fichiers que vous avez exportés restent sur votre appareil tant que vous ne les supprimez pas.",
    ],
  },
];
