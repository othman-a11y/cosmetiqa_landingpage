import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { hasLocale } from '../../dictionaries'

const siteUrl = 'https://cosmetiqa.app'

const articleDates: Record<string, string> = {
  'conformite-bpf-cosmetiques': '2026-03-15',
  'digitaliser-production-cosmetique': '2026-03-02',
  'calcul-cout-formule-cosmetique': '2026-02-18',
  'tracabilite-matieres-premieres': '2026-02-05',
  'gestion-stock-labo-cosmetique': '2026-01-22',
  'audit-bpf-preparation': '2026-01-10',
  'gmp-compliance-cosmetics': '2026-03-15',
  'digitizing-cosmetic-production': '2026-03-02',
  'calculating-cosmetic-formula-cost': '2026-02-18',
  'raw-material-traceability': '2026-02-05',
  'cosmetic-lab-inventory-management': '2026-01-22',
  'gmp-audit-preparation': '2026-01-10',
}

const articlesList = {
  fr: [
    { slug: 'conformite-bpf-cosmetiques', category: 'Conformité', title: 'BPF cosmétiques : ce que votre dossier de lot doit contenir', date: '15 mars 2026', readTime: '8 min' },
    { slug: 'digitaliser-production-cosmetique', category: 'Production', title: 'Comment digitaliser sa production cosmétique en 4 semaines', date: '2 mars 2026', readTime: '6 min' },
    { slug: 'calcul-cout-formule-cosmetique', category: 'Gestion', title: 'Calculer le vrai coût de revient d\'une formule cosmétique', date: '18 février 2026', readTime: '10 min' },
    { slug: 'tracabilite-matieres-premieres', category: 'Traçabilité', title: 'Traçabilité des matières premières : enjeux et solutions', date: '5 février 2026', readTime: '7 min' },
    { slug: 'gestion-stock-labo-cosmetique', category: 'Stock', title: 'Gestion de stock pour laboratoire cosmétique : éviter les ruptures et les surcoûts', date: '22 janvier 2026', readTime: '9 min' },
    { slug: 'audit-bpf-preparation', category: 'Conformité', title: 'Se préparer à un audit BPF : checklist complète', date: '10 janvier 2026', readTime: '12 min' },
  ],
  en: [
    { slug: 'gmp-compliance-cosmetics', category: 'Compliance', title: 'GMP cosmetics: what your batch record must contain', date: 'March 15, 2026', readTime: '8 min' },
    { slug: 'digitizing-cosmetic-production', category: 'Production', title: 'How to digitize your cosmetic production in 4 weeks', date: 'March 2, 2026', readTime: '6 min' },
    { slug: 'calculating-cosmetic-formula-cost', category: 'Management', title: 'Calculating the true cost of a cosmetic formula', date: 'February 18, 2026', readTime: '10 min' },
    { slug: 'raw-material-traceability', category: 'Traceability', title: 'Raw material traceability: challenges and solutions', date: 'February 5, 2026', readTime: '7 min' },
    { slug: 'cosmetic-lab-inventory-management', category: 'Inventory', title: 'Inventory management for cosmetic laboratory: avoiding shortages and excess costs', date: 'January 22, 2026', readTime: '9 min' },
    { slug: 'gmp-audit-preparation', category: 'Compliance', title: 'Preparing for a GMP audit: complete checklist', date: 'January 10, 2026', readTime: '12 min' },
  ],
}

type ArticleSection = { heading: string; content: string }

type Article = {
  category: string
  title: string
  date: string
  readTime: string
  intro: string
  sections: ArticleSection[]
}

type ArticleMap = Record<string, Article>
type ArticleContent = Record<string, ArticleMap>

const articleContent: ArticleContent = {
  fr: {
    'conformite-bpf-cosmetiques': {
      category: 'Conformité',
      title: 'BPF cosmétiques : ce que votre dossier de lot doit contenir',
      date: '15 mars 2026',
      readTime: '8 min',
      intro:
        'La traçabilité des lots est la pierre angulaire des Bonnes Pratiques de Fabrication (BPF) cosmétiques. Un dossier de lot bien constitué est votre meilleure protection en cas d\'audit et garantit la sécurité des consommateurs.',
      sections: [
        {
          heading: 'Qu\'est-ce qu\'un dossier de lot ?',
          content:
            'Le dossier de lot (ou dossier de fabrication) est l\'ensemble des documents qui retracent l\'historique complet de la fabrication d\'un produit cosmétique. Il doit permettre de retracer toutes les étapes de production, de l\'approvisionnement des matières premières jusqu\'à la mise sur le marché du produit fini. Réglementairement, le Règlement (CE) n°1223/2009 et l\'ISO 22716 imposent la tenue de ces dossiers pour toute mise sur le marché en Europe.',
        },
        {
          heading: 'Les éléments indispensables',
          content:
            'Un dossier de lot conforme doit contenir : l\'identification du produit (nom, référence, numéro de lot, date de fabrication et date limite d\'utilisation optimale), la liste exhaustive des matières premières avec leurs numéros de lot fournisseur et certificats d\'analyse, les instructions de fabrication suivies étape par étape avec les quantités réelles pesées, les contrôles en cours de fabrication avec les résultats mesurés (pH, viscosité, aspect), les contrôles qualité sur le produit fini, et les signatures horodatées des opérateurs et du responsable qualité.',
        },
        {
          heading: 'L\'importance de l\'horodatage',
          content:
            'Chaque action documentée dans le dossier de lot doit être horodatée précisément. Cela permet de reconstituer la chronologie exacte de la fabrication et de détecter d\'éventuelles anomalies dans les délais de production — un mélange laissé trop longtemps à température élevée, une étape de refroidissement raccourcie. En cas de réclamation ou de rappel produit, l\'horodatage est la première chose que les autorités vérifient. Avec un système digital comme Cosmetiqa, l\'horodatage est automatique et infalsifiable.',
        },
        {
          heading: 'Les erreurs les plus fréquentes',
          content:
            'Les erreurs courantes lors des audits BPF concernent : des ratures non paraphées dans les dossiers papier, des signatures manquantes sur certaines étapes, des numéros de lot fournisseurs non reportés pour les matières premières, ou encore des quantités théoriques reportées à la place des quantités réellement pesées. Ces écarts, même mineurs, peuvent conduire à des non-conformités lors d\'un audit.',
        },
        {
          heading: 'Comment Cosmetiqa simplifie la conformité',
          content:
            'Cosmetiqa génère automatiquement le dossier de lot à partir des données saisies lors de la production. Chaque pesée, chaque contrôle, chaque validation est enregistrée en temps réel avec horodatage et identifiant de l\'opérateur. Le dossier final est disponible en PDF, prêt pour un audit BPF, sans aucune ressaisie manuelle. En cas de retrait ou de rappel produit, la traçabilité complète des matières premières utilisées est accessible en quelques secondes.',
        },
      ],
    },
    'digitaliser-production-cosmetique': {
      category: 'Production',
      title: 'Comment digitaliser sa production cosmétique en 4 semaines',
      date: '2 mars 2026',
      readTime: '6 min',
      intro:
        'La digitalisation de la production cosmétique est souvent perçue comme un projet lourd et coûteux. Pourtant, avec la bonne approche, il est possible de passer du tout-papier à un système digital efficace en seulement 4 semaines.',
      sections: [
        {
          heading: 'Semaine 1 : Cartographie et préparation',
          content:
            'La première semaine est consacrée à la cartographie de vos processus existants. Listez toutes vos formules et recettes de fabrication, vos matières premières et fournisseurs associés, vos flux de production habituels et vos procédures qualité en place. Ne cherchez pas à tout optimiser dès le départ — l\'objectif est de capturer l\'existant tel qu\'il est. C\'est la base sur laquelle repose toute la digitalisation.',
        },
        {
          heading: 'Semaine 2 : Paramétrage et import des données',
          content:
            'La deuxième semaine permet de configurer votre solution et d\'importer vos données de référence. Avec Cosmetiqa, l\'import des formules et des fiches matières premières se fait via des modèles Excel préparés. Nos équipes accompagnent ce paramétrage pour garantir une saisie rapide et sans erreur. À la fin de cette semaine, votre catalogue produit et votre base matières sont opérationnels dans le système.',
        },
        {
          heading: 'Semaine 3 : Formation et tests en conditions réelles',
          content:
            'La troisième semaine est dédiée à la formation de votre équipe et aux premiers tests en production réelle. Vous réalisez vos premières fabrications dans le système, en parallèle de vos méthodes habituelles, pour valider le fonctionnement et identifier les ajustements nécessaires. Cette phase en double-saisie rassure les équipes et permet de corriger les derniers paramétrages avant le démarrage définitif.',
        },
        {
          heading: 'Semaine 4 : Bascule en production',
          content:
            'La quatrième semaine, vous basculez entièrement sur le système digital. Votre équipe est formée, les données de référence sont en place, et vous pouvez commencer à bénéficier immédiatement des avantages de la digitalisation : suppression des dossiers papier, traçabilité automatique des lots, alertes stock en temps réel et conformité BPF intégrée à chaque fabrication. Le retour sur investissement est généralement visible dès les premières semaines.',
        },
      ],
    },
    'calcul-cout-formule-cosmetique': {
      category: 'Gestion',
      title: 'Calculer le vrai coût de revient d\'une formule cosmétique',
      date: '18 février 2026',
      readTime: '10 min',
      intro:
        'Le calcul du coût de revient d\'une formule cosmétique est souvent sous-estimé dans sa complexité. Entre les variations de prix des matières premières, les pertes de fabrication et les coûts indirects, obtenir un chiffre précis nécessite une méthode rigoureuse.',
      sections: [
        {
          heading: 'Les composantes du coût de revient',
          content:
            'Le coût de revient d\'une formule cosmétique comprend plusieurs postes : les matières premières calculées au prix d\'achat réel par lot (et non au prix catalogue), les emballages primaires (flacons, tubes, bouchons) et secondaires (étuis, notices), les coûts de main-d\'œuvre directe liés au temps de fabrication, les frais de contrôle qualité (analyses laboratoire, tests), et une quote-part des frais généraux (énergie, amortissement des équipements, locaux). Oublier l\'un de ces postes conduit systématiquement à une sous-estimation des coûts réels.',
        },
        {
          heading: 'Le problème des variations de prix',
          content:
            'L\'un des défis majeurs est la variation des prix des matières premières. Un même composant peut avoir des prix d\'achat différents d\'un lot fournisseur à l\'autre, selon les volumes commandés, les fluctuations du marché ou le changement de fournisseur. Le calcul doit donc utiliser le prix réel du lot de matière première effectivement utilisé dans la production, et non un prix moyen théorique. Cette approche, appelée coût réel par lot, est la seule qui reflète fidèlement votre marge réelle.',
        },
        {
          heading: 'Les pertes de fabrication à ne pas négliger',
          content:
            'Les pertes de fabrication (évaporation lors de la chauffe, résidus dans les cuves et les conduites, déchets de conditionnement) peuvent représenter de 2 à 8% de la quantité produite selon les process et les équipements. Il est essentiel de mesurer ces pertes sur plusieurs lots de production et de les intégrer dans le calcul du coût de revient. Un taux de perte de 5% sur une matière première coûteuse peut décaler significativement votre marge réelle.',
        },
        {
          heading: 'Coût fixe vs coût variable : attention aux petites séries',
          content:
            'Pour les petits laboratoires, les coûts fixes (main-d\'œuvre, amortissements) pèsent beaucoup plus lourd sur le coût unitaire en petites séries qu\'en grandes séries. Une crème produite en lot de 20 kg aura un coût unitaire bien supérieur au même produit fabriqué en 200 kg. Cette réalité doit être intégrée dans votre politique tarifaire et dans vos décisions sur les tailles de lot minimales.',
        },
        {
          heading: 'Automatiser avec Cosmetiqa',
          content:
            'Cosmetiqa calcule automatiquement le coût de revient de chaque lot de production en temps réel, basé sur les prix d\'achat réels de chaque matière première utilisée. Dès qu\'un prix fournisseur est mis à jour dans le système, tous les calculs de coût sont recalculés automatiquement. Vous disposez ainsi d\'une vision précise et toujours à jour de vos marges par produit, sans aucun tableau Excel à maintenir.',
        },
      ],
    },
    'tracabilite-matieres-premieres': {
      category: 'Traçabilité',
      title: 'Traçabilité des matières premières : enjeux et solutions pour les laboratoires cosmétiques',
      date: '5 février 2026',
      readTime: '7 min',
      intro:
        'La traçabilité des matières premières est une obligation réglementaire pour tout laboratoire cosmétique opérant en Europe. Bien au-delà de la conformité, c\'est aussi un outil de maîtrise de la qualité et de gestion des risques. Comment la mettre en place efficacement ?',
      sections: [
        {
          heading: 'Pourquoi la traçabilité des matières premières est obligatoire',
          content:
            'Le Règlement (CE) n°1223/2009 relatif aux produits cosmétiques impose la traçabilité complète des ingrédients utilisés. En cas de détection d\'un problème de sécurité sur une matière première (contamination, non-conformité d\'un certificat d\'analyse, alerte RAPEX), le laboratoire doit être capable d\'identifier en quelques heures tous les lots de produits finis qui ont utilisé cette matière, et de déclencher si nécessaire un retrait ou un rappel ciblé. Sans traçabilité formalisée, cet exercice est impossible — et l\'exposition légale est majeure.',
        },
        {
          heading: 'Les informations à capturer pour chaque matière première',
          content:
            'Pour chaque réception de matière première, il est nécessaire d\'enregistrer : le nom INCI de l\'ingrédient et la référence fournisseur, le numéro de lot fournisseur (différent de votre numéro de lot interne), la date de réception et la date limite d\'utilisation (DLUO), la quantité reçue et le bon de livraison, le résultat du contrôle à réception (contrôle visuel, certificat d\'analyse vérifié), et l\'emplacement de stockage. Ces informations doivent être liées à chaque utilisation en production.',
        },
        {
          heading: 'Le maillon critique : le lien matière première → lot de fabrication',
          content:
            'La traçabilité n\'est utile que si vous pouvez remonter de n\'importe quel lot de produit fini vers les lots exacts de matières premières qui ont été utilisés, avec les quantités réelles pesées. Ce lien bidirectionnel — du produit fini vers les MP, et des MP vers tous les produits finis qui les ont utilisées — est ce qu\'on appelle la traçabilité ascendante et descendante. C\'est ce lien que les autorités vérifient en priorité lors d\'un audit ou d\'une enquête.',
        },
        {
          heading: 'Les limites du système papier et Excel',
          content:
            'Sur papier ou tableur, la traçabilité est souvent incomplète ou difficile à exploiter rapidement. Les numéros de lot sont parfois mal reportés, les stocks ne reflètent pas les consommations réelles, et reconstituer la traçabilité d\'un produit en urgence prend des heures de recherche dans des archives. En cas de rappel produit, chaque heure compte — notamment pour informer les autorités et les distributeurs dans les délais légaux.',
        },
        {
          heading: 'Comment Cosmetiqa automatise la traçabilité',
          content:
            'Dans Cosmetiqa, chaque réception de matière première est enregistrée avec son numéro de lot fournisseur. Lors de chaque fabrication, le système associe automatiquement les lots de MP consommés à l\'ordre de fabrication. En cas de problème sur une matière première, la recherche par lot MP retourne instantanément tous les ordres de fabrication concernés, les produits finis correspondants et leur statut (en stock, livré, quelle quantité). Ce qui prendrait des heures avec des fichiers Excel se fait en quelques secondes.',
        },
      ],
    },
    'gestion-stock-labo-cosmetique': {
      category: 'Stock',
      title: 'Gestion de stock pour laboratoire cosmétique : éviter les ruptures et les surcoûts',
      date: '22 janvier 2026',
      readTime: '9 min',
      intro:
        'Un stock bien géré est la condition sine qua non d\'une production fluide et rentable. Pour les laboratoires cosmétiques, les enjeux sont doubles : éviter les ruptures qui bloquent la production, et limiter le stock dormant qui mobilise inutilement de la trésorerie. Tour d\'horizon des meilleures pratiques.',
      sections: [
        {
          heading: 'Les spécificités du stock en laboratoire cosmétique',
          content:
            'La gestion de stock en cosmétique présente des contraintes particulières par rapport à d\'autres industries. Les matières premières ont des dates limites d\'utilisation (DLUO) qui imposent une gestion stricte en FIFO (premier entré, premier sorti). Certains ingrédients sont sensibles à la température, à la lumière ou à l\'humidité et nécessitent des conditions de stockage spécifiques. D\'autres ont des délais d\'approvisionnement longs (ingrédients actifs importés, matières premières végétales en stock saisonnier) qui imposent d\'anticiper les commandes.',
        },
        {
          heading: 'Définir des niveaux de stock minimum par matière',
          content:
            'Le stock minimum est le niveau en dessous duquel une alerte de réapprovisionnement doit être déclenchée. Il se calcule en multipliant la consommation journalière moyenne par le délai d\'approvisionnement du fournisseur, majoré d\'un stock de sécurité. Pour une matière avec un délai fournisseur de 3 semaines et une consommation de 2 kg par semaine, le stock minimum sera de 6 kg de sécurité + consommation pendant le réapprovisionnement. Ce paramétrage doit être fait matière par matière et revu régulièrement.',
        },
        {
          heading: 'La méthode FIFO et la gestion des DLUO',
          content:
            'Le principe FIFO (First In, First Out) est une obligation BPF en cosmétique : les lots les plus anciens doivent être consommés en premier pour éviter l\'utilisation de matières périmées. En pratique, cela implique d\'identifier clairement chaque lot en stock avec sa date de réception et sa DLUO, et de s\'assurer que les opérateurs prélèvent toujours sur le lot le plus ancien. Un système de gestion des stocks digital facilite grandement l\'application de cette règle en signalant les lots proches de leur DLUO.',
        },
        {
          heading: 'Réduire le stock dormant sans créer de ruptures',
          content:
            'Le stock dormant est coûteux : il immobilise de la trésorerie, occupe de l\'espace et risque de périmer. Pour le réduire, l\'analyse ABC des matières premières est utile : les matières A (forte valeur, forte rotation) méritent un pilotage serré, tandis que les matières C (faible valeur, faible rotation) peuvent être commandées par opportunité. Réduire les quantités de commande minimum en négociant avec les fournisseurs et mutualiser les achats avec d\'autres laboratoires sont aussi des leviers efficaces.',
        },
        {
          heading: 'Cosmetiqa pour une gestion de stock sans effort',
          content:
            'Cosmetiqa met à jour automatiquement le stock à chaque réception de matière première et à chaque ordre de fabrication exécuté. Les alertes de réapprovisionnement sont déclenchées en temps réel dès qu\'un stock passe sous le seuil minimum paramétré. Le tableau de bord affiche la valeur totale du stock, les matières proches de leur DLUO et les alertes actives, pour une vue d\'ensemble immédiate sans avoir à parcourir des dizaines de fichiers.',
        },
      ],
    },
    'audit-bpf-preparation': {
      category: 'Conformité',
      title: 'Se préparer à un audit BPF : checklist complète pour laboratoires cosmétiques',
      date: '10 janvier 2026',
      readTime: '12 min',
      intro:
        'Un audit BPF (Bonnes Pratiques de Fabrication) peut intervenir à tout moment — qu\'il soit déclenché par une autorité compétente, par un client distributeur ou par votre responsable qualité. La meilleure préparation est de n\'avoir rien à préparer : c\'est-à-dire d\'avoir une organisation conforme au quotidien. Voici la checklist complète pour évaluer et renforcer votre niveau de conformité.',
      sections: [
        {
          heading: 'La documentation : votre première ligne de défense',
          content:
            'Les auditeurs commencent systématiquement par la documentation. Vérifiez que vous disposez d\'un Document de Référence du Produit Cosmétique (DPRC) à jour pour chaque produit commercialisé, que vos procédures de fabrication sont documentées et approuvées, que vos spécifications matières premières et produits finis sont formalisées, et que vos formulaires de production sont complétés sans rature non justifiée. Toute correction doit être barrée d\'un trait, paraphée et datée — jamais effacée ou masquée.',
        },
        {
          heading: 'Les dossiers de lot : la traçabilité en pratique',
          content:
            'Sélectionnez aléatoirement 3 à 5 dossiers de lot récents et vérifiez pour chacun : la présence de tous les numéros de lot des matières premières utilisées, la cohérence entre les quantités théoriques et les quantités réelles pesées, la présence des résultats de contrôles en cours de fabrication, les signatures de l\'opérateur et du responsable qualité sur chaque étape critique, et le statut de libération du lot (libéré ou bloqué avec justification). C\'est l\'exercice que fera l\'auditeur.',
        },
        {
          heading: 'La gestion des non-conformités et des réclamations',
          content:
            'Un auditeur BPF expérimenté sait qu\'un laboratoire sans non-conformité enregistrée est soit parfait (improbable), soit ne détecte pas ses problèmes (préoccupant). Montrez votre registre de non-conformités avec les actions correctives associées, votre procédure de gestion des réclamations clients, et vos revues de direction ou revues qualité périodiques. La capacité à détecter, enregistrer et corriger les problèmes est le signe d\'un système qualité mature.',
        },
        {
          heading: 'La formation du personnel',
          content:
            'Chaque opérateur en contact avec les produits ou les matières premières doit avoir une formation traçable aux BPF, aux procédures de fabrication et à l\'hygiène. Vérifiez que vous disposez des fiches de formation signées pour chaque membre de l\'équipe de production, que les habilitations aux postes critiques sont documentées, et qu\'une formation de remise à niveau est prévue périodiquement. L\'auditeur peut interroger directement un opérateur sur les BPF — la formation doit être réelle, pas seulement documentée.',
        },
        {
          heading: 'Les locaux, équipements et hygiène',
          content:
            'Parcourez vos locaux de production avec un regard extérieur : les zones propres et sales sont-elles bien séparées ? Les équipements sont-ils nettoyés et les fiches de nettoyage à jour ? Les températures de stockage sont-elles enregistrées ? Les pestes et nuisibles font-ils l\'objet d\'un suivi ? Les tenues de travail sont-elles appropriées et respectées ? Ces éléments, souvent négligés au quotidien, sont systématiquement vérifiés lors d\'un audit terrain.',
        },
        {
          heading: 'Cosmetiqa pour être audit-ready en permanence',
          content:
            'L\'objectif de Cosmetiqa est de rendre les équipes audit-ready sans effort supplémentaire. Chaque ordre de fabrication génère automatiquement un dossier de lot complet avec horodatage, numéros de lot MP, quantités réelles et validations. Le suivi des non-conformités, des contrôles qualité et des libérations de lots est intégré. En cas d\'audit annoncé ou inopinée, vous pouvez présenter n\'importe quel dossier de lot en quelques secondes — sans fouiller dans des classeurs ou rassembler des fichiers épars.',
        },
      ],
    },
  },
  en: {
    'gmp-compliance-cosmetics': {
      category: 'Compliance',
      title: 'GMP cosmetics: what your batch record must contain',
      date: 'March 15, 2026',
      readTime: '8 min',
      intro:
        'Batch traceability is the cornerstone of cosmetic Good Manufacturing Practices (GMP). A well-prepared batch record is your best protection in case of an audit and guarantees consumer safety.',
      sections: [
        {
          heading: 'What is a batch record?',
          content:
            'The batch record (or manufacturing record) is the set of documents that traces the complete history of the manufacture of a cosmetic product. It must allow tracing of all production stages, from raw material procurement to placing the finished product on the market. Regulatory requirements under Regulation (EC) No 1223/2009 and ISO 22716 make these records mandatory for any product placed on the European market.',
        },
        {
          heading: 'Essential elements',
          content:
            'A compliant batch record must contain: product identification (name, reference, batch number, manufacturing date and best-before date), a complete list of raw materials with their supplier batch numbers and certificates of analysis, manufacturing instructions followed step by step with actual weighed quantities, in-process controls with measured results (pH, viscosity, appearance), quality controls on the finished product, and time-stamped signatures of operators and the quality manager.',
        },
        {
          heading: 'The importance of time-stamping',
          content:
            'Every action documented in the batch record must be precisely time-stamped. This allows reconstituting the exact chronology of manufacturing and detecting any anomalies in production timelines — a mixture left too long at high temperature, a shortened cooling step. In case of a complaint or product recall, time-stamping is the first thing authorities verify. With a digital system like Cosmetiqa, time-stamping is automatic and tamper-proof.',
        },
        {
          heading: 'Most common errors during GMP audits',
          content:
            'Common errors during GMP audits include: uncountersigned corrections in paper records, missing signatures on certain steps, supplier batch numbers not recorded for raw materials, or theoretical quantities reported instead of actually weighed quantities. These discrepancies, even minor ones, can lead to non-conformities during an audit.',
        },
        {
          heading: 'How Cosmetiqa simplifies compliance',
          content:
            'Cosmetiqa automatically generates the batch record from data entered during production. Every weighing, every control, every validation is recorded in real time with timestamp and operator ID. The final record is available as PDF, ready for a GMP audit, without any manual re-entry. In case of a product withdrawal or recall, complete traceability of the raw materials used is accessible within seconds.',
        },
      ],
    },
    'digitizing-cosmetic-production': {
      category: 'Production',
      title: 'How to digitize your cosmetic production in 4 weeks',
      date: 'March 2, 2026',
      readTime: '6 min',
      intro:
        'Digitizing cosmetic production is often perceived as a heavy and costly project. Yet with the right approach, it is possible to move from paper-based to an effective digital system in just 4 weeks.',
      sections: [
        {
          heading: 'Week 1: Mapping and preparation',
          content:
            'The first week is dedicated to mapping your existing processes. List all your formulas and manufacturing recipes, your raw materials and associated suppliers, your usual production flows and your existing quality procedures. Do not try to optimize everything from the start — the goal is to capture what currently exists as it is. This is the foundation on which all digitalization rests.',
        },
        {
          heading: 'Week 2: Configuration and data import',
          content:
            'The second week allows you to configure your solution and import your reference data. With Cosmetiqa, formula and raw material data import is done via prepared Excel templates. Our teams support you through this step to ensure fast, error-free entry of your formulas and parameters. By the end of this week, your product catalog and raw material database are operational in the system.',
        },
        {
          heading: 'Week 3: Training and real-condition testing',
          content:
            'The third week is dedicated to training your team and running first tests under real production conditions. You carry out your first productions in the system, running in parallel with your usual methods, to validate the operation and identify necessary adjustments. This dual-entry phase reassures teams and allows correction of final configuration details before definitive go-live.',
        },
        {
          heading: 'Week 4: Production go-live',
          content:
            'In the fourth week, you switch entirely to the digital system. Your team is trained, reference data is in place, and you can immediately start benefiting from the advantages of digitalization: elimination of paper records, automatic batch traceability, real-time stock alerts and GMP compliance built into every production run. Return on investment is typically visible within the first few weeks of operation.',
        },
      ],
    },
    'calculating-cosmetic-formula-cost': {
      category: 'Management',
      title: 'Calculating the true cost of a cosmetic formula',
      date: 'February 18, 2026',
      readTime: '10 min',
      intro:
        'Calculating the cost of a cosmetic formula is often underestimated in its complexity. Between raw material price variations, manufacturing losses and indirect costs, obtaining an accurate figure requires a rigorous method.',
      sections: [
        {
          heading: 'Components of the cost price',
          content:
            'The cost price of a cosmetic formula includes several components: raw materials calculated at the actual purchase price per batch (not the catalog price), primary packaging (bottles, tubes, caps) and secondary packaging (boxes, leaflets), direct labor costs linked to manufacturing time, quality control expenses (laboratory analyses, tests), and a share of overhead costs (energy, equipment depreciation, premises). Omitting any of these items systematically leads to an underestimation of real costs.',
        },
        {
          heading: 'The price variation problem',
          content:
            'One of the major challenges is the variation in raw material prices. The same component may have different purchase prices depending on batches and suppliers, ordered volumes, market fluctuations or supplier changes. The calculation must therefore use the actual price of the raw material batch effectively used in production, not a theoretical average price. This approach, called real batch cost, is the only one that accurately reflects your actual margin.',
        },
        {
          heading: 'Manufacturing losses not to overlook',
          content:
            'Manufacturing losses (evaporation during heating, residues in tanks and pipes, packaging waste) can represent 2 to 8% of the quantity produced depending on the process and equipment. It is essential to measure these losses across several production batches and integrate them into the cost calculation to have an accurate picture. A 5% loss rate on an expensive raw material can significantly shift your actual margin.',
        },
        {
          heading: 'Fixed vs variable costs: beware of small production runs',
          content:
            'For small laboratories, fixed costs (labor, depreciation) weigh much more heavily on the unit cost for small runs than for large ones. A cream produced in a 20 kg batch will have a significantly higher unit cost than the same product manufactured in 200 kg. This reality must be factored into your pricing policy and into your decisions on minimum batch sizes.',
        },
        {
          heading: 'Automate with Cosmetiqa',
          content:
            'Cosmetiqa automatically calculates the cost price of each production batch in real time, based on the actual purchase prices of each raw material used. As soon as a supplier price is updated in the system, all cost calculations are automatically recalculated. You always have a precise, up-to-date view of your margins by product — no Excel spreadsheets to maintain.',
        },
      ],
    },
    'raw-material-traceability': {
      category: 'Traceability',
      title: 'Raw material traceability: challenges and solutions for cosmetic laboratories',
      date: 'February 5, 2026',
      readTime: '7 min',
      intro:
        'Raw material traceability is a regulatory obligation for any cosmetic laboratory operating in Europe. Beyond compliance, it is also a quality management and risk control tool. How to implement it effectively?',
      sections: [
        {
          heading: 'Why raw material traceability is mandatory',
          content:
            'Regulation (EC) No 1223/2009 on cosmetic products requires complete traceability of the ingredients used. If a safety issue is detected on a raw material (contamination, certificate of analysis non-conformity, RAPEX alert), the laboratory must be able to identify within hours all finished product batches that used this material, and if necessary trigger a targeted withdrawal or recall. Without formalized traceability, this exercise is impossible — and the legal exposure is significant.',
        },
        {
          heading: 'Information to capture for each raw material',
          content:
            'For each raw material receipt, it is necessary to record: the INCI name and supplier reference, the supplier batch number (different from your internal batch number), the date of receipt and best-before date (BBD), the quantity received and delivery note, the result of the incoming inspection (visual check, certificate of analysis verified), and the storage location. All this information must be linked to each use in production.',
        },
        {
          heading: 'The critical link: raw material → manufacturing batch',
          content:
            'Traceability is only useful if you can trace back from any finished product batch to the exact raw material batches that were used, with actual weighed quantities. This bidirectional link — from finished product to raw materials, and from raw materials to all finished products that used them — is what is called upstream and downstream traceability. This is the link that authorities verify first during an audit or investigation.',
        },
        {
          heading: 'The limits of paper and Excel systems',
          content:
            'On paper or spreadsheets, traceability is often incomplete or difficult to exploit quickly. Batch numbers are sometimes incorrectly recorded, stock levels do not reflect actual consumption, and reconstructing product traceability in an emergency takes hours of archive searching. In case of a product recall, every hour counts — particularly for notifying authorities and distributors within legal deadlines.',
        },
        {
          heading: 'How Cosmetiqa automates traceability',
          content:
            'In Cosmetiqa, every raw material receipt is recorded with its supplier batch number. During each production run, the system automatically associates the raw material batches consumed with the manufacturing order. In case of a problem with a raw material, searching by RM batch number instantly returns all affected manufacturing orders, the corresponding finished products and their status (in stock, delivered, what quantity). What would take hours with Excel files takes a few seconds.',
        },
      ],
    },
    'cosmetic-lab-inventory-management': {
      category: 'Inventory',
      title: 'Inventory management for cosmetic laboratory: avoiding shortages and excess costs',
      date: 'January 22, 2026',
      readTime: '9 min',
      intro:
        'Well-managed inventory is the prerequisite for smooth and profitable production. For cosmetic laboratories, the challenges are twofold: avoiding shortages that halt production, and limiting dormant stock that unnecessarily ties up cash. An overview of best practices.',
      sections: [
        {
          heading: 'Specific challenges of cosmetic laboratory inventory',
          content:
            'Inventory management in cosmetics has particular constraints compared to other industries. Raw materials have best-before dates (BBD) requiring strict FIFO (first in, first out) management. Some ingredients are sensitive to temperature, light or humidity and require specific storage conditions. Others have long lead times (imported active ingredients, seasonally available plant materials) that require anticipating orders well in advance.',
        },
        {
          heading: 'Setting minimum stock levels per material',
          content:
            'The minimum stock level is the threshold below which a reorder alert should be triggered. It is calculated by multiplying the average daily consumption by the supplier lead time, plus a safety stock buffer. For a material with a 3-week supplier lead time and consumption of 2 kg per week, the minimum stock will be 6 kg safety buffer plus consumption during the reorder period. This setting must be done material by material and reviewed regularly.',
        },
        {
          heading: 'FIFO method and BBD management',
          content:
            'The FIFO principle (First In, First Out) is a GMP obligation in cosmetics: the oldest batches must be consumed first to avoid using expired materials. In practice, this means clearly identifying each batch in stock with its receipt date and BBD, and ensuring operators always pick from the oldest batch. A digital inventory management system greatly facilitates applying this rule by flagging batches approaching their BBD.',
        },
        {
          heading: 'Reducing dormant stock without creating shortages',
          content:
            'Dormant stock is costly: it ties up cash, takes up space and risks expiring. To reduce it, ABC analysis of raw materials is useful: A-materials (high value, high turnover) deserve tight management, while C-materials (low value, low turnover) can be ordered opportunistically. Reducing minimum order quantities by negotiating with suppliers and pooling purchases with other laboratories are also effective levers.',
        },
        {
          heading: 'Cosmetiqa for effortless inventory management',
          content:
            'Cosmetiqa automatically updates stock for every raw material receipt and every executed manufacturing order. Reorder alerts are triggered in real time as soon as a stock level falls below the configured minimum threshold. The dashboard displays total stock value, materials approaching their BBD and active alerts, for an immediate overview without having to navigate dozens of files.',
        },
      ],
    },
    'gmp-audit-preparation': {
      category: 'Compliance',
      title: 'Preparing for a GMP audit: complete checklist for cosmetic laboratories',
      date: 'January 10, 2026',
      readTime: '12 min',
      intro:
        'A GMP (Good Manufacturing Practices) audit can happen at any time — whether triggered by a competent authority, a distributor client or your quality manager. The best preparation is to have nothing to prepare: meaning operating in a compliant manner every day. Here is the complete checklist to assess and strengthen your compliance level.',
      sections: [
        {
          heading: 'Documentation: your first line of defense',
          content:
            'Auditors systematically start with documentation. Verify that you have an up-to-date Cosmetic Product Safety Report (CPSR) for every marketed product, that your manufacturing procedures are documented and approved, that your raw material and finished product specifications are formalized, and that your production forms are completed without unjustified corrections. Any correction must be crossed out with a single line, initialed and dated — never erased or covered.',
        },
        {
          heading: 'Batch records: traceability in practice',
          content:
            'Randomly select 3 to 5 recent batch records and check for each: the presence of all raw material batch numbers used, consistency between theoretical and actually weighed quantities, presence of in-process control results, operator and quality manager signatures on each critical step, and the batch release status (released or blocked with justification). This is the exercise the auditor will perform.',
        },
        {
          heading: 'Managing non-conformities and complaints',
          content:
            'An experienced GMP auditor knows that a laboratory with no recorded non-conformities is either perfect (unlikely) or not detecting its problems (concerning). Show your non-conformity register with associated corrective actions, your customer complaint handling procedure, and your periodic management or quality reviews. The ability to detect, record and correct problems is the hallmark of a mature quality system.',
        },
        {
          heading: 'Personnel training',
          content:
            'Every operator in contact with products or raw materials must have traceable training in GMP, manufacturing procedures and hygiene. Verify that you have signed training records for each member of the production team, that qualifications for critical workstations are documented, and that periodic refresher training is planned. The auditor may directly question an operator about GMP — training must be real, not just documented.',
        },
        {
          heading: 'Premises, equipment and hygiene',
          content:
            'Walk through your production premises with an external eye: are clean and dirty areas clearly separated? Is equipment cleaned with cleaning records up to date? Are storage temperatures recorded? Is pest control being monitored? Are work clothes appropriate and consistently worn? These elements, often overlooked in daily operations, are systematically checked during an on-site audit.',
        },
        {
          heading: 'Cosmetiqa to stay audit-ready at all times',
          content:
            'Cosmetiqa\'s goal is to keep teams audit-ready without extra effort. Every manufacturing order automatically generates a complete batch record with timestamps, raw material batch numbers, actual quantities and validations. Non-conformity tracking, quality controls and batch release management are all integrated. Whether the audit is announced or unannounced, you can present any batch record within seconds — no need to search through binders or gather scattered files.',
        },
      ],
    },
  },
}

const categoryColors: Record<string, string> = {
  Conformité: 'bg-[#1B5FA8]/10 text-[#1B5FA8]',
  Production: 'bg-[#E87B3E]/10 text-[#E87B3E]',
  Gestion: 'bg-green-100 text-green-700',
  Traçabilité: 'bg-purple-100 text-purple-700',
  Stock: 'bg-yellow-100 text-yellow-700',
  Compliance: 'bg-[#1B5FA8]/10 text-[#1B5FA8]',
  Management: 'bg-green-100 text-green-700',
  Traceability: 'bg-purple-100 text-purple-700',
  Inventory: 'bg-yellow-100 text-yellow-700',
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}): Promise<Metadata> {
  const { lang, slug } = await params
  const langArticles = articleContent[lang as keyof typeof articleContent] ?? articleContent.fr
  const article = langArticles[slug]

  if (!article) return {}

  const canonical =
    lang === 'fr'
      ? `${siteUrl}/fr/blog/${slug}`
      : `${siteUrl}/en/blog/${slug}`

  const description = article.intro.length > 160 ? article.intro.slice(0, 157) + '...' : article.intro

  return {
    title: `${article.title} | Cosmetiqa`,
    description,
    openGraph: {
      title: article.title,
      description,
      url: canonical,
      siteName: 'Cosmetiqa',
      type: 'article',
      locale: lang === 'en' ? 'en_US' : 'fr_FR',
    },
    alternates: {
      canonical,
    },
  }
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}) {
  const { lang, slug } = await params
  if (!hasLocale(lang)) notFound()

  const langArticles = articleContent[lang as keyof typeof articleContent] ?? articleContent.fr
  const article = langArticles[slug as keyof typeof langArticles]

  if (!article) {
    const isFr = lang === 'fr'
    return (
      <div className="min-h-screen bg-[#F8F9FA] pt-16">
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-[#1A1A2E] mb-4">
            {isFr ? 'Article en cours de rédaction' : 'Article coming soon'}
          </h1>
          <p className="text-gray-600 mb-8">
            {isFr
              ? 'Cet article sera bientôt disponible. Revenez nous voir !'
              : 'This article will be available soon. Check back later!'}
          </p>
          <Link
            href={`/${lang}/blog`}
            className="inline-flex items-center gap-2 bg-[#1B5FA8] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#1552A0] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {isFr ? 'Voir tous les articles' : 'View all articles'}
          </Link>
        </div>
      </div>
    )
  }

  const isFr = lang === 'fr'

  const canonical = lang === 'fr'
    ? `${siteUrl}/fr/blog/${slug}`
    : `${siteUrl}/en/blog/${slug}`

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.intro.slice(0, 160),
    datePublished: articleDates[slug] ?? '',
    dateModified: articleDates[slug] ?? '',
    url: canonical,
    author: {
      '@type': 'Organization',
      name: 'AIME Solutions',
      url: siteUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: 'AIME Solutions',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical,
    },
  }

  const relatedArticles = (articlesList[lang as keyof typeof articlesList] ?? articlesList.fr)
    .filter((a) => a.slug !== slug)
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-white pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {/* Article header */}
      <div className="bg-gradient-to-br from-[#1B5FA8] to-[#1552A0] text-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/${lang}/blog`}
            className="inline-flex items-center gap-2 text-blue-200 hover:text-white text-sm mb-8 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {isFr ? 'Tous les articles' : 'All articles'}
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <span
              className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                categoryColors[article.category] ?? 'bg-white/20 text-white'
              }`}
            >
              {article.category}
            </span>
            <span className="text-blue-200 text-sm">{article.date}</span>
            <span className="text-blue-200 text-sm">·</span>
            <span className="text-blue-200 text-sm">{article.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-6">{article.title}</h1>
          <p className="text-blue-100 text-xl leading-relaxed">{article.intro}</p>
        </div>
      </div>

      {/* Article content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          {article.sections.map((section, i) => (
            <div key={i} className="mb-10">
              <h2 className="text-2xl font-bold text-[#1A1A2E] mb-4 flex items-center gap-3">
                <span className="w-8 h-8 bg-[#E87B3E] text-white rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0">
                  {i + 1}
                </span>
                {section.heading}
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg">{section.content}</p>
            </div>
          ))}
        </div>

        {/* Author bio */}
        <div className="mt-16 flex items-start gap-4 p-6 bg-[#F8F9FA] rounded-2xl border border-gray-100">
          <div className="w-12 h-12 bg-[#1B5FA8] rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">A</span>
          </div>
          <div>
            <p className="font-semibold text-[#1A1A2E]">AIME Solutions</p>
            <p className="text-sm text-gray-500 mt-1">
              {isFr
                ? 'Éditeur de Cosmetiqa, le logiciel de gestion de production pour laboratoires cosmétiques. Spécialisé dans la traçabilité BPF et la digitalisation des process qualité.'
                : 'Publisher of Cosmetiqa, the production management software for cosmetic laboratories. Specialized in GMP traceability and quality process digitalization.'}
            </p>
          </div>
        </div>

        {/* Related articles */}
        {relatedArticles.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-[#1A1A2E] mb-8">
              {isFr ? 'Articles liés' : 'Related articles'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedArticles.map((related) => (
                <Link
                  key={related.slug}
                  href={`/${lang}/blog/${related.slug}`}
                  className="group p-4 bg-[#F8F9FA] rounded-xl border border-gray-100 hover:border-[#1B5FA8]/30 hover:bg-white transition-all duration-200 flex flex-col gap-2"
                >
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full w-fit ${categoryColors[related.category] ?? 'bg-gray-100 text-gray-600'}`}>
                    {related.category}
                  </span>
                  <p className="font-semibold text-[#1A1A2E] text-sm leading-snug group-hover:text-[#1B5FA8] transition-colors">
                    {related.title}
                  </p>
                  <span className="text-xs text-gray-400">{related.readTime}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-br from-[#1B5FA8] to-[#1552A0] text-white rounded-3xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-3">
            {isFr ? 'Prêt à passer à l\'action ?' : 'Ready to take action?'}
          </h3>
          <p className="text-blue-100 mb-6">
            {isFr
              ? 'Découvrez comment Cosmetiqa peut transformer votre laboratoire.'
              : 'Discover how Cosmetiqa can transform your laboratory.'}
          </p>
          <Link
            href={`/${lang}#contact`}
            className="inline-flex items-center gap-2 bg-[#E87B3E] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#d46c31] transition-colors"
          >
            {isFr ? 'Demander une démo' : 'Request a demo'}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}
