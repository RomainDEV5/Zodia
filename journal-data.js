/* ==========================================================================
   L'Atelier Zodia — Journal de l'atelier
   Pour ajouter un article : copier un bloc ci-dessous, changer l'id (sans accent ni espace),
   écrire le titre, le résumé et le texte. Dans body : un texte simple = un paragraphe,
   { h: 'Un sous-titre' } = un intertitre. date est facultative (format 'AAAA-MM-JJ').
   Les 3 articles ci-dessous sont des textes de départ : relisez-les et adaptez-les à votre pratique.
   ========================================================================== */
window.ZODIA = window.ZODIA || {};
ZODIA.JOURNAL = [
  {
    id: 'quel-bois-pour-un-stylo',
    title: 'Quel bois choisir pour un stylo ?',
    summary: 'Densité, grain, couleur : ce qui fait un bon bois de stylo, et quelques essences qui s’y prêtent.',
    date: '',
    body: [
      'Un stylo se tient des heures entre les doigts : le bois qui le compose doit être agréable au toucher, stable et assez dense pour prendre un beau poli. Tous les bois ne se valent pas pour cet usage.',
      { h: 'Ce que je regarde en premier' },
      'La densité d’abord. Un bois dense, au grain fin, se tourne proprement en pièce mince et garde ses arêtes. Un bois tendre ou très poreux a tendance à s’écailler et à marquer.',
      'La stabilité ensuite : le bois bouge un peu avec l’humidité, et sur une pièce aussi fine qu’un stylo, un bois bien sec est indispensable.',
      { h: 'Quelques essences qui s’y prêtent' },
      'Le noyer apporte des tons chauds et des veines élégantes. Le merisier, rosé au départ, fonce et rougit avec le temps. L’olivier offre des veines très contrastées, chaque pièce est différente.',
      'Parmi les bois exotiques, l’ébène donne un noir profond et un poli éclatant, le padouk un orange vif qui s’assombrit peu à peu, le zebrano des rayures nettes claires et sombres.',
      { h: 'Le choix qui compte vraiment' },
      'Au-delà des caractéristiques techniques, le meilleur bois est celui qui vous plaît. Regardez les veines, imaginez la teinte dans le temps, et n’hésitez pas à demander une pièce sur mesure.'
    ]
  },
  {
    id: 'du-bloc-au-bol',
    title: 'Du bloc brut au bol : les étapes du tournage',
    summary: 'Choisir le bois, dégrossir, creuser, laisser reposer, poncer et huiler : le parcours d’un bol.',
    date: '',
    body: [
      'Un bol tourné commence toujours par un morceau de bois brut, parfois irrégulier, parfois fendu d’un côté. Tout l’art consiste à y trouver la forme qui s’y cache.',
      { h: '1. Choisir et préparer le bloc' },
      'Je repère le sens des fibres, les nœuds et les fentes. Le bloc est scié, ébauché, puis fixé sur le tour, centré avec soin.',
      { h: '2. Dégrossir puis creuser' },
      'À la gouge, le bloc devient peu à peu rond. Je donne d’abord sa forme extérieure au bol, puis je le creuse, en gardant une paroi régulière.',
      { h: '3. Laisser reposer' },
      'Un bois fraîchement tourné continue de bouger en séchant. Selon les pièces, on le laisse reposer avant la finition pour éviter les déformations et les fentes.',
      { h: '4. Poncer et huiler' },
      'Le ponçage se fait avec des grains de plus en plus fins, jusqu’à une surface douce. L’huile naturelle pénètre ensuite le bois, protège la pièce et révèle les veines.',
      'Chaque bol est donc le résultat de plusieurs heures de travail réparties sur plusieurs jours, et aucun ne ressemble tout à fait à un autre.'
    ]
  },
  {
    id: 'pourquoi-le-bois-bouge',
    title: 'Pourquoi le bois bouge (et pourquoi c’est normal)',
    summary: 'Le bois reste vivant : il réagit à l’humidité. Comment l’accompagner pour que vos pièces durent.',
    date: '',
    body: [
      'Le bois est un matériau vivant, même longtemps après avoir été coupé. Il absorbe et rend de l’humidité selon l’air qui l’entoure, et ce mouvement est parfaitement naturel.',
      { h: 'Ce qui se passe' },
      'Quand l’air est humide, le bois gonfle très légèrement. Quand il est sec, il se rétracte. Comme ce mouvement n’est pas le même dans toutes les directions, une pièce peut très légèrement s’ovaliser avec le temps.',
      { h: 'Comment l’accompagner' },
      'Évitez les variations brutales : pas de radiateur, de plaque de cuisson ni de plein soleil à côté de vos pièces, et pas de lave-vaisselle. Une huile alimentaire appliquée de temps en temps aide le bois à rester souple.',
      { h: 'Une fente, que faire ?' },
      'Une toute petite fente de surface n’est généralement pas grave. Si vous avez un doute, écrivez-nous avec une photo : nous vous conseillons volontiers.',
      'Le bois qui vit est le signe d’un matériau authentique. Bien entretenu, il se patine et gagne en beauté au fil des années.'
    ]
  }
];
