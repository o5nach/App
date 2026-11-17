/* Lerninhalte: Epochen, Stilmittel, Vergleichspaare, Formulierungen, Checkliste, Quiz */

window.EPOCHS = [
  {
    id: 'aufklaerung',
    name: 'Aufklärung',
    time: 'ca. 1720–1785',
    leit: 'Vernunft, Toleranz, Mündigkeit',
    kontext: 'Absolutistische Fürsten (teils „aufgeklärt“ wie Friedrich II.), ein aufstrebendes Bürgertum und große Fortschritte der Naturwissenschaften prägen die Zeit. Kant fasst 1784 das Programm zusammen: „Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit.“ Wahlspruch: „Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen!“ Innerhalb der Aufklärung entsteht ab etwa 1740 die Empfindsamkeit, die Gefühl, Freundschaft und Frömmigkeit betont (Klopstock).',
    mensch: 'Ein vernunftbegabtes, erziehbares Wesen, das durch Bildung zu Tugend und Glück finden kann. Optimismus und Fortschrittsglaube. Literatur soll „nützen und erfreuen“ (prodesse et delectare).',
    natur: 'Eine vernünftig geordnete Schöpfung, die man genau beobachtet und in der man die Weisheit Gottes erkennt (Brockes, „Irdisches Vergnügen in Gott“). In der Empfindsamkeit weckt die Natur – Mond, Nacht, Gräber – zärtliche Gefühle.',
    liebe: 'Tugendhaft, vernünftig, gesellig; in der Empfindsamkeit zärtliche Freundschaft und Tränen.',
    gott: 'Vernunftreligion und Toleranz (Lessing, „Nathan der Weise“, 1779). Zugleich fromme Stimmen, die vor dem Hochmut der Vernunft warnen (Claudius, „Abendlied“).',
    form: 'Lehrgedicht, Fabel, Epigramm, Ode, Anakreontik. Klare, verständliche Sprache, logischer Aufbau, belehrende Absicht, Witz und Pointe, oft eine Moral am Ende.',
    autoren: 'Lessing, Gellert, Gleim, Brockes, Wieland, Lichtenberg; Empfindsamkeit: Klopstock, Claudius',
    signale: ['belehrende Absicht, Moral oder Pointe', 'Appell an Vernunft und Urteilskraft', 'Fabel, Epigramm, Lehrgedicht', 'klare Logik, argumentativer Aufbau', 'Natur als geordnetes Werk Gottes', 'Empfindsamkeit: Freundschaft, Mond, Gräber, Tränen'],
    gedichte: ['epigramm', 'fruehengraeber', 'abendlied']
  },
  {
    id: 'sturm',
    name: 'Sturm und Drang',
    time: 'ca. 1767–1785',
    leit: 'Gefühl, Genie, Freiheit',
    kontext: 'Junge Autoren lehnen sich gegen den einseitigen Vernunftglauben der Aufklärung, gegen Ständegesellschaft und absolutistische Fürsten auf. Vorbilder: Rousseau („Zurück zur Natur“), Shakespeare, Herders Begeisterung für Volkslieder.',
    mensch: 'Das Genie: ein schöpferischer, leidenschaftlicher Mensch, der sich keinen Regeln unterwirft. Gefühl und Herz zählen mehr als Verstand.',
    natur: 'Lebendig, beseelt, göttlich (Pantheismus). Die Natur spiegelt die Gefühle des Ich und antwortet ihm – mal jubelnd, mal bedrohlich.',
    liebe: 'Leidenschaftlich, überwältigend, ganz gegenwärtig; Einheit von Liebe, Natur und Ich.',
    gott: 'Kritik an Autoritäten und an einem fernen Gott (Prometheus) oder Gott in der Natur erfahren (Ganymed).',
    form: 'Erlebnislyrik, freie Rhythmen (Hymnen), Volksliedton. Sprache: Ausrufe, Ellipsen, Gedankenstriche, Inversionen, Neologismen, Superlative, Interjektionen („Ach!“, „O“).',
    autoren: 'der junge Goethe, Herder, Bürger, Lenz, Klinger, der junge Schiller (v. a. Dramen)',
    signale: ['viele Ausrufe und Ausrufezeichen', 'stark fühlendes, aktives Ich', 'Dynamik, Bewegung, Tempo', 'Natur reagiert auf das Ich', 'Auflehnung gegen Götter, Väter, Fürsten', 'freie Rhythmen oder volksliedhafte Strophen'],
    gedichte: ['prometheus', 'ganymed', 'willkommen', 'mailied', 'nachtlied1', 'nachtlied2']
  },
  {
    id: 'klassik',
    name: 'Weimarer Klassik',
    time: 'ca. 1786–1805',
    leit: 'Maß, Harmonie, Humanität',
    kontext: 'Beginn mit Goethes Italienreise (1786), Ende mit Schillers Tod (1805). Nach dem Terror der Französischen Revolution setzen Goethe und Schiller nicht auf gewaltsamen Umsturz, sondern auf die Erziehung des Menschen durch Kunst (Schiller: „Über die ästhetische Erziehung des Menschen“, 1795). Vorbild ist die Antike („edle Einfalt, stille Größe“, Winckelmann).',
    mensch: 'Ideal des harmonischen, sittlichen Menschen: Vernunft und Gefühl, Pflicht und Neigung im Gleichgewicht. Humanität: „Edel sei der Mensch, hilfreich und gut!“',
    natur: 'Geordnet und gesetzmäßig; Teil einer harmonischen Weltordnung. Der Mensch fügt sich ein, kann aber als einziger moralisch handeln.',
    liebe: 'Maßvoll, veredelnd, Teil eines ausgewogenen Lebens.',
    gott: 'Götter als Ideal und Vorbild (oft antik); das Göttliche zeigt sich im edlen Handeln des Menschen.',
    form: 'Strenge, ausgewogene Formen: Sonett, Distichon, Ode, Elegie, Ballade. Gehobene, klare Sprache, Sentenzen, antike Mythologie, Allgemeingültigkeit statt persönlicher Gefühlsausbrüche.',
    autoren: 'Goethe, Schiller (Hölderlin steht zwischen Klassik und Romantik)',
    signale: ['belehrender, ruhiger Ton', '„wir“ oder „der Mensch“ statt individuellem Ich', 'Sentenzen und Merksätze', 'regelmäßige, strenge Form', 'Antike, Mythologie, Götter', 'Ideal, Forderung (Konjunktiv „sei“)'],
    gedichte: ['andenmond', 'goettliche', 'naturkunst', 'hoffnung', 'naenie']
  },
  {
    id: 'romantik',
    name: 'Romantik',
    time: 'ca. 1795–1835',
    leit: 'Sehnsucht, Unendlichkeit, Poesie',
    kontext: 'Frühromantik in Jena (Novalis, Brüder Schlegel, Tieck), Hochromantik in Heidelberg (Brentano, Arnim: „Des Knaben Wunderhorn“, 1805–08), Spätromantik (Eichendorff). Hintergrund: napoleonische Kriege, beginnende Industrialisierung, Enttäuschung über Aufklärung und Revolution. Programm: „Die Welt muss romantisiert werden“ (Novalis).',
    mensch: 'Sehnsüchtig, innerlich, oft zerrissen. Interesse an Traum, Unbewusstem, Ahnung. Der Mensch sucht das Unendliche und eine (oft jenseitige) Heimat.',
    natur: 'Beseelt und geheimnisvoll, Spiegel der Seele und Ort religiöser Erfahrung. Bevorzugt: Nacht, Mond, Dämmerung, Wald. Natur kann auch unheimlich sein.',
    liebe: 'Sehnsucht, oft unerfüllt, verloren oder nur erinnert.',
    gott: 'Religiöse Sehnsucht, christliche Bilder; die Natur als Weg zum Göttlichen.',
    form: 'Volksliedstrophe, schlichte Sprache, große Musikalität (Klang, Wiederholung, Synästhesie, Lautmalerei). Konjunktiv II („als ob“), Vagheit, Verschwimmen von Grenzen.',
    autoren: 'Novalis, Brentano, Eichendorff, Tieck, A. W. und F. Schlegel, Arnim, Günderrode',
    signale: ['Sehnsucht, Ferne, Fernweh, Wandern', 'Nacht, Mond, Dämmerung, Wald', 'Konjunktiv II, „als ob“', 'Synästhesie, Klang, Musik', 'Grenzen verschwimmen (Himmel/Erde, Traum/Wirklichkeit)', 'Volksliedton, einfache Sprache'],
    gedichte: ['novalis', 'spinnerin', 'abendstaendchen', 'mondnacht', 'sehnsucht', 'zwielicht', 'wuenschelrute']
  }
];

window.EPOCH_TABLE = [
  ['Leitidee', 'Vernunft und Tugend', 'Gefühl und Genie', 'Maß und Humanität', 'Sehnsucht und Poesie'],
  ['Ich / Mensch', 'vernünftiges, erziehbares Wesen', 'leidenschaftliches Individuum, Rebell', 'harmonischer, sittlicher Mensch (allgemein, „wir“)', 'sehnsüchtiges, oft einsames, zerrissenes Ich'],
  ['Natur', 'geordnetes Werk Gottes, Gegenstand der Erkenntnis', 'beseelt, Spiegel der Gefühle, göttlich', 'geordnet, gesetzmäßig, gleichgültig („unfühlend“)', 'geheimnisvoll, Seelenlandschaft, Weg zum Göttlichen'],
  ['Liebe', 'tugendhaft, gesellig; empfindsam: Freundschaft', 'ekstatisch, gegenwärtig', 'maßvoll, veredelnd', 'unerfüllt, erinnert, ersehnt'],
  ['Zeit / Raum', 'Gegenwart, Gesellschaft', 'Gegenwart, Bewegung', 'zeitlos, allgemeingültig', 'Nacht, Ferne, Vergangenheit, Jenseits'],
  ['Form', 'Fabel, Epigramm, Lehrgedicht, Ode', 'freie Rhythmen, Volkslied', 'Sonett, Distichon, Ode, Elegie', 'Volksliedstrophe, sehr klangvoll'],
  ['Sprache', 'klar, argumentativ, Pointe, Moral', 'Ausrufe, Ellipsen, Neologismen', 'Sentenzen, klar, gehoben', 'Konjunktiv, Synästhesie, Wiederholung']
];

/* Stilmittel: Beispiele werden aus den Gedichten zitiert (p = Gedicht-ID, v = Verse, q = Zitat) */
window.STILMITTEL = [
  { name: 'Alliteration', gruppe: 'Klang', def: 'Gleicher Anlaut bei aufeinanderfolgenden Wörtern.', ex: { p: 'willkommen', v: [14, 14], q: 'frisch und fröhlich' }, wirkung: 'betont zusammengehörige Begriffe, macht sie einprägsam, erzeugt Klang und Rhythmus.' },
  { name: 'Assonanz', gruppe: 'Klang', def: 'Gleichklang der Vokale bei verschiedenen Konsonanten.', ex: { p: 'nachtlied2', v: [2, 4], q: 'Ist Ruh,' }, wirkung: 'erzeugt Klangfarbe und Stimmung; dunkle Vokale (u, o) wirken ruhig oder schwer, helle (i, e) leicht.' },
  { name: 'Lautmalerei (Onomatopoesie)', gruppe: 'Klang', def: 'Nachahmung von Geräuschen durch Sprache.', ex: { p: 'haelfte', v: [14, 14], q: 'Klirren die Fahnen' }, wirkung: 'macht Sinneseindrücke hörbar und unmittelbar erfahrbar.' },
  { name: 'Synästhesie', gruppe: 'Bild', def: 'Verbindung verschiedener Sinneseindrücke.', ex: { p: 'abendstaendchen', v: [3, 3], q: 'Golden wehn die Töne nieder' }, wirkung: 'zeigt Entgrenzung und Verschmelzung der Wahrnehmung, typisch für die Romantik.' },
  { name: 'Metapher', gruppe: 'Bild', def: 'Bildlicher Ausdruck ohne Vergleichswort; Bedeutung wird übertragen.', ex: { p: 'willkommen', v: [5, 5], q: 'Nebelkleid' }, wirkung: 'veranschaulicht, verdichtet Bedeutung, regt die Vorstellung an.' },
  { name: 'Personifikation', gruppe: 'Bild', def: 'Unbelebtes oder Abstraktes erhält menschliche Eigenschaften.', ex: { p: 'willkommen', v: [3, 3], q: 'Der Abend wiegte schon die Erde' }, wirkung: 'belebt die Natur, macht sie zum Mitspieler oder Spiegel des Ich.' },
  { name: 'Vergleich', gruppe: 'Bild', def: 'Verknüpfung zweier Bereiche mit Vergleichswort (wie, als, gleich).', ex: { p: 'zwielicht', v: [3, 3], q: 'Wolken ziehn wie schwere Träume' }, wirkung: 'veranschaulicht durch ein Bild aus einem anderen Bereich.' },
  { name: 'Symbol', gruppe: 'Bild', def: 'Konkreter Gegenstand, der für einen allgemeinen Sinn steht.', ex: { p: 'sehnsucht', v: [4, 4], q: 'Ein Posthorn' }, wirkung: 'verweist auf einen tieferen Sinn (hier: Reise, Ferne, Fernweh).' },
  { name: 'Synekdoche (pars pro toto)', gruppe: 'Bild', def: 'Ein Teil steht für das Ganze.', ex: { p: 'mailied', v: [10, 10], q: 'Aus jeder Brust' }, wirkung: 'lenkt den Blick auf das Wesentliche (die Brust als Sitz des Gefühls steht für den Menschen).' },
  { name: 'Hyperbel', gruppe: 'Bild', def: 'Starke Übertreibung.', ex: { p: 'willkommen', v: [13, 13], q: 'tausend Ungeheuer' }, wirkung: 'steigert die Intensität, zeigt Erregung oder subjektive Wahrnehmung.' },
  { name: 'Oxymoron', gruppe: 'Bild', def: 'Verbindung zweier sich widersprechender Begriffe.', ex: { p: 'haelfte', v: [7, 7], q: 'heilignüchterne' }, wirkung: 'macht Spannungen sichtbar, verbindet Gegensätze zu etwas Neuem.' },
  { name: 'Neologismus', gruppe: 'Wort', def: 'Wortneuschöpfung.', ex: { p: 'mailied', v: [19, 19], q: 'Blütendampfe' }, wirkung: 'zeigt, dass gewöhnliche Sprache nicht ausreicht; Ausdruck von Originalität (Genie).' },
  { name: 'Diminutiv', gruppe: 'Wort', def: 'Verkleinerungsform (-chen, -lein).', ex: { p: 'nachtlied2', v: [6, 6], q: 'Vögelein' }, wirkung: 'drückt Zärtlichkeit, Vertrautheit oder Zerbrechlichkeit aus.' },
  { name: 'Anapher', gruppe: 'Satz', def: 'Wiederholung desselben Wortes am Vers- oder Satzanfang.', ex: { p: 'willkommen', v: [15, 16], q: 'In meinen Adern welches Feuer!' }, wirkung: 'betont, strukturiert, steigert eindringlich.' },
  { name: 'Parallelismus', gruppe: 'Satz', def: 'Gleicher Satzbau in aufeinanderfolgenden Sätzen oder Versen.', ex: { p: 'willkommen', v: [27, 28], q: 'In deinen Küssen welche Wonne!' }, wirkung: 'stellt Aussagen gleichwertig nebeneinander oder hebt in Verbindung mit einer Antithese den Kontrast hervor.' },
  { name: 'Antithese', gruppe: 'Satz', def: 'Gegenüberstellung gegensätzlicher Begriffe oder Aussagen.', ex: { p: 'willkommen', v: [27, 28], q: 'Wonne' }, wirkung: 'zeigt Spannung, Zerrissenheit oder Kontrast (hier: Glück und Schmerz des Abschieds).' },
  { name: 'Chiasmus', gruppe: 'Satz', def: 'Überkreuzstellung von Satzgliedern (ab – ba).', ex: { p: 'willkommen', v: [31, 32], q: 'welch Glück, geliebt zu werden' }, wirkung: 'verschränkt Begriffe kunstvoll, betont Zusammenhang oder Gegensatz.' },
  { name: 'Ellipse', gruppe: 'Satz', def: 'Auslassung von Satzteilen.', ex: { p: 'prometheus', v: [37, 37], q: 'Ich dich ehren? Wofür?' }, wirkung: 'wirkt spontan, erregt, emotional; Sprache folgt dem Gefühl.' },
  { name: 'Inversion', gruppe: 'Satz', def: 'Umstellung der normalen Wortfolge.', ex: { p: 'haelfte', v: [1, 3], q: 'Mit gelben Birnen hänget' }, wirkung: 'hebt das vorangestellte Wort hervor, verzögert die Aussage.' },
  { name: 'Enjambement (Zeilensprung)', gruppe: 'Satz', def: 'Der Satz geht über das Versende hinaus.', ex: { p: 'mondnacht', v: [9, 10], q: 'Und meine Seele spannte' }, wirkung: 'erzeugt Bewegung und Fluss, kann Inhalt (Ausbreiten, Grenzenlosigkeit) formal abbilden.' },
  { name: 'Geminatio (Wortwiederholung)', gruppe: 'Satz', def: 'Unmittelbare Wiederholung eines Wortes.', ex: { p: 'ganymed', v: [20, 20], q: 'Ich komm, ich komme!' }, wirkung: 'verstärkt, drückt Dringlichkeit oder Erregung aus.' },
  { name: 'Polyptoton', gruppe: 'Satz', def: 'Wiederholung eines Wortes in verschiedenen Formen.', ex: { p: 'ganymed', v: [29, 29], q: 'Umfangend umfangen!' }, wirkung: 'zeigt Wechselseitigkeit oder Steigerung (hier: aktiv und passiv zugleich).' },
  { name: 'Akkumulation (Aufzählung)', gruppe: 'Satz', def: 'Reihung von Begriffen zu einem Oberbegriff.', ex: { p: 'prometheus', v: [54, 55], q: 'Zu leiden, zu weinen' }, wirkung: 'veranschaulicht Fülle und Vielfalt.' },
  { name: 'Klimax (Steigerung)', gruppe: 'Satz', def: 'Stufenweise Steigerung.', ex: { p: 'hoffnung', v: [8, 10], q: 'den fröhlichen Knaben' }, wirkung: 'baut Spannung auf, hebt das letzte Glied hervor (hier: Knabe – Jüngling – Greis).' },
  { name: 'Paradoxon', gruppe: 'Gedanke', def: 'Scheinbar widersinnige Aussage, die einen tieferen Sinn enthält.', ex: { p: 'naturkunst', v: [14, 14], q: 'das Gesetz nur kann uns Freiheit geben' }, wirkung: 'regt zum Nachdenken an, formuliert eine überraschende Wahrheit.' },
  { name: 'Sentenz', gruppe: 'Gedanke', def: 'Allgemeingültiger, prägnanter Merksatz.', ex: { p: 'naturkunst', v: [13, 13], q: 'In der Beschränkung zeigt sich erst der Meister' }, wirkung: 'verleiht Allgemeingültigkeit, typisch für die Klassik.' },
  { name: 'Rhetorische Frage', gruppe: 'Gedanke', def: 'Frage, deren Antwort feststeht.', ex: { p: 'prometheus', v: [38, 39], q: 'Hast du die Schmerzen gelindert' }, wirkung: 'zwingt zur Zustimmung, wirkt anklagend oder appellierend.' },
  { name: 'Apostrophe (Anrede)', gruppe: 'Gedanke', def: 'Direkte Anrede einer Person, Gottheit oder Sache.', ex: { p: 'prometheus', v: [1, 1], q: 'Zeus' }, wirkung: 'schafft Unmittelbarkeit, macht das Gedicht zum Dialog.' },
  { name: 'Ausruf (Exclamatio)', gruppe: 'Gedanke', def: 'Ausrufesatz, oft mit Interjektion.', ex: { p: 'mailied', v: [11, 12], q: 'O Erd, o Sonne!' }, wirkung: 'zeigt starke Emotion, Begeisterung oder Schmerz.' },
  { name: 'Imperativ', gruppe: 'Gedanke', def: 'Befehlsform.', ex: { p: 'zwielicht', v: [16, 16], q: 'Hüte dich, sei wach und munter!' }, wirkung: 'appelliert, warnt, fordert auf; zeigt Machtanspruch (z. B. bei Prometheus).' },
  { name: 'Konjunktiv II („als ob“)', gruppe: 'Gedanke', def: 'Möglichkeitsform für Irreales oder Gewünschtes.', ex: { p: 'mondnacht', v: [12, 12], q: 'Als flöge sie nach Haus' }, wirkung: 'hält Aussagen in der Schwebe zwischen Wirklichkeit und Ahnung, typisch romantisch.' },
  { name: 'Pointe', gruppe: 'Gedanke', def: 'Überraschende, zugespitzte Wendung am Schluss, typisch für Epigramm und Fabel.', ex: { p: 'epigramm', v: [3, 4], q: 'fleißiger gelesen' }, wirkung: 'bricht eine Erwartung, macht die Aussage witzig und einprägsam, regt zum Nachdenken an – typisch für die Aufklärung.' },
  { name: 'Mythologische Anspielung', gruppe: 'Gedanke', def: 'Verweis auf antike Götter und Mythen.', ex: { p: 'naenie', v: [14, 14], q: 'Orkus' }, wirkung: 'verleiht Würde und Allgemeingültigkeit, typisch für die Klassik.' }
];

window.PAIRS = [
  {
    id: 'prometheus-goettliche',
    a: 'prometheus', b: 'goettliche',
    aspekt: 'Menschenbild und Verhältnis von Mensch und Göttern',
    aufgabe: 'Interpretieren Sie Goethes Gedicht „Prometheus“. Vergleichen Sie es anschließend mit „Das Göttliche“ im Hinblick auf das dargestellte Menschenbild.',
    kern: 'Gleicher Autor, zwei Epochen: Der Rebell des Sturm und Drang wird zum edlen, hilfreichen Menschen der Klassik.',
    gemeinsam: ['Beide Gedichte stellen den Menschen ins Zentrum und grenzen ihn von den Göttern ab.', 'Beide sind reimlose Hymnen mit kurzen, unregelmäßigen Versen.', 'In beiden ist der Mensch selbst wertvoller oder handlungsfähiger als die Götter.'],
    unterschiede: [
      ['Sprechhaltung', 'individuelles Ich spricht Zeus anklagend an (Apostrophe, Imperativ)', 'allgemeines „wir“, belehrender Ton, Optativ „Edel sei der Mensch“'],
      ['Götterbild', 'Götter sind arm, abhängig, nutzlos', 'Götter sind „höhere Wesen“, die der Mensch ahnt und denen er gleichen soll'],
      ['Menschenbild', 'selbstbewusstes Genie, Schöpfer, Rebell', 'sittlicher Mensch, der hilft, richtet und heilt (Humanität)'],
      ['Gefühl', 'Empörung, Trotz, Stolz (Ausrufe, rhetorische Fragen)', 'Ruhe, Maß, Sentenzen'],
      ['Epoche', 'Sturm und Drang: Geniekult, Auflehnung', 'Klassik: Humanitätsideal, Harmonie, Maß']
    ],
    these: 'Während Prometheus seine Größe durch Abgrenzung und Trotz gegen die Götter gewinnt, entsteht die Würde des Menschen in „Das Göttliche“ durch sittliches Handeln für andere.'
  },
  {
    id: 'prometheus-ganymed',
    a: 'prometheus', b: 'ganymed',
    aspekt: 'Verhältnis des Ich zum Göttlichen',
    aufgabe: 'Interpretieren Sie Goethes „Ganymed“. Vergleichen Sie das Gedicht mit „Prometheus“ hinsichtlich der Beziehung zwischen Ich und Gott.',
    kern: 'Zwei Seiten des Sturm und Drang: Rebellion und Hingabe, beide Ausdruck eines starken Gefühls.',
    gemeinsam: ['Beide sind 1774 entstandene Hymnen in freien Rhythmen.', 'Beide Sprecher sind mythologische Figuren, die ein Gott-Ich-Verhältnis austragen.', 'Beide sind von intensivem Gefühl geprägt (Ausrufe, Ellipsen).'],
    unterschiede: [
      ['Haltung', 'Abgrenzung, Trotz, Verweigerung der Ehrfurcht', 'Sehnsucht, Hingabe, Verschmelzung'],
      ['Bewegungsrichtung', 'statisch: „Hier sitz ich“ – auf der Erde', 'dynamisch: „Hinauf!“, „Aufwärts!“'],
      ['Gottesbild', 'Zeus als machtloser, neidischer Herrscher', '„Alliebender Vater“, in der Natur erfahrbar (Pantheismus)'],
      ['Natur', 'Natur als eigener Besitz („meine Erde“, „meine Hütte“)', 'Natur als liebende Gottheit („Frühling, Geliebter!“)']
    ],
    these: 'Prometheus und Ganymed zeigen zwei Wege des Sturm-und-Drang-Ich: die Selbstbehauptung gegen Gott und die Selbstauflösung in Gott.'
  },
  {
    id: 'willkommen-spinnerin',
    a: 'willkommen', b: 'spinnerin',
    aspekt: 'Liebe und Trennung',
    aufgabe: 'Interpretieren Sie „Willkommen und Abschied“. Vergleichen Sie es mit Brentanos „Der Spinnerin Nachtlied“ unter dem Aspekt der Darstellung von Liebe und Trennung.',
    kern: 'Erlebte, gegenwärtige Liebe (Sturm und Drang) gegen erinnerte, verlorene Liebe (Romantik).',
    gemeinsam: ['Nacht und Mond sind wichtige Motive.', 'Beide thematisieren Trennung von der geliebten Person.', 'Beide sind regelmäßig gereimt und volksliedhaft-sangbar.'],
    unterschiede: [
      ['Zeit', 'Gegenwart und unmittelbare Vergangenheit, chronologische Handlung', 'Erinnerung; Vergangenheit und Gegenwart kreisen ineinander'],
      ['Ich', 'aktiv, reitet, handelt („geschwind zu Pferde“)', 'passiv, allein, spinnt und wartet'],
      ['Natur', 'bedrohlich, aber überwunden', 'Nachtigall und Mond als Erinnerungsträger'],
      ['Ende', 'Jubel über das Lieben trotz Abschied', 'Hoffnung nur auf Gott; Weinen bleibt verwehrt'],
      ['Form', 'fortschreitende Strophen, Kreuzreim', 'kreisende Wiederholungen, nur zwei Reimklänge – Form bildet Monotonie ab']
    ],
    these: 'Bei Goethe ist Liebe eine Kraft, die selbst den Abschied in Glück verwandelt; bei Brentano bleibt sie als unerfüllte Sehnsucht in einer endlosen Erinnerungsschleife gefangen.'
  },
  {
    id: 'mailied-mondnacht',
    a: 'mailied', b: 'mondnacht',
    aspekt: 'Verhältnis von Ich und Natur',
    aufgabe: 'Interpretieren Sie Eichendorffs „Mondnacht“. Vergleichen Sie es mit Goethes „Mailied“ hinsichtlich der Beziehung zwischen Ich und Natur.',
    kern: 'Lauter, sonniger Jubel am Tag gegen leise, nächtliche Andacht.',
    gemeinsam: ['Die Natur ist in beiden beseelt und wird personifiziert.', 'Liebe spielt eine Rolle (Mailied: Mädchen; Mondnacht: Kuss von Himmel und Erde).', 'In beiden erlebt das Ich eine Einheit mit der Natur.'],
    unterschiede: [
      ['Tageszeit', 'Frühlingsmorgen, Sonne', 'Nacht, Mond, Sterne'],
      ['Stimmung', 'überschwänglich, laut, Ausrufe', 'still, sanft, leise („sacht“, „leis“)'],
      ['Modus', 'Indikativ, Gewissheit', 'Konjunktiv II, Ahnung („als hätt“, „als flöge“)'],
      ['Ziel', 'diesseitige Liebe zu einem Mädchen', 'Heimkehr der Seele, transzendente Heimat'],
      ['Ich', 'Ich tritt sofort und dauernd auf', 'Ich erscheint erst in Str. 3 („meine Seele“)']
    ],
    these: 'Im „Mailied“ steigern sich Natur und Liebe im Diesseits zu jubelnder Gegenwart, in „Mondnacht“ wird die Natur zum leisen Übergang in eine jenseitige Heimat.'
  },
  {
    id: 'nachtlied1-nachtlied2',
    a: 'nachtlied1', b: 'nachtlied2',
    aspekt: 'Sehnsucht nach Ruhe',
    aufgabe: 'Interpretieren Sie „Ein Gleiches“. Vergleichen Sie es mit „Wandrers Nachtlied“ unter dem Aspekt der Sehnsucht nach Ruhe.',
    kern: 'Bitte um Frieden (Gebet) gegen stille Gewissheit kommender Ruhe.',
    gemeinsam: ['Gleicher Autor, ähnlicher Titel und Zeitraum (1776/1780).', 'Beide sind kurz (8 Verse) und thematisieren Ruhe.', 'Beide schließen mit einem Ausblick auf Ruhe für das Ich.'],
    unterschiede: [
      ['Sprechhaltung', 'Gebet an eine himmlische Macht', 'Selbstansprache, Naturbeobachtung'],
      ['Ruhe', 'erbeten, noch nicht da', 'in der Natur schon da, für das Ich verheißen („balde“)'],
      ['Gefühl', 'Erschöpfung, Klage („Ach“)', 'Gelassenheit'],
      ['Natur', 'fehlt fast völlig', 'zentral: Gipfel, Wipfel, Vögel']
    ],
    these: 'Während das Ich in „Wandrers Nachtlied“ den Frieden noch flehend von außen erbittet, findet es ihn in „Ein Gleiches“ durch das Einfügen in die Ordnung der Natur – eine Entwicklung hin zur Klassik.'
  },
  {
    id: 'nachtlied2-mondnacht',
    a: 'nachtlied2', b: 'mondnacht',
    aspekt: 'Nacht und Natur als Erfahrung von Ruhe und Transzendenz',
    aufgabe: 'Interpretieren Sie Eichendorffs „Mondnacht“. Vergleichen Sie es mit Goethes „Ein Gleiches“ im Hinblick auf die Darstellung von Natur und Ruhe.',
    kern: 'Ruhe als Tod/Schlaf im Diesseits gegen Flug der Seele ins Jenseits.',
    gemeinsam: ['Abend- bzw. Nachtszene, Stille in der Natur.', 'Bewegung des Blicks durch die Landschaft.', 'Schluss mit Bezug auf das Ich und einen Zustand jenseits des Alltags.'],
    unterschiede: [
      ['Bewegung', 'von oben nach unten, zur Ruhe hin', 'von unten nach oben, Aufschwung der Seele'],
      ['Ziel', 'Ruhe, Einschlafen, Tod (offen)', 'Heimkehr („nach Haus“), religiöse Hoffnung'],
      ['Modus', 'Indikativ, Aussage', 'Konjunktiv II, Ahnung'],
      ['Form', 'unregelmäßig, sehr knapp', 'regelmäßige Volksliedstrophe']
    ],
    these: 'Goethe fügt den Menschen in den natürlichen Kreislauf von Ruhe und Vergehen ein; Eichendorff lässt die Natur zum Tor einer himmlischen Heimat werden.'
  },
  {
    id: 'willkommen-zwielicht',
    a: 'willkommen', b: 'zwielicht',
    aspekt: 'Bedrohliche Natur',
    aufgabe: 'Interpretieren Sie Eichendorffs „Zwielicht“. Vergleichen Sie es mit „Willkommen und Abschied“ hinsichtlich der Darstellung der bedrohlichen Natur.',
    kern: 'Die Nacht als Hindernis, das das Gefühl überwindet, gegen die Dämmerung als echte Gefahr.',
    gemeinsam: ['Natur wird personifiziert und wirkt unheimlich.', 'Dämmerung/Nacht als Zeit der Gefahr.', 'Vergleiche und Bilder aus dem Bereich des Unheimlichen.'],
    unterschiede: [
      ['Reaktion des Ich', 'Mut, Feuer, Leidenschaft überwinden die Angst', 'Warnung, Misstrauen, Wachsamkeit'],
      ['Bedrohung', 'nur in der Wahrnehmung (Ungeheuer der Fantasie)', 'auch zwischenmenschlich: falscher Freund, Jäger'],
      ['Sprecher', 'Ich erzählt eigenes Erlebnis', 'Du-Ansprache, allgemeine Lebensregel'],
      ['Ende', 'Liebesglück', 'ambivalent: Wiedergeburt und Verlust']
    ],
    these: 'Bei Goethe ist die bedrohliche Nacht ein Spiegel, an dem sich die Kraft des liebenden Ich beweist; bei Eichendorff wird die Dämmerung zum Sinnbild einer unsicheren Welt, in der Schein und Sein auseinanderfallen.'
  },
  {
    id: 'naturkunst-novalis',
    a: 'naturkunst', b: 'novalis',
    aspekt: 'Programmatisches Verständnis von Kunst und Erkenntnis',
    aufgabe: 'Interpretieren Sie Novalis’ „Wenn nicht mehr Zahlen und Figuren“. Vergleichen Sie es mit Goethes „Natur und Kunst“ im Hinblick auf das jeweilige Kunstverständnis.',
    kern: 'Kunst durch Maß und Gesetz gegen Poesie als magische, alles erlösende Kraft.',
    gemeinsam: ['Beide sind programmatische Gedichte über Kunst.', 'Beide verbinden Gegensätze (Natur/Kunst; Licht/Schatten).', 'Beide gipfeln in einer pointierten Schlussaussage.'],
    unterschiede: [
      ['Weg zur Vollendung', 'Selbstbeschränkung, „redliches Bemühen“, Gesetz', 'Poesie, Märchen, Liebe, ein „geheimes Wort“'],
      ['Haltung zur Vernunft', 'Ausgleich von Geist und Natur', 'Kritik an „Zahlen und Figuren“ und „Tiefgelehrten“'],
      ['Form', 'strenges Sonett: Form beweist These', 'ein einziger Wenn-dann-Satz in Paarreimen: Erwartung baut sich auf'],
      ['Epoche', 'Klassik: Maß, Bildung, Harmonie', 'Frühromantik: Poetisierung der Welt']
    ],
    these: 'Goethe sieht Kunst als Ergebnis von Disziplin und Maß, Novalis als befreiende Gegenkraft zu einer rational verkürzten Welt.'
  },
  {
    id: 'mailied-haelfte',
    a: 'mailied', b: 'haelfte',
    aspekt: 'Natur als Spiegel des Lebensgefühls',
    aufgabe: 'Interpretieren Sie Hölderlins „Hälfte des Lebens“. Vergleichen Sie es mit Goethes „Mailied“ hinsichtlich der Funktion der Natur.',
    kern: 'Ungebrochene Fülle gegen Fülle und drohenden Verlust.',
    gemeinsam: ['Blühende, fruchtbare Natur und Liebe (Küsse) werden gefeiert.', 'Natur spiegelt das Innere.'],
    unterschiede: [
      ['Aufbau', 'gleichmäßige Steigerung über neun Strophen', 'zwei antithetische Hälften (Sommer – Winter)'],
      ['Zeit', 'Gegenwart, Frühling', 'Gegenwart und angstvoll erwartete Zukunft'],
      ['Ich', 'jubelnd, liebend', 'klagend („Weh mir“), ratlos'],
      ['Klang', 'helle, schnelle Rhythmen, Reim', 'reimlos; harte Laute am Ende („Klirren“)']
    ],
    these: 'Im „Mailied“ bestätigt die Natur das Glück des Ich; in „Hälfte des Lebens“ wird gerade die Schönheit der Natur zum Maßstab eines drohenden Verlustes.'
  },
  {
    id: 'andenmond-abendlied',
    a: 'andenmond', b: 'abendlied',
    aspekt: 'Mond und Nacht als Quelle von Trost',
    aufgabe: 'Interpretieren Sie Goethes „An den Mond“. Vergleichen Sie das Gedicht anschließend mit Claudius’ „Abendlied“ im Hinblick auf die Bedeutung von Mond und Nacht für den Menschen.',
    kern: 'Der Mond als stiller Freund eines einsamen Ich gegen den Mond als Gleichnis für die Grenzen menschlicher Erkenntnis.',
    gemeinsam: ['Der Mond ist in beiden Gedichten Ausgangspunkt und Bezugspunkt.', 'Beide verbinden Abend- und Nachtstimmung mit der Suche nach Ruhe und Trost.', 'Beide sind liedhaft, regelmäßig gereimt und wurden vielfach vertont.'],
    unterschiede: [
      ['Sprechsituation', 'einzelnes Ich spricht Mond und Fluss direkt an', '„wir“ und „ihr“: Gemeinschaft, Gebet, Gute-Nacht-Wunsch'],
      ['Trostquelle', 'Natur als Freund, ein vertrauter Mensch', 'Gott, Gottvertrauen, Gemeinschaft'],
      ['Haltung zur Welt', 'Rückzug vor der Welt „ohne Haß“', 'Demut, Kritik am Hochmut der Vernunft („Luftgespinste“)'],
      ['Gefühl', 'Klage über verlorene Liebe, innere Zerrissenheit', 'Gelassenheit, Geborgenheit, Mitgefühl („kranken Nachbar“)'],
      ['Form', 'Kreuzreim, Trochäus, männliche Kadenz', 'Schweifreim, Jambus, Volks- und Kirchenliedton'],
      ['Epoche', 'zwischen Sturm und Drang und Klassik', 'Aufklärung/Empfindsamkeit mit Vernunftkritik']
    ],
    these: 'Bei Claudius führt der Blick auf den halb sichtbaren Mond zu Demut vor Gott und zur Einsicht in die Grenzen der Vernunft; bei Goethe wird der Mond zum stillen Freund, der dem vereinzelten Ich hilft, sein Leid zu tragen.'
  },
  {
    id: 'abendlied-mondnacht',
    a: 'abendlied', b: 'mondnacht',
    aspekt: 'Die Nacht als Erfahrung des Göttlichen',
    aufgabe: 'Interpretieren Sie Eichendorffs „Mondnacht“. Vergleichen Sie es mit Claudius’ „Abendlied“ unter dem Aspekt der religiösen Deutung der Nacht.',
    kern: 'Gebet und Gottvertrauen in der Aufklärung gegen romantische Ahnung des Göttlichen in der Natur.',
    gemeinsam: ['Mondnacht, Stille und Nebel bzw. Blütenschimmer prägen die Szene.', 'In beiden hat die Nacht eine religiöse Dimension.', 'Beide verwenden einen schlichten Volksliedton.'],
    unterschiede: [
      ['Gottesbezug', 'Gott wird direkt im Gebet angeredet', 'Göttliches nur in Bildern geahnt (Himmel küsst Erde)'],
      ['Modus', 'Indikativ, Imperative, Bitten', 'Konjunktiv II („als hätt“, „als flöge“)'],
      ['Gemeinschaft', '„wir“, „Brüder“, „Nachbar“', 'einzelne Seele'],
      ['Erkenntnis', 'Grenzen der Vernunft, Demut', 'Gefühl, Ahnung, Sehnsucht nach Heimat'],
      ['Epoche', 'Aufklärung/Empfindsamkeit', 'Romantik']
    ],
    these: 'Claudius ordnet die Nacht in ein vertrauensvolles Gebet ein, Eichendorff macht sie selbst zum Ort einer Ahnung des Göttlichen, die in der Schwebe bleibt.'
  },
  {
    id: 'epigramm-naturkunst',
    a: 'epigramm', b: 'naturkunst',
    aspekt: 'Kunstverständnis und Aufgabe der Dichtung',
    aufgabe: 'Interpretieren Sie Goethes „Natur und Kunst“. Vergleichen Sie es mit Lessings Epigramm „Die Sinngedichte an den Leser“ im Hinblick auf das jeweilige Verständnis von Dichtung.',
    kern: 'Dichtung soll gelesen und genutzt werden (Aufklärung) gegen Dichtung als Ergebnis von Maß und Selbstbeschränkung (Klassik).',
    gemeinsam: ['Beide sind poetologische Gedichte, die über Kunst nachdenken.', 'Beide arbeiten mit Antithesen und enden mit einer zugespitzten Aussage.', 'Beide verbinden Form und Aussage eng miteinander (Kürze bzw. strenge Sonettform).'],
    unterschiede: [
      ['Blickrichtung', 'Leser und Literaturbetrieb', 'Künstler und seine Bildung'],
      ['Ton', 'witzig, ironisch, kritisch', 'ernst, reflektierend, sentenzhaft'],
      ['Ziel der Kunst', 'Nutzen: gelesen und verstanden werden', 'Vollendung durch Maß und Gesetz'],
      ['Form', 'Epigramm, 4 Verse, Pointe', 'Sonett, 14 Verse, These – Synthese']
    ],
    these: 'Lessing fordert eine Dichtung, die im Alltag der Leser ankommt, Goethe eine Dichtung, die durch Selbstbeschränkung zur Vollendung findet – Nutzen der Aufklärung gegen Ideal der Klassik.'
  }
];

window.PHRASES = [
  { gruppe: 'Einleitung / Basissatz', items: [
    'Das Gedicht „[Titel]“ von [Autor], das [Jahr] entstanden ist, thematisiert [Thema].',
    'In dem [Jahr] veröffentlichten Gedicht „[Titel]“ gestaltet [Autor] [Thema].',
    'Das der Epoche [Epoche] zuzuordnende Gedicht „[Titel]“ handelt von …'
  ] },
  { gruppe: 'Deutungshypothese', items: [
    'Beim ersten Lesen entsteht der Eindruck, dass …',
    'Es lässt sich vermuten, dass das Gedicht … zum Ausdruck bringt.',
    'Das Gedicht kann als Ausdruck … gedeutet werden.',
    'Im Folgenden soll gezeigt werden, dass …'
  ] },
  { gruppe: 'Inhalt und Aufbau', items: [
    'Das Gedicht besteht aus [Zahl] Strophen mit je [Zahl] Versen.',
    'In der ersten Strophe beschreibt das lyrische Ich …',
    'Die zweite Strophe knüpft daran an, indem …',
    'Mit „Doch“ (V. x) setzt eine Wende ein: …',
    'Den Höhepunkt bildet die letzte Strophe, in der …'
  ] },
  { gruppe: 'Sprache und Form deuten', items: [
    'Die Personifikation „…“ (V. x) verdeutlicht, dass …',
    'Durch die Anapher in V. x f. wird … besonders hervorgehoben.',
    'Der Kreuzreim und das regelmäßige Metrum unterstreichen die harmonische Stimmung.',
    'Das Enjambement in V. x f. bildet die Bewegung … formal ab.',
    'Die Häufung von Ausrufen spiegelt die innere Erregung des lyrischen Ich wider.',
    'Auffällig ist der Wechsel vom Indikativ in den Konjunktiv II (V. x), wodurch …'
  ] },
  { gruppe: 'Überleitung zum zweiten Gedicht', items: [
    'Eine ähnliche / ganz andere Sicht auf … findet sich in dem Gedicht „[Titel]“ von [Autor], [Jahr].',
    'Im Folgenden wird Gedicht A mit [Autor]s „[Titel]“ unter dem Aspekt … verglichen.',
    'Auch [Autor] setzt sich in „[Titel]“ mit … auseinander, allerdings …'
  ] },
  { gruppe: 'Gemeinsamkeiten', items: [
    'Beide Gedichte thematisieren …',
    'Ebenso wie in „…“ wird auch in „…“ …',
    'In beiden Texten fällt auf, dass …',
    'Vergleichbar ist zudem …',
    'Gleichermaßen …'
  ] },
  { gruppe: 'Unterschiede', items: [
    'Während in „…“ …, ist in „…“ …',
    'Im Gegensatz zu „…“ …',
    'Anders als das lyrische Ich in Gedicht A …',
    '„…“ hingegen / dagegen …',
    'Demgegenüber steht in Gedicht B …',
    'Ein wesentlicher Unterschied besteht darin, dass …'
  ] },
  { gruppe: 'Epochenbezug', items: [
    'Das Gedicht weist typische Merkmale des Sturm und Drang auf, etwa …',
    'Die Hinwendung zu … entspricht dem Programm der Klassik.',
    'Typisch romantisch ist …',
    'Die unterschiedliche Gestaltung lässt sich auf die Epochen zurückführen: …'
  ] },
  { gruppe: 'Schluss', items: [
    'Zusammenfassend lässt sich festhalten, dass …',
    'Die eingangs formulierte Deutungshypothese hat sich bestätigt / muss ergänzt werden: …',
    'Der Vergleich zeigt, dass beide Gedichte … unterschiedlich beantworten.',
    'Beide Gedichte sind auch heute noch aktuell, weil …'
  ] }
];

window.ZITIEREN = [
  ['Ein Vers', '„Wie lacht die Flur!“ (V. 4)'],
  ['Zwei Verse', '„Über allen Gipfeln / Ist Ruh“ (V. 1 f.) – der Schrägstrich markiert das Versende'],
  ['Mehr als zwei Verse', '(V. 9 ff.) oder genauer (V. 9–12)'],
  ['Auslassung', '„Es war, als hätt der Himmel […] geküßt“ (V. 1 f.)'],
  ['Anpassung', 'Das Ich will den Himmel „[bedecken]“ – eigene Änderungen in eckigen Klammern'],
  ['Zwei Gedichte', 'Bei zwei Texten den Titel ergänzen: (Mondnacht, V. 12) oder (Text B, V. 12)'],
  ['Paraphrase', 'Ohne Anführungszeichen, aber mit Verweis: (vgl. V. 5–8)']
];

window.CHECKLIST = [
  { gruppe: 'Einleitung', items: [
    'Basissatz mit Titel, Autor, Entstehungsjahr, Textsorte und Thema',
    'Deutungshypothese formuliert (vorläufig, prüfbar)'
  ] },
  { gruppe: 'Interpretation Gedicht A', items: [
    'Inhalt und Aufbau knapp und gegliedert, nicht nacherzählt',
    'Sprechsituation geklärt (lyrisches Ich, Adressat, Zeit, Ort)',
    'Form (Strophen, Metrum, Reim, Kadenz) mit Funktion erklärt',
    'Jedes Stilmittel mit Zitat, Versangabe UND Wirkung',
    'Form und Inhalt aufeinander bezogen'
  ] },
  { gruppe: 'Vergleich', items: [
    'Überleitung mit Basissatz zu Gedicht B',
    'Vergleich aspektorientiert (nicht nur nacheinander)',
    'Gemeinsamkeiten UND Unterschiede benannt',
    'Vergleichsaspekt aus der Aufgabenstellung durchgängig beachtet',
    'Epochenbezug zur Erklärung der Unterschiede genutzt'
  ] },
  { gruppe: 'Schluss und Sprache', items: [
    'Fazit greift Deutungshypothese wieder auf',
    'Durchgehend Präsens',
    'Lyrisches Ich nicht mit dem Autor gleichgesetzt',
    'Fachbegriffe korrekt verwendet (Vers statt Zeile, Strophe statt Absatz)',
    'Sachliche Sprache, keine Umgangssprache, kein „ich finde“',
    'Rechtschreibung, Zeichensetzung und Zitierweise geprüft'
  ] }
];

window.FEHLER = [
  ['„Goethe reitet zu seiner Geliebten.“', '„Das lyrische Ich reitet zu seiner Geliebten.“', 'Autor und Sprecher sind nicht identisch.'],
  ['„In Zeile 5 steht …“', '„In Vers 5 heißt es …“', 'In Gedichten spricht man von Versen.'],
  ['„Es gibt eine Alliteration (V. 14).“', '„Die Alliteration „frisch und fröhlich“ (V. 14) betont die unbeschwerte Stimmung trotz der Gefahr.“', 'Stilmittel immer mit Zitat und Funktion.'],
  ['„Das lyrische Ich ritt los.“', '„Das lyrische Ich reitet los.“', 'Interpretationen stehen im Präsens.'],
  ['„Das Gedicht ist sehr schön.“', '„Die regelmäßige Form erzeugt eine harmonische Wirkung.“', 'Statt persönlicher Wertung: begründete Beschreibung der Wirkung.'],
  ['Erst A komplett, dann B komplett, am Ende ein Satz Vergleich', 'Nach der Interpretation von A Aspekt für Aspekt vergleichen', 'Der Vergleich ist das Ziel, nicht ein Anhängsel.'],
  ['„Das Gedicht ist typisch Romantik, weil es um Natur geht.“', '„Typisch romantisch ist die Natur als Spiegel der Seele und Ort der Sehnsucht, etwa …“', 'Natur gibt es in allen drei Epochen – entscheidend ist WIE sie gestaltet ist.']
];

window.ZEITPLAN = [
  ['Aufgabe und Gedichte lesen, markieren', 0.12],
  ['Stoffsammlung: Gedicht A analysieren', 0.18],
  ['Vergleichstabelle zu Gedicht B anlegen', 0.10],
  ['Gliederung und Deutungshypothese', 0.05],
  ['Schreiben: Einleitung und Interpretation A', 0.25],
  ['Schreiben: Vergleich und Schluss', 0.22],
  ['Korrekturlesen', 0.08]
];

window.FORMEN = [
  { name: 'Volksliedstrophe', text: 'Meist 4 Verse, Kreuzreim, drei- oder vierhebig, einfache Sprache. Beliebt im Sturm und Drang und in der Romantik.', bsp: 'mondnacht' },
  { name: 'Freie Rhythmen', text: 'Reimlos, ohne festes Metrum, unterschiedliche Verslängen. Ausdruck von Freiheit und Gefühl, typisch für Hymnen des Sturm und Drang.', bsp: 'prometheus' },
  { name: 'Sonett', text: '14 Verse: zwei Quartette und zwei Terzette, meist fünfhebiger Jambus. Strenge Form, oft These – Antithese – Synthese. Typisch für die Klassik.', bsp: 'naturkunst' },
  { name: 'Distichon', text: 'Verspaar aus Hexameter und Pentameter, aus der Antike übernommen. Typisch für Klassik (Elegien, Epigramme).', bsp: 'naenie' },
  { name: 'Hymne', text: 'Feierlicher Lobgesang, oft an Götter oder Naturmächte gerichtet; im Sturm und Drang in freien Rhythmen.', bsp: 'ganymed' }
];

window.METREN = [
  { name: 'Jambus', muster: 'xX', bsp: 'Ge-dicht, ver-stehn', wirkung: 'fließend, natürlich, häufigstes Versmaß' },
  { name: 'Trochäus', muster: 'Xx', bsp: 'Son-ne, Rau-schen', wirkung: 'bestimmt, liedhaft, manchmal schwer' },
  { name: 'Daktylus', muster: 'Xxx', bsp: 'Kö-ni-gin, ster-ben-de', wirkung: 'schwingend, tänzerisch, bewegt' },
  { name: 'Anapäst', muster: 'xxX', bsp: 'Pa-ra-dies, Har-mo-nie', wirkung: 'drängend, vorwärtstreibend' }
];

window.REIME = [
  ['Paarreim', 'aabb', 'Verbindet je zwei Verse; wirkt schlicht, eingängig, manchmal kindlich oder spruchhaft.'],
  ['Kreuzreim', 'abab', 'Verschränkt die Verse; wirkt harmonisch, ausgewogen, liedhaft.'],
  ['Umarmender Reim', 'abba', 'Rahmt ein; wirkt geschlossen, kreisend, manchmal beengend.'],
  ['Schweifreim', 'aabccb', 'Variation, wirkt bewegter.'],
  ['Waise / reimlos', 'xaxa / —', 'Einzelne reimlose Verse oder ganz reimlose Gedichte wirken freier, offener.']
];

window.EPOCH_QUIZ = [
  { q: 'In meinen Adern welches Feuer! / In meinem Herzen welche Glut!', a: 'sturm', why: 'Leidenschaft, Ausrufe, Anapher – Gefühlsintensität des Sturm und Drang (Goethe, „Willkommen und Abschied“).' },
  { q: 'Edel sei der Mensch, / Hilfreich und gut!', a: 'klassik', why: 'Humanitätsideal, Optativ „sei“, allgemeiner Mensch (Goethe, „Das Göttliche“).' },
  { q: 'Und meine Seele spannte / Weit ihre Flügel aus, / Flog durch die stillen Lande, / Als flöge sie nach Haus.', a: 'romantik', why: 'Konjunktiv II, Sehnsucht nach jenseitiger Heimat (Eichendorff, „Mondnacht“).' },
  { q: 'In der Beschränkung zeigt sich erst der Meister, / Und das Gesetz nur kann uns Freiheit geben.', a: 'klassik', why: 'Sentenz, Maß, Gesetz – Programm der Klassik (Goethe, „Natur und Kunst“).' },
  { q: 'Ich dich ehren? Wofür?', a: 'sturm', why: 'Ellipse, Auflehnung gegen Gott, Geniegedanke (Goethe, „Prometheus“).' },
  { q: 'Golden wehn die Töne nieder, / Stille, stille, laß uns lauschen!', a: 'romantik', why: 'Synästhesie und Musikalität (Brentano, „Abendständchen“).' },
  { q: 'O Erd, o Sonne! / O Glück, o Lust!', a: 'sturm', why: 'Ausrufe, Ellipsen, jubelnde Einheit von Ich und Natur (Goethe, „Mailied“).' },
  { q: 'Und man in Märchen und Gedichten / Erkennt die wahren Weltgeschichten', a: 'romantik', why: 'Poesie als wahre Erkenntnis, Kritik am Rationalismus (Novalis).' },
  { q: 'Auch das Schöne muß sterben! Das Menschen und Götter bezwinget', a: 'klassik', why: 'Antike Form (Distichon), Mythologie, allgemeine Aussage (Schiller, „Nänie“).' },
  { q: 'Ach, wer da mitreisen könnte / In der prächtigen Sommernacht!', a: 'romantik', why: 'Fernweh, Konjunktiv, Nacht (Eichendorff, „Sehnsucht“).' },
  { q: 'Umfangend umfangen! / Aufwärts an deinen Busen, / Alliebender Vater!', a: 'sturm', why: 'Ekstatische Verschmelzung mit dem Göttlichen in der Natur (Goethe, „Ganymed“).' },
  { q: 'Im Herzen kündet es laut sich an: / Zu was Besserm sind wir geboren!', a: 'klassik', why: 'Allgemeingültiges „wir“, idealistisches Menschenbild (Schiller, „Hoffnung“).' },
  { q: 'Wir stolze Menschenkinder / Sind eitel arme Sünder / Und wissen gar nicht viel', a: 'aufklaerung', why: 'Demut und Kritik am Hochmut der Vernunft im Volksliedton (Claudius, „Abendlied“) – Aufklärung/Empfindsamkeit.' },
  { q: 'Wir wollen weniger erhoben / Und fleißiger gelesen sein.', a: 'aufklaerung', why: 'Epigramm mit witziger Pointe und Kritik (Lessing) – typisch für die Aufklärung.' },
  { q: 'Willkommen, o silberner Mond, / Schöner, stiller Gefährt der Nacht!', a: 'aufklaerung', why: 'Empfindsame Ode: Mond als Freund, Freundschaftskult (Klopstock, „Die frühen Gräber“).' },
  { q: 'Selig, wer sich vor der Welt / Ohne Haß verschließt, / Einen Freund am Busen hält', a: 'klassik', why: 'Maßvoller Rückzug und Freundschaft als Ideal (Goethe, „An den Mond“, Fassung 1789) – Übergang zur Klassik.' }
];

window.VIDEOS = [
  { topic: 'vergleich', id: 'e49yRjOOS-U', title: 'Gedichtvergleich in drei Minuten' },
  { topic: 'vergleich', id: '6pE1Anzje1A', title: 'Deutsch – Einfach erklärt: Die Interpretation eines Gedichts – der Gedichtvergleich (Abitur)' },
  { topic: 'vergleich', id: 'ckts3jC0R_U', title: 'Gedichtvergleich im Abitur – So geht das (nicht!)' },
  { topic: 'aufklaerung', id: 'DMhQ7nrhj8o', title: 'Die Aufklärung to go (Die literarische Epoche in 6,5 Minuten)' },
  { topic: 'aufklaerung', id: '4OlmG5tPEJY', title: 'Die Aufklärung – Epochenüberblick und Analysehilfe' },
  { topic: 'sturm', id: 'BZPpVMx6OD4', title: 'Sturm und Drang | musstewissen Deutsch' },
  { topic: 'sturm', id: 'zqcpgKm-xRY', title: 'Sturm und Drang to go (Die literarische Epoche in 4,5 Minuten)' },
  { topic: 'sturm', id: 'GeJqr5my_Mw', title: 'Sturm und Drang – Epochenumbruch (Vergleich mit der Aufklärung)' },
  { topic: 'klassik', id: 'C_ESA8wIlO8', title: 'Die Weimarer Klassik to go (Die literarische Epoche in 6 Minuten)' },
  { topic: 'klassik', id: '2E27oJgTf80', title: 'Literaturepoche Weimarer Klassik – Vertreter, Themen, Motive' },
  { topic: 'romantik', id: 'JRFvJR8oQBk', title: 'Die Romantik | musstewissen Deutsch' },
  { topic: 'romantik', id: 'YL1rUCZ6ZqQ', title: 'Die Literatur der Romantik to go (Die literarische Epoche in 8 Minuten)' },
  { topic: 'metrum', id: '04qvuuwKmgU', title: 'So bestimmst du das Metrum im Gedicht | musstewissen Deutsch' },
  { topic: 'stilmittel', id: 'K5jzvz8TxWQ', title: 'Rhetorische Mittel erkennen | musstewissen Deutsch' },
  { topic: 'stilmittel', id: 'jJDmvLFqgIQ', title: 'Rhetorische Stilmittel: Die 17 wichtigsten Figuren einfach erklärt' },
  { topic: 'gedichte', poem: 'mondnacht', id: '3pnt0Ud0j0c', title: 'Eichendorff: „Mondnacht“. Zur Interpretation eines romantischen Gedichts' },
  { topic: 'gedichte', poem: 'mondnacht', id: 'tAoRYkkQIWk', title: '„Fallen“ vermeiden bei der Gedichtinterpretation (Eichendorffs „Mondnacht“)' },
  { topic: 'gedichte', poem: 'prometheus', id: 'bVqthiBaCAk', title: 'Selma erklärt: Goethe, „Prometheus“' },
  { topic: 'gedichte', poem: 'goettliche', id: 'TEa18Ea8DMg', title: 'Goethe, „Das Göttliche“ – wie der Mensch ein bisschen „übermenschlich“ wird' },
  { topic: 'gedichte', poem: 'andenmond', id: 'lT6CAZYvPjU', title: 'Selma erklärt: Goethe, „An den Mond“' },
  { topic: 'gedichte', poem: 'andenmond', id: 'BxJFelUdjMU', title: 'Gedicht und Epoche: Goethe, „An den Mond“ und Sturm und Drang' }
];

window.VIDEO_TOPICS = [
  ['vergleich', 'Gedichtvergleich schreiben', 'Gedichtvergleich Abitur'],
  ['aufklaerung', 'Aufklärung', 'Aufklärung Literaturepoche'],
  ['sturm', 'Sturm und Drang', 'Sturm und Drang Epoche'],
  ['klassik', 'Weimarer Klassik', 'Weimarer Klassik Epoche'],
  ['romantik', 'Romantik', 'Romantik Literaturepoche'],
  ['metrum', 'Metrum bestimmen', 'Metrum bestimmen Gedicht'],
  ['stilmittel', 'Stilmittel', 'rhetorische Stilmittel Gedichtanalyse'],
  ['gedichte', 'Einzelne Gedichte', 'Gedichtinterpretation Goethe Eichendorff']
];
