/* Gedichte der Literatur um 1800 (gemeinfrei). Verse werden automatisch nummeriert:
   Leerzeilen trennen Strophen und zählen nicht als Vers. */
window.POEMS = [
  {
    id: 'epigramm',
    title: 'Die Sinngedichte an den Leser',
    author: 'Gotthold Ephraim Lessing',
    year: 'Mitte des 18. Jahrhunderts (aus Lessings „Sinngedichten“)',
    yearShort: '1753',
    epoch: 'aufklaerung',
    form: 'Epigramm (Sinngedicht): 4 Verse, Kreuzreim, vierhebiger Jambus, Pointe am Schluss',
    theme: 'Witzige Kritik an einem Literaturbetrieb, der Dichter lobt, aber nicht liest',
    motive: ['Kritik', 'Witz', 'Pointe', 'Literaturbetrieb', 'Vernunft'],
    text: `Wer wird nicht einen Klopstock loben?
Doch wird ihn jeder lesen? – Nein.
Wir wollen weniger erhoben
Und fleißiger gelesen sein.`,
    deutung: 'Das Epigramm baut eine Erwartung auf (V. 1: Klopstock wird von allen gelobt) und bricht sie mit einer knappen Gegenfrage und dem trockenen „Nein“. Die Pointe in V. 3 f. fordert mit der Antithese „erhoben“ – „gelesen“: Literatur soll nicht verehrt, sondern gelesen und verstanden werden. Typisch aufklärerisch: Kürze, Witz, Kritik und ein belehrender Kern.',
    stellen: [
      { v: [1, 2], d: 'Rhetorische Frage und Gegenfrage: Der Leser wird zum Mitdenken gezwungen; das isolierte „Nein“ ist die Wende.' },
      { v: [3, 4], d: 'Pointe mit Antithese „erhoben“/„gelesen“ und Komparativen: Nutzen statt Bewunderung.' }
    ]
  },
  {
    id: 'fruehengraeber',
    title: 'Die frühen Gräber',
    author: 'Friedrich Gottlieb Klopstock',
    year: '1764 entstanden',
    yearShort: '1764',
    epoch: 'aufklaerung',
    form: 'Ode, 3 Strophen à 4 Verse, reimlos, antikisierendes Odenmaß (Empfindsamkeit)',
    theme: 'Mondnacht als Anlass für zärtliche Erinnerung an früh verstorbene Freunde',
    motive: ['Mond', 'Nacht', 'Freundschaft', 'Tod', 'Erinnerung', 'Empfindsamkeit'],
    text: `Willkommen, o silberner Mond,
Schöner, stiller Gefährt der Nacht!
Du entfliehst? Eile nicht, bleib, Gedankenfreund!
Sehet, er bleibt, das Gewölk wallte nur hin.

Des Maies Erwachen ist nur
Schöner noch wie die Sommernacht,
Wenn ihm Tau, hell wie Licht, aus der Locke träuft,
Und zu dem Hügel herauf rötlich er kömmt.

Ihr Edleren, ach es bewächst
Eure Male schon ernstes Moos!
O wie war glücklich ich, als ich noch mit euch
Sahe sich röten den Tag, schimmern die Nacht.`,
    deutung: 'Der Mond wird als „Gedankenfreund“ begrüßt, die Sommernacht gepriesen. Strophe 3 wendet sich an die verstorbenen Freunde („Ihr Edleren“): Die schöne Natur ruft die Erinnerung an gemeinsames Glück und die Trauer über den Verlust wach. Typisch für die Empfindsamkeit, eine Strömung innerhalb der Aufklärung: Freundschaftskult, Gefühl, Tränen, Natur als Resonanzraum der Seele – ein Vorläufer von Goethes „An den Mond“.',
    stellen: [
      { v: [1, 3], d: 'Apostrophe und Personifikation: Der Mond wird zum Freund und Begleiter der Gedanken.' },
      { v: [9, 10], d: 'Wendung zu den toten Freunden; „ernstes Moos“ als Bild der vergehenden Zeit.' },
      { v: [11, 12], d: 'Ausruf und Erinnerung: Glück liegt in der Vergangenheit, in der Gemeinschaft der Freunde.' }
    ]
  },
  {
    id: 'abendlied',
    title: 'Abendlied',
    author: 'Matthias Claudius',
    year: '1779 veröffentlicht',
    yearShort: '1779',
    epoch: 'aufklaerung',
    form: '7 Strophen à 6 Verse, Schweifreim (aabccb), dreihebiger Jambus, 3. und 6. Vers länger; Volkslied- und Kirchenliedton',
    theme: 'Abendstimmung als Anlass für Demut, Gottvertrauen und Kritik am Hochmut der Vernunft',
    motive: ['Mond', 'Abend', 'Gott', 'Demut', 'Grenzen der Vernunft', 'Gemeinschaft'],
    text: `Der Mond ist aufgegangen,
Die goldnen Sternlein prangen
Am Himmel hell und klar;
Der Wald steht schwarz und schweiget,
Und aus den Wiesen steiget
Der weiße Nebel wunderbar.

Wie ist die Welt so stille,
Und in der Dämmrung Hülle
So traulich und so hold!
Als eine stille Kammer,
Wo ihr des Tages Jammer
Verschlafen und vergessen sollt.

Seht ihr den Mond dort stehen?
Er ist nur halb zu sehen,
Und ist doch rund und schön!
So sind wohl manche Sachen,
Die wir getrost belachen,
Weil unsre Augen sie nicht sehn.

Wir stolze Menschenkinder
Sind eitel arme Sünder
Und wissen gar nicht viel;
Wir spinnen Luftgespinste
Und suchen viele Künste
Und kommen weiter von dem Ziel.

Gott, laß uns dein Heil schauen,
Auf nichts Vergänglichs trauen,
Nicht Eitelkeit uns freun!
Laß uns einfältig werden
Und vor dir hier auf Erden
Wie Kinder fromm und fröhlich sein!

Wollst endlich sonder Grämen
Aus dieser Welt uns nehmen
Durch einen sanften Tod!
Und, wenn du uns genommen,
Laß uns in Himmel kommen,
Du unser Herr und unser Gott!

So legt euch denn, ihr Brüder,
In Gottes Namen nieder;
Kalt ist der Abendhauch.
Verschon uns, Gott, mit Strafen,
Und laß uns ruhig schlafen!
Und unsern kranken Nachbar auch!`,
    deutung: 'Strophe 1–2 zeigen eine friedliche Abendlandschaft. In Strophe 3 wird der halb sichtbare Mond zum Gleichnis: Vieles ist wirklich, auch wenn wir es nicht sehen. Strophe 4 kritisiert den Hochmut der Menschen, die sich auf ihr Wissen verlassen („Luftgespinste“). Es folgen Bitten an Gott und ein Gute-Nacht-Wunsch an die Gemeinschaft, der auch den „kranken Nachbar“ einschließt. Das Gedicht gehört in die Zeit der Aufklärung, zeigt aber deren Grenzen: Empfindsamkeit und Frömmigkeit statt reiner Vernunft.',
    stellen: [
      { v: [4, 6], d: 'Personifikation („schweiget“) und Farbkontraste: Natur in feierlicher Ruhe.' },
      { v: [13, 18], d: 'Der halbe Mond als Gleichnis: Erkenntnisgrenzen des Menschen – Kritik an einer Vernunft, die nur Sichtbares gelten lässt.' },
      { v: [19, 24], d: 'Selbstkritik im „wir“: Hochmut, Eitelkeit, „Luftgespinste“ der Gelehrsamkeit.' },
      { v: [37, 42], d: 'Gemeinschaft und Nächstenliebe: Der Schlussvers schließt den kranken Nachbarn ein – Humanität im Kleinen.' }
    ]
  },
  {
    id: 'andenmond',
    title: 'An den Mond',
    author: 'Johann Wolfgang Goethe',
    year: 'erste Fassung 1777/78, überarbeitete Fassung 1789',
    yearShort: '1789',
    epoch: 'klassik',
    form: '9 Strophen à 4 Verse, Kreuzreim, Trochäus abwechselnd vier- und dreihebig, durchgehend männliche Kadenz',
    theme: 'Die Natur (Mond und Fluss) als vertrauter Freund eines einsamen, enttäuschten Ich',
    motive: ['Mond', 'Fluss', 'Freundschaft', 'Einsamkeit', 'verlorene Liebe', 'Rückzug'],
    text: `Füllest wieder Busch und Tal
Still mit Nebelglanz,
Lösest endlich auch einmal
Meine Seele ganz;

Breitest über mein Gefild
Lindernd deinen Blick,
Wie des Freundes Auge mild
Über mein Geschick.

Jeden Nachklang fühlt mein Herz
Froh- und trüber Zeit,
Wandle zwischen Freud und Schmerz
In der Einsamkeit.

Fließe, fließe, lieber Fluß!
Nimmer werd ich froh;
So verrauschte Scherz und Kuß,
Und die Treue so.

Ich besaß es doch einmal,
Was so köstlich ist!
Daß man doch zu seiner Qual
Nimmer es vergißt!

Rausche, Fluß, das Tal entlang,
Ohne Rast und Ruh,
Rausche, flüstre meinem Sang
Melodien zu,

Wenn du in der Winternacht
Wütend überschwillst,
Oder um die Frühlingspracht
Junger Knospen quillst.

Selig, wer sich vor der Welt
Ohne Haß verschließt,
Einen Freund am Busen hält
Und mit dem genießt,

Was, von Menschen nicht gewußt
Oder nicht bedacht,
Durch das Labyrinth der Brust
Wandelt in der Nacht.`,
    deutung: 'Das Ich wendet sich an den Mond, dessen mildes Licht die Seele löst (Str. 1–2). Im Schutz der Nacht blickt es auf frohe und trübe Zeiten zurück und klagt über eine verlorene Liebe (Str. 3–5). Der Fluss wird zum Sinnbild der vergehenden Zeit und zugleich zum Begleiter des eigenen Gesangs (Str. 4, 6, 7). Am Ende preist das Ich, wer sich „ohne Haß“ von der Welt zurückzieht und mit einem Freund das teilt, was im „Labyrinth der Brust“ verborgen ist. Zwischen Sturm und Drang (Gefühl, Naturbeseelung) und Klassik (Maß, gleichmäßige Form, Freundschaft als Ideal).',
    stellen: [
      { v: [1, 4], d: 'Ellipse (fehlendes „du“) und Anrede: Der Mond wirkt still und lösend auf die Seele.' },
      { v: [7, 8], d: 'Vergleich: Der Mondblick ist wie das milde Auge eines Freundes – Natur als Vertraute.' },
      { v: [11, 11], d: 'Antithese „Freud und Schmerz“: Das Ich schwankt zwischen den Polen.' },
      { v: [13, 16], d: 'Geminatio „Fließe, fließe“: Der Fluss als Symbol der vergehenden Zeit und der verlorenen Liebe.' },
      { v: [33, 36], d: '„Labyrinth der Brust“: Metapher für verworrene, unausgesprochene Gefühle, die nur ein Freund versteht.' }
    ]
  },
  {
    id: 'prometheus',
    title: 'Prometheus',
    author: 'Johann Wolfgang Goethe',
    year: '1774 entstanden, 1785 erstmals gedruckt',
    yearShort: '1774',
    epoch: 'sturm',
    form: 'Hymne in freien Rhythmen, 7 Strophen unterschiedlicher Länge, reimlos',
    theme: 'Auflehnung des selbstbewussten Menschen gegen die Götter',
    motive: ['Rebellion', 'Genie', 'Schöpfertum', 'Gottesbild', 'Selbstbestimmung'],
    text: `Bedecke deinen Himmel, Zeus,
Mit Wolkendunst
Und übe, dem Knaben gleich,
Der Disteln köpft,
An Eichen dich und Bergeshöhn;
Mußt mir meine Erde
Doch lassen stehn
Und meine Hütte, die du nicht gebaut,
Und meinen Herd,
Um dessen Glut
Du mich beneidest.

Ich kenne nichts Ärmeres
Unter der Sonn als euch, Götter!
Ihr nähret kümmerlich
Von Opfersteuern
Und Gebetshauch
Eure Majestät
Und darbtet, wären
Nicht Kinder und Bettler
Hoffnungsvolle Toren.

Da ich ein Kind war,
Nicht wußte, wo aus noch ein,
Kehrt ich mein verirrtes Auge
Zur Sonne, als wenn drüber wär
Ein Ohr, zu hören meine Klage,
Ein Herz wie meins,
Sich des Bedrängten zu erbarmen.

Wer half mir
Wider der Titanen Übermut?
Wer rettete vom Tode mich,
Von Sklaverei?
Hast du nicht alles selbst vollendet,
Heilig glühend Herz?
Und glühtest jung und gut,
Betrogen, Rettungsdank
Dem Schlafenden da droben?

Ich dich ehren? Wofür?
Hast du die Schmerzen gelindert
Je des Beladenen?
Hast du die Tränen gestillet
Je des Geängsteten?
Hat nicht mich zum Manne geschmiedet
Die allmächtige Zeit
Und das ewige Schicksal,
Meine Herrn und deine?

Wähntest du etwa,
Ich sollte das Leben hassen,
In Wüsten fliehen,
Weil nicht alle
Blütenträume reiften?

Hier sitz ich, forme Menschen
Nach meinem Bilde,
Ein Geschlecht, das mir gleich sei,
Zu leiden, zu weinen,
Zu genießen und zu freuen sich,
Und dein nicht zu achten,
Wie ich!`,
    deutung: 'Der mythologische Titan Prometheus spricht Zeus direkt an und verweigert ihm jede Ehrfurcht. Er rechnet mit den Göttern ab (Str. 2–5), erinnert sich an seine kindliche Frömmigkeit, die enttäuscht wurde (Str. 3), und erklärt sich selbst zum Schöpfer (Str. 7). Das Gedicht wird als Ausdruck des Geniegedankens im Sturm und Drang gelesen: Der Mensch verdankt sich selbst, nicht Gott.',
    stellen: [
      { v: [1, 2], d: 'Imperativ und Apostrophe gleich zu Beginn: Der Sprecher befiehlt dem höchsten Gott. Die Machtverhältnisse werden umgekehrt.' },
      { v: [12, 13], d: 'Paradoxe Umwertung: Die Götter sind „Ärmeres“ als alles unter der Sonne.' },
      { v: [37, 37], d: 'Ellipse und rhetorische Fragen zeigen Empörung; Ehrfurcht wird verweigert.' },
      { v: [51, 57], d: 'Prometheus wird selbst Schöpfer („Nach meinem Bilde“ als Umkehrung der Genesis). Das Schluss-„Wie ich!“ steht betont allein.' }
    ]
  },
  {
    id: 'ganymed',
    title: 'Ganymed',
    author: 'Johann Wolfgang Goethe',
    year: '1774 entstanden, 1789 gedruckt',
    yearShort: '1774',
    epoch: 'sturm',
    form: 'Hymne in freien Rhythmen, reimlos, Strophen sehr unterschiedlicher Länge',
    theme: 'Liebende Vereinigung des Ich mit der göttlichen Natur',
    motive: ['Natur', 'Pantheismus', 'Liebe', 'Aufstieg', 'Entgrenzung'],
    text: `Wie im Morgenglanze
Du rings mich anglühst,
Frühling, Geliebter!
Mit tausendfacher Liebeswonne
Sich an mein Herz drängt
Deiner ewigen Wärme
Heilig Gefühl,
Unendliche Schöne!

Daß ich dich fassen möcht
In diesen Arm!

Ach, an deinem Busen
Lieg ich, schmachte,
Und deine Blumen, dein Gras
Drängen sich an mein Herz.
Du kühlst den brennenden
Durst meines Busens,
Lieblicher Morgenwind!
Ruft drein die Nachtigall
Liebend nach mir aus dem Nebeltal.

Ich komm, ich komme!
Wohin? Ach, wohin?

Hinauf! Hinauf strebt's.
Es schweben die Wolken
Abwärts, die Wolken
Neigen sich der sehnenden Liebe.
Mir! Mir!
In eurem Schoße
Aufwärts!
Umfangend umfangen!
Aufwärts an deinen Busen,
Alliebender Vater!`,
    deutung: 'Der mythische Jüngling Ganymed erlebt den Frühling als liebenden Gott und strebt ihm entgegen. Die Bewegung führt von der Erde („an deinem Busen / Lieg ich“) nach oben („Hinauf!“) bis zur Vereinigung mit dem „Alliebenden Vater“. Gott und Natur fallen zusammen (Pantheismus). Gegenstück zu „Prometheus“: Hingabe statt Auflehnung.',
    stellen: [
      { v: [1, 3], d: 'Die Natur („Frühling“) wird als „Geliebter“ angesprochen: Natur, Liebe und Göttliches verschmelzen.' },
      { v: [20, 21], d: 'Geminatio und Fragen: Sehnsucht ohne klares Ziel.' },
      { v: [29, 29], d: '„Umfangend umfangen!“ – Polyptoton/Paradox: Ich und Gott umarmen sich gegenseitig, die Grenze zwischen aktiv und passiv löst sich.' },
      { v: [30, 31], d: 'Ziel der Bewegung ist der „Alliebende Vater“ – ein liebender, nicht strafender Gott.' }
    ]
  },
  {
    id: 'willkommen',
    title: 'Willkommen und Abschied',
    author: 'Johann Wolfgang Goethe',
    year: '1771 entstanden (Sesenheimer Lieder), überarbeitet 1789',
    yearShort: '1771',
    epoch: 'sturm',
    form: '4 Strophen à 8 Verse, Kreuzreim, vierhebiger Jambus, abwechselnd weibliche und männliche Kadenz',
    theme: 'Nächtlicher Ritt zur Geliebten, Begegnung und Abschied am Morgen',
    motive: ['Liebe', 'Nacht', 'Natur', 'Abschied', 'Leidenschaft'],
    text: `Es schlug mein Herz, geschwind zu Pferde!
Es war getan fast eh gedacht.
Der Abend wiegte schon die Erde,
Und an den Bergen hing die Nacht;
Schon stand im Nebelkleid die Eiche,
Ein aufgetürmter Riese, da,
Wo Finsternis aus dem Gesträuche
Mit hundert schwarzen Augen sah.

Der Mond von einem Wolkenhügel
Sah kläglich aus dem Duft hervor,
Die Winde schwangen leise Flügel,
Umsausten schauerlich mein Ohr;
Die Nacht schuf tausend Ungeheuer,
Doch frisch und fröhlich war mein Mut:
In meinen Adern welches Feuer!
In meinem Herzen welche Glut!

Dich sah ich, und die milde Freude
Floß von dem süßen Blick auf mich;
Ganz war mein Herz an deiner Seite
Und jeder Atemzug für dich.
Ein rosenfarbnes Frühlingswetter
Umgab das liebliche Gesicht,
Und Zärtlichkeit für mich – ihr Götter!
Ich hofft es, ich verdient es nicht!

Doch ach, schon mit der Morgensonne
Verengt der Abschied mir das Herz:
In deinen Küssen welche Wonne!
In deinem Auge welcher Schmerz!
Ich ging, du standst und sahst zur Erden,
Und sahst mir nach mit nassem Blick:
Und doch, welch Glück, geliebt zu werden!
Und lieben, Götter, welch ein Glück!`,
    deutung: 'Das lyrische Ich reitet nachts zur Geliebten. Die bedrohlich personifizierte Natur (Str. 1–2) kann seine Leidenschaft nicht bremsen. Nach dem kurzen Glück der Begegnung (Str. 3) folgt der schmerzliche Abschied am Morgen (Str. 4), der aber in den Jubel über das Lieben und Geliebtwerden mündet. Typisch für den Sturm und Drang: Erlebnislyrik, Gefühlsintensität, beseelte Natur.',
    stellen: [
      { v: [1, 2], d: 'Spontaneität: Handeln geschieht „fast eh gedacht“ – Gefühl vor Verstand.' },
      { v: [7, 8], d: 'Personifikation und Hyperbel: Die Natur wird zur Bedrohung („hundert schwarzen Augen“).' },
      { v: [15, 16], d: 'Anapher, Parallelismus und Ausrufe zeigen die innere Glut, die stärker ist als die Nacht.' },
      { v: [31, 32], d: 'Chiasmus: „welch Glück, geliebt zu werden“ / „lieben, … welch ein Glück“ – Lieben ist wertvoller als Besitz.' }
    ]
  },
  {
    id: 'mailied',
    title: 'Mailied',
    author: 'Johann Wolfgang Goethe',
    year: '1771 entstanden (Sesenheimer Lieder)',
    yearShort: '1771',
    epoch: 'sturm',
    form: '9 Strophen à 4 Verse, zweihebiger Jambus, Reimschema xaxa (nur 2. und 4. Vers reimen)',
    theme: 'Jubelnde Einheit von Natur, Liebe und Ich im Frühling',
    motive: ['Natur', 'Liebe', 'Frühling', 'Freude', 'Einheit'],
    text: `Wie herrlich leuchtet
Mir die Natur!
Wie glänzt die Sonne!
Wie lacht die Flur!

Es dringen Blüten
Aus jedem Zweig
Und tausend Stimmen
Aus dem Gesträuch

Und Freud und Wonne
Aus jeder Brust.
O Erd, o Sonne!
O Glück, o Lust!

O Lieb, o Liebe!
So golden schön,
Wie Morgenwolken
Auf jenen Höhn!

Du segnest herrlich
Das frische Feld,
Im Blütendampfe
Die volle Welt.

O Mädchen, Mädchen,
Wie lieb ich dich!
Wie blickt dein Auge!
Wie liebst du mich!

So liebt die Lerche
Gesang und Luft,
Und Morgenblumen
Den Himmelsduft,

Wie ich dich liebe
Mit warmem Blut,
Die du mir Jugend
Und Freud und Mut

Zu neuen Liedern
Und Tänzen gibst.
Sei ewig glücklich,
Wie du mich liebst!`,
    deutung: 'Das Ich erlebt im Frühling eine überwältigende Einheit: Natur, Liebe und eigenes Gefühl steigern sich gegenseitig. Kurze Verse und viele Ausrufe erzeugen ein atemloses, jubelndes Tempo. Die Liebe wird zur Kraft, die die ganze Welt „segnet“. Typische Erlebnislyrik des Sturm und Drang.',
    stellen: [
      { v: [1, 4], d: 'Anapher „Wie“ und Ausrufe: Begeisterung, die sich kaum fassen lässt.' },
      { v: [11, 12], d: 'Apostrophen und Ellipsen: Sprache wird zum reinen Gefühlsausbruch.' },
      { v: [25, 28], d: 'Vergleich Lerche/Morgenblumen – das Lieben ist so natürlich wie Naturvorgänge.' }
    ]
  },
  {
    id: 'nachtlied1',
    title: 'Wandrers Nachtlied',
    author: 'Johann Wolfgang Goethe',
    year: '1776 entstanden',
    yearShort: '1776',
    epoch: 'sturm',
    form: '8 Verse, überwiegend Kreuzreim, vierhebiger Trochäus mit verkürzten Versen (V. 7)',
    theme: 'Bitte um inneren Frieden aus einem erschöpften, zerrissenen Leben',
    motive: ['Frieden', 'Müdigkeit', 'Gebet', 'Schmerz und Lust'],
    text: `Der du von dem Himmel bist,
Alles Leid und Schmerzen stillest,
Den, der doppelt elend ist,
Doppelt mit Erquickung füllest,
Ach, ich bin des Treibens müde!
Was soll all der Schmerz und Lust?
Süßer Friede,
Komm, ach komm in meine Brust!`,
    deutung: 'Das Gedicht ist wie ein Gebet gebaut: Anrufung einer himmlischen Macht (V. 1–4), Klage (V. 5–6), Bitte (V. 7–8). Das Ich ist des leidenschaftlichen „Treibens“ müde – eine Abkehr vom stürmischen Lebensgefühl. Der Wunsch nach Ruhe deutet bereits auf das Maß der Klassik.',
    stellen: [
      { v: [1, 4], d: 'Relativsatz-Anrufung wie in einem Gebet; der „Friede“ wird erst in V. 7 benannt.' },
      { v: [6, 6], d: 'Rhetorische Frage: Schmerz und Lust werden als gleich ermüdend erlebt.' },
      { v: [7, 8], d: 'Verkürzter Vers und Geminatio („Komm, ach komm“): drängende Bitte.' }
    ]
  },
  {
    id: 'nachtlied2',
    title: 'Ein Gleiches (Wandrers Nachtlied II)',
    author: 'Johann Wolfgang Goethe',
    year: '1780 entstanden (Kickelhahn bei Ilmenau)',
    yearShort: '1780',
    epoch: 'sturm',
    form: '8 kurze Verse, unregelmäßiges Metrum, Kreuzreim und umarmender Reim (ababcddc)',
    theme: 'Abendliche Ruhe in der Natur und Ausblick auf die eigene Ruhe (Tod)',
    motive: ['Ruhe', 'Abend', 'Natur', 'Tod', 'Stille'],
    text: `Über allen Gipfeln
Ist Ruh,
In allen Wipfeln
Spürest du
Kaum einen Hauch;
Die Vögelein schweigen im Walde.
Warte nur, balde
Ruhest du auch.`,
    deutung: 'Der Blick wandert von den Gipfeln über die Baumwipfel zu den Vögeln, also von der unbelebten zur belebten Natur – und schließlich zum Menschen. Die Stille der Natur wird zum Versprechen: Auch der Mensch wird Ruhe finden. „Ruhen“ lässt sich als Schlaf, inneren Frieden oder Tod deuten. Übergang vom Sturm und Drang zur Klassik: Einordnung des Menschen in die Natur.',
    stellen: [
      { v: [1, 5], d: 'Stufenweise Bewegung von oben nach unten; dunkle u-Laute (Ruh, du, Hauch) unterstreichen die Ruhe.' },
      { v: [6, 6], d: 'Längster Vers, Diminutiv „Vögelein“ – auch das Lebendige verstummt.' },
      { v: [7, 8], d: 'Selbstansprache („du“): Die Ruhe der Natur wird auf den Menschen übertragen; Doppeldeutigkeit Ruhe/Tod.' }
    ]
  },
  {
    id: 'goettliche',
    title: 'Das Göttliche',
    author: 'Johann Wolfgang Goethe',
    year: '1783 entstanden, 1785 gedruckt',
    yearShort: '1783',
    epoch: 'klassik',
    form: '10 Strophen mit meist 6 Versen, reimlos, kurze Verse, hymnischer Ton',
    theme: 'Humanitätsideal: Der Mensch soll durch edles Handeln den Göttern gleichen',
    motive: ['Humanität', 'Menschenbild', 'Sittlichkeit', 'Naturgesetz', 'Vorbild'],
    text: `Edel sei der Mensch,
Hilfreich und gut!
Denn das allein
Unterscheidet ihn
Von allen Wesen,
Die wir kennen.

Heil den unbekannten
Höhern Wesen,
Die wir ahnen!
Ihnen gleiche der Mensch!
Sein Beispiel lehr uns
Jene glauben.

Denn unfühlend
Ist die Natur:
Es leuchtet die Sonne
Über Bös und Gute,
Und dem Verbrecher
Glänzen wie dem Besten
Der Mond und die Sterne.

Wind und Ströme,
Donner und Hagel
Rauschen ihren Weg
Und ergreifen
Vorüber eilend
Einen um den andern.

Auch so das Glück
Tappt unter die Menge,
Faßt bald des Knaben
Lockige Unschuld,
Bald auch den kahlen
Schuldigen Scheitel.

Nach ewigen, ehrnen,
Großen Gesetzen
Müssen wir alle
Unseres Daseins
Kreise vollenden.

Nur allein der Mensch
Vermag das Unmögliche:
Er unterscheidet,
Wählet und richtet;
Er kann dem Augenblick
Dauer verleihen.

Er allein darf
Den Guten lohnen,
Den Bösen strafen,
Heilen und retten,
Alles Irrende, Schweifende
Nützlich verbinden.

Und wir verehren
Die Unsterblichen,
Als wären sie Menschen,
Täten im großen,
Was der Beste im kleinen
Tut oder möchte.

Der edle Mensch
Sei hilfreich und gut!
Unermüdet schaff er
Das Nützliche, Rechte,
Sei uns ein Vorbild
Jener geahneten Wesen!`,
    deutung: 'Das Gedicht formuliert das Humanitätsideal der Klassik. Die Natur ist „unfühlend“ und folgt blinden Gesetzen, das Glück trifft zufällig. Nur der Mensch kann moralisch unterscheiden, richten und helfen. Dadurch wird er zum Abbild der „geahneten“ Götter. Der Rahmen (Str. 1 und 10) wiederholt die Forderung „hilfreich und gut“ – der Ton ist belehrend und allgemeingültig („wir“), nicht persönlich.',
    stellen: [
      { v: [1, 2], d: 'Konjunktiv/Optativ „sei“: Forderung, Ideal statt Beschreibung. Ringkomposition mit der Schlussstrophe.' },
      { v: [13, 14], d: 'These: Die Natur ist moralisch gleichgültig – Gegensatz zum Sturm und Drang (beseelte Natur).' },
      { v: [37, 42], d: 'Aufzählung menschlicher Fähigkeiten: unterscheiden, wählen, richten, Dauer verleihen.' },
      { v: [55, 60], d: 'Rahmenschluss: Der Mensch als Vorbild für die geahnten Götter.' }
    ]
  },
  {
    id: 'naturkunst',
    title: 'Natur und Kunst',
    author: 'Johann Wolfgang Goethe',
    year: 'um 1800 entstanden, 1802 gedruckt',
    yearShort: '1800',
    epoch: 'klassik',
    form: 'Sonett (2 Quartette, 2 Terzette), fünfhebiger Jambus, Reimschema abba abba cde cde',
    theme: 'Versöhnung von Natur (Freiheit) und Kunst (Gesetz) durch Selbstbeschränkung',
    motive: ['Kunst', 'Natur', 'Freiheit', 'Gesetz', 'Bildung', 'Maß'],
    text: `Natur und Kunst, sie scheinen sich zu fliehen
Und haben sich, eh man es denkt, gefunden;
Der Widerwille ist auch mir verschwunden,
Und beide scheinen gleich mich anzuziehen.

Es gilt wohl nur ein redliches Bemühen!
Und wenn wir erst in abgemeßnen Stunden
Mit Geist und Fleiß uns an die Kunst gebunden,
Mag frei Natur im Herzen wieder glühen.

So ist's mit aller Bildung auch beschaffen:
Vergebens werden ungebundne Geister
Nach der Vollendung reiner Höhe streben.

Wer Großes will, muß sich zusammenraffen;
In der Beschränkung zeigt sich erst der Meister,
Und das Gesetz nur kann uns Freiheit geben.`,
    deutung: 'Das Sonett vertritt das Programm der Klassik: Natur (Spontaneität) und Kunst (Regel) sind kein Gegensatz, sondern verbinden sich durch „redliches Bemühen“. Die strenge Sonettform selbst bestätigt die These – Inhalt und Form fallen zusammen. Zugleich eine Absage an die „ungebundnen Geister“ des Sturm und Drang.',
    stellen: [
      { v: [1, 2], d: 'Scheinbarer Gegensatz wird sofort aufgehoben („eh man es denkt, gefunden“).' },
      { v: [10, 11], d: 'Kritik an den „ungebundnen Geistern“ – Abgrenzung vom Geniekult des Sturm und Drang.' },
      { v: [13, 14], d: 'Sentenzen und Paradox: Freiheit entsteht erst durch Gesetz.' }
    ]
  },
  {
    id: 'hoffnung',
    title: 'Hoffnung',
    author: 'Friedrich Schiller',
    year: '1797 entstanden',
    yearShort: '1797',
    epoch: 'klassik',
    form: '3 Strophen à 6 Verse, Kreuzreim + Paarreim (ababcc), vierhebig mit wechselnder Senkungsfüllung',
    theme: 'Hoffnung als lebenslange, in der Seele verankerte Wahrheit',
    motive: ['Hoffnung', 'Lebensalter', 'innere Stimme', 'Menschenbild'],
    text: `Es reden und träumen die Menschen viel
Von bessern künftigen Tagen,
Nach einem glücklichen goldenen Ziel
Sieht man sie rennen und jagen.
Die Welt wird alt und wird wieder jung,
Doch der Mensch hofft immer Verbesserung.

Die Hoffnung führt ihn ins Leben ein,
Sie umflattert den fröhlichen Knaben,
Den Jüngling locket ihr Zauberschein,
Sie wird mit dem Greis nicht begraben,
Denn beschließt er im Grabe den müden Lauf,
Noch am Grabe pflanzt er – die Hoffnung auf.

Es ist kein leerer schmeichelnder Wahn,
Erzeugt im Gehirne des Toren,
Im Herzen kündet es laut sich an:
Zu was Besserm sind wir geboren!
Und was die innere Stimme spricht,
Das täuscht die hoffende Seele nicht.`,
    deutung: 'Schiller beschreibt Hoffnung als anthropologische Grundkonstante: Sie begleitet den Menschen vom Knaben bis zum Greis und reicht über den Tod hinaus. Strophe 3 verteidigt sie gegen den Vorwurf des „Wahns“: Sie ist eine Stimme des Herzens. Typisch klassisch: allgemeingültige Aussagen über „den Menschen“, sentenzhafte Schlusspaare.',
    stellen: [
      { v: [5, 6], d: 'Antithese alt/jung und sentenzhaftes Reimpaar fassen die Strophe zusammen.' },
      { v: [8, 10], d: 'Lebensalter Knabe – Jüngling – Greis: Hoffnung als Konstante des ganzen Lebens.' },
      { v: [16, 16], d: 'Ausruf als Kernsatz: Zu was Besserm sind wir geboren – idealistisches Menschenbild.' }
    ]
  },
  {
    id: 'naenie',
    title: 'Nänie',
    author: 'Friedrich Schiller',
    year: '1799 entstanden, 1800 gedruckt',
    yearShort: '1799',
    epoch: 'klassik',
    form: '7 Distichen (Hexameter + Pentameter), reimlos, antike Form',
    theme: 'Klage um die Vergänglichkeit des Schönen und Trost durch die Kunst',
    motive: ['Vergänglichkeit', 'Schönheit', 'Antike', 'Tod', 'Kunst'],
    text: `Auch das Schöne muß sterben! Das Menschen und Götter bezwinget,
Nicht die eherne Brust rührt es des stygischen Zeus.
Einmal nur erweichte die Liebe den Schattenbeherrscher,
Und an der Schwelle noch, streng, rief er zurück sein Geschenk.
Nicht stillt Aphrodite dem schönen Knaben die Wunde,
Die in den zierlichen Leib grausam der Eber geritzt.
Nicht errettet den göttlichen Held die unsterbliche Mutter,
Wann er, am skäischen Tor fallend, sein Schicksal erfüllt.
Aber sie steigt aus dem Meer mit allen Töchtern des Nereus,
Und die Klage hebt an um den verherrlichten Sohn.
Siehe! Da weinen die Götter, es weinen die Göttinnen alle,
Daß das Schöne vergeht, daß das Vollkommene stirbt.
Auch ein Klaglied zu sein im Mund der Geliebten, ist herrlich,
Denn das Gemeine geht klanglos zum Orkus hinab.`,
    deutung: 'Eine „Nänie“ ist ein antikes Klagelied. Drei Mythen (Orpheus und Eurydike, Aphrodite und Adonis, Thetis und Achill) belegen: Auch das Schöne muss sterben, selbst Götter können es nicht retten. Die Wende kommt mit „Aber“ (V. 9): In der Klage wird das Schöne verewigt. Das Gedicht ist selbst dieses Klaglied – Kunst bewahrt, was vergeht. Typisch klassisch: antike Form, Mythologie, Allgemeingültigkeit.',
    stellen: [
      { v: [1, 1], d: 'These gleich zu Beginn, Ausruf: Vergänglichkeit betrifft auch das Schöne.' },
      { v: [9, 10], d: 'Wendepunkt „Aber“: Aus dem Tod entsteht die Klage, also Kunst.' },
      { v: [13, 14], d: 'Antithese herrlich/klanglos: Das Schöne lebt im Klaglied fort, das Gemeine nicht.' }
    ]
  },
  {
    id: 'haelfte',
    title: 'Hälfte des Lebens',
    author: 'Friedrich Hölderlin',
    year: '1803/04 entstanden, 1804 gedruckt',
    yearShort: '1804',
    epoch: 'zwischen',
    form: '2 Strophen à 7 Verse, reimlos, freie Rhythmen; streng antithetisch gebaut',
    theme: 'Gegensatz von erfülltem Sommer und leerem, kaltem Winter des Lebens',
    motive: ['Lebensmitte', 'Verlust', 'Natur', 'Sprachlosigkeit', 'Jahreszeiten'],
    text: `Mit gelben Birnen hänget
Und voll mit wilden Rosen
Das Land in den See,
Ihr holden Schwäne,
Und trunken von Küssen
Tunkt ihr das Haupt
Ins heilignüchterne Wasser.

Weh mir, wo nehm ich, wenn
Es Winter ist, die Blumen, und wo
Den Sonnenschein,
Und Schatten der Erde?
Die Mauern stehn
Sprachlos und kalt, im Winde
Klirren die Fahnen.`,
    deutung: 'Strophe 1 zeigt eine harmonische, fruchtbare Sommerlandschaft, Strophe 2 die angstvolle Vorstellung eines kalten, leeren Winters. Die beiden Hälften des Gedichts spiegeln die Hälften des Lebens. „Sprachlos“ lässt sich auch poetologisch lesen: Angst vor dem Verlust der dichterischen Sprache. Hölderlin steht zwischen Klassik (antike Formen, Ideal der Harmonie) und Romantik (Zerrissenheit).',
    stellen: [
      { v: [1, 3], d: 'Inversion und Fülle: Das Land „hänget“ in den See – Natur verschmilzt.' },
      { v: [7, 7], d: 'Oxymoron/Neologismus „heilignüchtern“: Rausch und Klarheit, Sinnlichkeit und Heiligkeit vereint.' },
      { v: [8, 11], d: 'Klage („Weh mir“) und Fragen: Umschlag in Verlust und Ratlosigkeit.' },
      { v: [12, 14], d: 'Unbelebte, kalte Bilder; Lautmalerei „Klirren“ statt harmonischem Klang.' }
    ]
  },
  {
    id: 'novalis',
    title: 'Wenn nicht mehr Zahlen und Figuren',
    author: 'Novalis (Friedrich von Hardenberg)',
    year: 'um 1800 entstanden, 1802 aus dem Nachlass gedruckt',
    yearShort: '1800',
    epoch: 'romantik',
    form: '12 Verse in einer Strophe, Paarreim, vierhebiger Jambus; ein einziger Satz (Wenn … dann)',
    theme: 'Programm der Frühromantik: Poesie statt Rationalismus als Weg zur Wahrheit',
    motive: ['Poesie', 'Rationalismuskritik', 'Märchen', 'Erlösung', 'Geheimnis'],
    text: `Wenn nicht mehr Zahlen und Figuren
Sind Schlüssel aller Kreaturen,
Wenn die, so singen oder küssen,
Mehr als die Tiefgelehrten wissen,
Wenn sich die Welt ins freie Leben
Und in die Welt wird zurückbegeben,
Wenn dann sich wieder Licht und Schatten
Zu echter Klarheit werden gatten,
Und man in Märchen und Gedichten
Erkennt die wahren Weltgeschichten,
Dann fliegt vor Einem geheimen Wort
Das ganze verkehrte Wesen fort.`,
    deutung: 'Das Gedicht ist ein einziger Bedingungssatz: Erst wenn Mathematik und Wissenschaft (Aufklärung) nicht mehr als einziger Schlüssel zur Welt gelten, wenn Liebende und Dichter mehr wissen als Gelehrte und Märchen als wahre Geschichte gelten, verschwindet das „verkehrte Wesen“. Programmatisch für die Frühromantik: „Die Welt muss romantisiert werden.“',
    stellen: [
      { v: [1, 2], d: 'Kritik an Rationalismus: „Zahlen und Figuren“ als einseitiger Erkenntnisweg.' },
      { v: [3, 4], d: 'Antithese Singende/Küssende vs. „Tiefgelehrte“: Gefühl und Kunst als Erkenntnis.' },
      { v: [11, 12], d: 'Erlösung durch ein „geheimes Wort“ – Poesie als magische Kraft.' }
    ]
  },
  {
    id: 'spinnerin',
    title: 'Der Spinnerin Nachtlied',
    author: 'Clemens Brentano',
    year: '1802 entstanden, 1818 gedruckt',
    yearShort: '1802',
    epoch: 'romantik',
    form: '6 Strophen à 4 Verse, umarmender Reim, dreihebiger Jambus; nur zwei Reimklänge (-aren/-einen und -all/-ein) wechseln',
    theme: 'Einsame Sehnsucht einer Verlassenen nach dem fernen Geliebten',
    motive: ['Verlust', 'Erinnerung', 'Nacht', 'Mond', 'Nachtigall', 'Einsamkeit'],
    text: `Es sang vor langen Jahren
Wohl auch die Nachtigall,
Das war wohl süßer Schall,
Da wir zusammen waren.

Ich sing und kann nicht weinen
Und spinne so allein
Den Faden klar und rein,
So lang der Mond wird scheinen.

Als wir zusammen waren,
Da sang die Nachtigall,
Nun mahnet mich ihr Schall,
Daß du von mir gefahren.

So oft der Mond mag scheinen,
Denk ich wohl dein allein,
Mein Herz ist klar und rein,
Gott wolle uns vereinen.

Seit du von mir gefahren,
Singt stets die Nachtigall,
Ich denk bei ihrem Schall,
Wie wir zusammen waren.

Gott wolle uns vereinen,
Hier spinn ich so allein,
Der Mond scheint klar und rein,
Ich sing und möchte weinen.`,
    deutung: 'Eine Spinnerin denkt nachts an den Geliebten, der sie verlassen hat. Die immer gleichen Reimklänge und Wörter (Nachtigall, Mond, allein, klar und rein) kreisen wie das Spinnrad – Klang und Form bilden die endlose, monotone Sehnsucht ab. Die Musikalität und die Volksliedschlichtheit sind typisch für die Romantik.',
    stellen: [
      { v: [1, 4], d: 'Erinnerung an das gemeinsame Glück; die Nachtigall verbindet Vergangenheit und Gegenwart.' },
      { v: [5, 5], d: '„Ich sing und kann nicht weinen“ – Paradox: Trauer ist so tief, dass sie keinen Ausdruck findet.' },
      { v: [24, 24], d: 'Variation des 5. Verses: „möchte weinen“ – leichte Veränderung im Kreislauf.' }
    ]
  },
  {
    id: 'abendstaendchen',
    title: 'Abendständchen',
    author: 'Clemens Brentano',
    year: '1802 entstanden',
    yearShort: '1802',
    epoch: 'romantik',
    form: '2 Strophen à 4 Verse, Kreuzreim, vierhebiger Trochäus',
    theme: 'Musik in der Nacht als sinnlich-übersinnliche Erfahrung',
    motive: ['Musik', 'Nacht', 'Synästhesie', 'Sehnsucht'],
    text: `Hör, es klagt die Flöte wieder,
Und die kühlen Brunnen rauschen.
Golden wehn die Töne nieder,
Stille, stille, laß uns lauschen!

Holdes Bitten, mild Verlangen,
Wie es süß zum Herzen spricht!
Durch die Nacht, die mich umfangen,
Blickt zu mir der Töne Licht.`,
    deutung: 'Zwei Stimmen lauschen nachts der Musik. Töne werden „golden“ und zu „Licht“ – Synästhesien lassen die Sinne verschmelzen. Musik gilt in der Romantik als höchste Kunst, weil sie das Unsagbare ausdrückt. Klang (Alliteration, Assonanz) wird selbst zur Bedeutung.',
    stellen: [
      { v: [3, 3], d: 'Synästhesie: Töne (Hören) sind „golden“ (Sehen) und „wehen“ (Fühlen).' },
      { v: [4, 4], d: 'Geminatio „Stille, stille“: Aufforderung zur Andacht.' },
      { v: [8, 8], d: '„der Töne Licht“: Musik durchdringt die Dunkelheit – Synästhesie als Schlusspointe.' }
    ]
  },
  {
    id: 'mondnacht',
    title: 'Mondnacht',
    author: 'Joseph von Eichendorff',
    year: '1835 entstanden, 1837 gedruckt',
    yearShort: '1837',
    epoch: 'romantik',
    form: '3 Strophen à 4 Verse, Kreuzreim, dreihebiger Jambus, abwechselnd weibliche und männliche Kadenz',
    theme: 'Mondnacht als Moment der Vereinigung von Himmel und Erde und der Heimkehr der Seele',
    motive: ['Nacht', 'Mond', 'Himmel und Erde', 'Seele', 'Heimat', 'Transzendenz'],
    text: `Es war, als hätt der Himmel
Die Erde still geküßt,
Daß sie im Blütenschimmer
Von ihm nun träumen müßt.

Die Luft ging durch die Felder,
Die Ähren wogten sacht,
Es rauschten leis die Wälder,
So sternklar war die Nacht.

Und meine Seele spannte
Weit ihre Flügel aus,
Flog durch die stillen Lande,
Als flöge sie nach Haus.`,
    deutung: 'Strophe 1 zeigt in einem Bild der Liebe (Kuss) die Vereinigung von Himmel und Erde, Strophe 2 die stille, bewegte Natur, Strophe 3 die Reaktion der Seele, die sich aufschwingt „als flöge sie nach Haus“. Die Heimat liegt im Jenseits. Durch den Konjunktiv („als hätt“, „als flöge“) bleibt alles Möglichkeit und Ahnung – typisch für die Romantik.',
    stellen: [
      { v: [1, 2], d: 'Konjunktiv II und Personifikation: Der Kuss von Himmel und Erde ist nur ein „Als ob“.' },
      { v: [5, 8], d: 'Leise, sanfte Bewegung; Klang (r-, l-, s-Laute) erzeugt Ruhe.' },
      { v: [9, 12], d: 'Die Seele wird zum Vogel; „nach Haus“ meint die himmlische Heimat. Konjunktiv hält die Erfahrung in der Schwebe.' }
    ]
  },
  {
    id: 'sehnsucht',
    title: 'Sehnsucht',
    author: 'Joseph von Eichendorff',
    year: '1834 entstanden',
    yearShort: '1834',
    epoch: 'romantik',
    form: '3 Strophen à 8 Verse, Kreuzreim, dreihebig mit wechselnder Senkungsfüllung (daktylischer Schwung)',
    theme: 'Fernweh eines einsamen Ich, ausgelöst durch Posthorn und Gesang der Wanderer',
    motive: ['Sehnsucht', 'Fernweh', 'Wandern', 'Nacht', 'Fenster', 'Posthorn', 'Italien'],
    text: `Es schienen so golden die Sterne,
Am Fenster ich einsam stand
Und hörte aus weiter Ferne
Ein Posthorn im stillen Land.
Das Herz mir im Leib entbrennte,
Da hab ich mir heimlich gedacht:
Ach, wer da mitreisen könnte
In der prächtigen Sommernacht!

Zwei junge Gesellen gingen
Vorüber am Bergeshang,
Ich hörte im Wandern sie singen
Die stille Gegend entlang:
Von schwindelnden Felsenschlüften,
Wo die Wälder rauschen so sacht,
Von Quellen, die von den Klüften
Sich stürzen in die Waldesnacht.

Sie sangen von Marmorbildern,
Von Gärten, die überm Gestein
In dämmernden Lauben verwildern,
Palästen im Mondenschein,
Wo die Mädchen am Fenster lauschen,
Wann der Lauten Klang erwacht
Und die Brunnen verschlafen rauschen
In der prächtigen Sommernacht.`,
    deutung: 'Das Ich steht einsam am Fenster – zwischen Enge und Weite. Klänge aus der Ferne (Posthorn, Gesang) wecken Fernweh. Die Lieder der Wanderer entwerfen zwei Sehnsuchtsräume: wilde Natur (Str. 2) und eine verwildernde südliche Kulturlandschaft (Str. 3, Italien). Das Ich bleibt zurück; die Sehnsucht wird nicht erfüllt – typisch romantisch.',
    stellen: [
      { v: [2, 2], d: 'Fenster als Schwellenmotiv: Das Ich steht zwischen Innen und Außen, Enge und Ferne.' },
      { v: [7, 8], d: 'Konjunktiv „könnte“: Der Wunsch bleibt unerfüllt.' },
      { v: [21, 21], d: 'Spiegelung: Die Mädchen am Fenster wiederholen die Situation des Ich – die Sehnsucht ist überall.' }
    ]
  },
  {
    id: 'zwielicht',
    title: 'Zwielicht',
    author: 'Joseph von Eichendorff',
    year: '1815 gedruckt (im Roman „Ahnung und Gegenwart“)',
    yearShort: '1815',
    epoch: 'romantik',
    form: '4 Strophen à 4 Verse, umarmender Reim (abba), vierhebiger Trochäus',
    theme: 'Unheimliche Dämmerung als Zeit der Gefahr und des Verrats',
    motive: ['Dämmerung', 'Angst', 'Verrat', 'Wald', 'Jagd', 'Wachsamkeit'],
    text: `Dämmrung will die Flügel spreiten,
Schaurig rühren sich die Bäume,
Wolken ziehn wie schwere Träume –
Was will dieses Graun bedeuten?

Hast ein Reh du lieb vor andern,
Laß es nicht alleine grasen,
Jäger ziehn im Wald und blasen,
Stimmen hin und wieder wandern.

Hast du einen Freund hienieden,
Trau ihm nicht zu dieser Stunde,
Freundlich wohl mit Aug und Munde,
Sinnt er Krieg im tückschen Frieden.

Was heut gehet müde unter,
Hebt sich morgen neugeboren.
Manches geht in Nacht verloren –
Hüte dich, sei wach und munter!`,
    deutung: 'Die Dämmerung macht die Welt unsicher: Die Natur wirkt bedrohlich, Geliebtes ist gefährdet, selbst Freunden ist nicht zu trauen. Die Schlussstrophe verbindet Hoffnung (Wiedergeburt am Morgen) mit Warnung. Zeigt die dunkle, unheimliche Seite der Romantik.',
    stellen: [
      { v: [1, 4], d: 'Personifikation und Vergleich; die Frage zeigt Orientierungslosigkeit.' },
      { v: [11, 12], d: 'Antithese Freundlichkeit/Krieg, Oxymoron „tückschen Frieden“: Schein und Sein fallen auseinander.' },
      { v: [16, 16], d: 'Imperative: Appell zur Wachsamkeit.' }
    ]
  },
  {
    id: 'wuenschelrute',
    title: 'Wünschelrute',
    author: 'Joseph von Eichendorff',
    year: '1835 entstanden, 1838 gedruckt',
    yearShort: '1835',
    epoch: 'romantik',
    form: '4 Verse, Kreuzreim, vierhebiger Trochäus',
    theme: 'Poesie als Zauberwort, das die verborgene Musik der Welt weckt',
    motive: ['Poesie', 'Zauberwort', 'Traum', 'beseelte Welt'],
    text: `Schläft ein Lied in allen Dingen,
Die da träumen fort und fort,
Und die Welt hebt an zu singen,
Triffst du nur das Zauberwort.`,
    deutung: 'In nur vier Versen formuliert Eichendorff ein romantisches Programm: Die Welt ist beseelt und voller verborgener Poesie, der Dichter muss nur das „Zauberwort“ finden. Vergleichbar mit Novalis’ „geheimem Wort“.',
    stellen: [
      { v: [1, 2], d: 'Personifikation: Dinge schlafen und träumen – die Welt ist belebt.' },
      { v: [4, 4], d: 'Bedingung: Der Dichter als Magier, der das „Zauberwort“ trifft.' }
    ]
  }
];

window.EPOCH_LABEL = {
  aufklaerung: 'Aufklärung / Empfindsamkeit',
  sturm: 'Sturm und Drang',
  klassik: 'Weimarer Klassik',
  zwischen: 'Zwischen Klassik und Romantik',
  romantik: 'Romantik'
};

/* Verse eines Gedichts in Strophen gliedern und durchnummerieren. */
window.parsePoem = function (text) {
  const strophes = [];
  let n = 0;
  text.replace(/\r/g, '').trim().split(/\n\s*\n/).forEach(block => {
    const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) return;
    strophes.push(lines.map(l => ({ n: ++n, text: l })));
  });
  return { strophes, lines: strophes.flat(), count: n };
};
