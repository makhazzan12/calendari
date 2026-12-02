// Dades centralitzades dels 24 dies.
// Per canviar una fotografia: substitueix /public/images/day-XX.jpg (mateix nom).
// Per canviar un poema: edita el text d'aquí sota (cada línia és un vers).
const p = (n) => `/images/day-${String(n).padStart(2, '0')}.jpg`

export const days = [
  { day: 1, photo: p(1), specialMessage: 'Comença el nostre desembre.',
    poem: `Comença desembre i et guardo un tresor:
vint-i-quatre portes, vint-i-quatre cops de cor.
Cada dia un record, un vers, una il·lusió,
i tots diuen el mateix: que t'estimo de debò.` },
  { day: 2, photo: p(2), specialMessage: 'Ets el meu far.',
    poem: `El teu somriure és un llum petit
que em dona escalfor sense fer cap crit;
i quan l'enceneixes, tot es torna bell,
perquè en els teus llavis hi viu un estel.` },
  { day: 3, photo: p(3), specialMessage: 'La teva abraçada és casa.',
    poem: `La teva abraçada és la pau que m'espera,
tan càlida i suau com una primavera;
i quan m'hi quedo, el món deixa de pesar,
perquè entre els teus braços només sé estimar.` },
  { day: 4, photo: p(4), specialMessage: 'Bon dia, amor.',
    poem: `Cada matí, un cafè i el teu bon dia
omplen la cuina de calma i alegria;
no cal res més per començar la jornada:
només tu, la teva veu i una mirada.` },
  { day: 5, photo: p(5), specialMessage: 'Perdre\'m, però amb tu.',
    poem: `Camino al teu costat sense saber on anem,
i m'agrada perdre'm si és amb tu que ens perdem;
perquè cap carrer, cap plaça, cap passeig
no és tan bonic com la mà que sempre veig.` },
  { day: 6, photo: p(6), specialMessage: 'Ets la meva pausa.',
    poem: `Quan el món va massa de pressa i em fa por,
penso en tu i m'aturo: hi ha calma al meu interior;
ets la pausa on respiro i on trobo el consol,
i no hi ha cap tempesta que em prengui el sol.` },
  { day: 7, photo: p(7), specialMessage: 'Les teves mans, el meu refugi.',
    poem: `Les teves mans em fan sentir que he arribat,
que el fred és només una història del passat;
i quan les agafo, el cor se'm queda quiet,
perquè dins d'elles hi guardo el meu secret.` },
  { day: 8, photo: p(8), specialMessage: 'La teva rialla, la meva cançó.',
    poem: `La teva rialla és la meva cançó preferida,
la que em repara el dia i m'omple de vida;
i si algun cop et falta un motiu per riure,
jo en trobaré mil, només per veure't viure.` },
  { day: 9, photo: p(9), specialMessage: 'Casa meva ets tu.',
    poem: `Casa meva no és un número ni un carrer,
és el lloc on tu ets, i m'hi sento sincer;
i m'hi quedaria tota la vida, sense fugir,
perquè com tu no hi ha cap lloc on viure, ni on dormir.` },
  { day: 10, photo: p(10), specialMessage: 'Els teus ulls ho diuen tot.',
    poem: `Quan em mires, no cal que diguis res:
els teus ulls ja m'ho diuen tot, i més;
i jo, que tinc mil paraules a la boca,
em quedo callat, i el meu cor et toca.` },
  { day: 11, photo: p(11), specialMessage: 'Neu només per nosaltres.',
    poem: `Si nevés per nosaltres, el món seria blanc,
i tu i jo, abrigats, caminant, flanc amb flanc;
i mentre els flocs cauen, lents, a poc a poc,
jo guardo el teu somriure com si fos foc.` },
  { day: 12, photo: p(12), specialMessage: 'Tinc un cel dins meu, i hi ets tu.',
    poem: `Si busques una estrella, no miris cap al cel:
mira'm als ulls, que et miren amb anhel;
que dins del meu cor hi ha un cel que no té fi,
i cada estel que hi brilla diu: ets aquí.` },
  { day: 13, photo: p(13), specialMessage: 'La nostra història sona bé.',
    poem: `Si la nostra història fos una melodia,
seria suau, i lenta, i plena d'alegria;
amb notes de rialles, de tendresa i de cant,
i una tornada eterna que et sigui sempre davant.` },
  { day: 14, photo: p(14), specialMessage: 'Tendresa, cada dia.',
    poem: `Hi ha una tendresa que només tu coneixes,
i m'ensenyes que l'amor és el que mereixes;
i jo, cada dia, amb el cor a la mà,
vull donar-te tot el que tinc, i demà.` },
  { day: 15, photo: p(15), specialMessage: 'T\'admiro.',
    poem: `T'admiro per la força que sempre has tingut,
per com poses el cor en tot el que has volgut;
i vull que recordis, si dubtes del teu valor,
que per mi tens la força més gran, i el més gran cor.` },
  { day: 16, photo: p(16), specialMessage: 'Gràcies per quedar-te.',
    poem: `Gràcies per cada dia, per cada gest, per cada pas,
per quedar-te a prop quan tot semblava un fracàs;
gràcies per cada abraçada, per cada «estic aquí»,
i per ser qui em fa créixer, i sentir, i somriure així.` },
  { day: 17, photo: p(17), specialMessage: 'Sempre torno a tu.',
    poem: `Si tu fossis la riba, jo seria la mar,
que sempre torna a tu, per estimar;
i encara que el vent em porti molt lluny,
amb tu al meu costat, és sempre juny.` },
  { day: 18, photo: p(18), specialMessage: 'Un petó, un miracle.',
    poem: `Un petó teu és un petit miracle,
que em salva el dia sense cap obstacle;
i cada vegada que arriba sense avisar,
sento que el món es posa a ballar.` },
  { day: 19, photo: p(19), specialMessage: 'Guardo cada instant.',
    poem: `Guardo cada record com un tresor petit:
el teu riure, la teva veu, aquell instant escrit;
i quan el temps passi i tot sembli llunyà,
aquests records seran el meu demà.` },
  { day: 20, photo: p(20), specialMessage: 'La meva sort ets tu.',
    poem: `Si em preguntessin quina és la meva sort,
diria que és tenir-te, i que ets el meu port;
i cada dia que passa, més n'estic segur:
que no hi ha cap altra felicitat, ni cap altre futur.` },
  { day: 21, photo: p(21), specialMessage: 'Una promesa de Nadal.',
    poem: `Et prometo cuidar-te quan el món sigui dur,
i ser sempre un refugi, un lloc segur;
et prometo la veritat, la paciència i el perdó,
i un amor que cada dia creix amb més il·lusió.` },
  { day: 22, photo: p(22), specialMessage: 'Imagino un futur petit i bonic.',
    poem: `Imagino la nostra casa i la llum del matí,
tu al meu costat, i jo pensant: «és així»;
un futur senzill, amb cafè i amb rialles,
i amb mil dies bonics, sense batalles.` },
  { day: 23, photo: p(23), specialMessage: 'Demà és Nadal, però avui ets tu.',
    poem: `Demà és el dia gran, però avui, vigília,
només vull dir-te que ets la meva família;
que entre llums i regals, i entre festes i estels,
ets tu el meu Nadal, i ets tu el meu cel.` },
  { day: 24, photo: p(24), specialMessage: 'Vint-i-quatre dies, i tots els que vindran.',
    poem: `Vint-i-quatre dies, i un sol sentiment:
que t'estimo avui, i demà, i eternament;
cada porta era un vers, i cada vers, un camí
que em portava als teus ulls, i em deixava aquí.

Aquests dies són només un petit mirall
de tot el que et guardo, de cada petit detall;
perquè un any, i deu, i cent, em semblarien un instant
si els visc amb tu al costat, tot caminant.

Que el Nadal et porti tot el que somies,
i a mi, la sort de ser-hi, de viure els teus dies;
que sigui l'any més bonic, i el que ve, i el següent,
i tots els que ens quedin, tan junts i tan contents.

Aquí tens el meu cor i la meva promesa:
ser el teu lloc segur, la teva calma, la teva sorpresa;
i que cada desembre torni, amb la seva llum,
i ens trobi, com avui, junts, i amb el mateix perfum.`,
    letter: [
      'Amor meu,',
      'Aquests vint-i-quatre dies han estat la meva manera de dir-te, a poc a poc, el que sento cada dia: que ets la persona més important de la meva vida. No et vaig voler regalar coses; et vaig voler regalar paraules, records i petits moments, perquè són el que de debò em fa feliç al teu costat.',
      'Gràcies per ser com ets: per la teva bondat, per la teva rialla, per la teva paciència i per fer que fins i tot els dies més normals se sentin especials. Amb tu he après que estimar no és perfecció, sinó quedar-se, cuidar-se i triar-se cada dia.',
      'Aquests vint-i-quatre dies només són una petita mostra de tots els que vull compartir amb tu. Vull veure com creixes, celebrar cada pas que facis, ser el teu lloc segur i construir, junts, un futur bonic i tranquil. No sé exactament com serà, però sé amb qui el vull viure.',
      'Feliç Nadal, preciosa. T\'estimo avui, demà i en tots els dies que vindran.',
      'El teu Mohito ❤️'
    ],
    finalMessage: 'Vint-i-quatre dies són només una petita representació de tots els dies que vull compartir amb tu.' }
]

export const heroPhrase =
  'Aquest desembre no vull regalar-te coses materials, vull regalar-te 24 petits records, paraules i moments que et recordin com n\'ets d\'especial per a mi.'
export const lockedMessage =
  'Encara hauràs d\'esperar una miqueta, amor meu. Les millors sorpreses arriben al seu moment.'
