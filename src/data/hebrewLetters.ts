export interface HebrewLetter {
    letter: string;
    name: string;
    nameHebrew: string;
    transliteration: string;
    sound: string;
    soundEs: string; // Spanish pronunciation
    gematria: number;
    pictograph: string;
    pictographEs: string;
    audioUrl?: string;
}

export const HEBREW_LETTERS: Record<string, HebrewLetter> = {
    'א': { letter: 'א', name: 'Alef', nameHebrew: 'אָלֶף', transliteration: '', sound: 'Silent / glottal stop', soundEs: 'Silenciosa / parada glotal', gematria: 1, pictograph: 'Ox — strength, leader', pictographEs: 'Buey — fuerza, liderazgo' },
    'ב': { letter: 'ב', name: 'Bet', nameHebrew: 'בֵּית', transliteration: 'b/v', sound: 'b as in boy / v as in vine', soundEs: 'b como en barco / v como en vino', gematria: 2, pictograph: 'House — dwelling, family', pictographEs: 'Casa — hogar, familia' },
    'ג': { letter: 'ג', name: 'Gimel', nameHebrew: 'גִּימֶל', transliteration: 'g', sound: 'g as in go', soundEs: 'g como en gato', gematria: 3, pictograph: 'Camel — pride, lifting up', pictographEs: 'Camello — orgullo, elevación' },
    'ד': { letter: 'ד', name: 'Dalet', nameHebrew: 'דָּלֶת', transliteration: 'd', sound: 'd as in door', soundEs: 'd como en dato', gematria: 4, pictograph: 'Door — entry, pathway', pictographEs: 'Puerta — entrada, camino' },
    'ה': { letter: 'ה', name: 'He', nameHebrew: 'הֵא', transliteration: 'h', sound: 'h as in hat', soundEs: 'h aspirada como en inglés', gematria: 5, pictograph: 'Window — behold, reveal', pictographEs: 'Ventana — contemplar, revelar' },
    'ו': { letter: 'ו', name: 'Vav', nameHebrew: 'וָיו', transliteration: 'v/w', sound: 'v as in vine', soundEs: 'v como en vino', gematria: 6, pictograph: 'Hook/Nail — connect, secure', pictographEs: 'Gancho/Clavo — conectar, asegurar' },
    'ז': { letter: 'ז', name: 'Zayin', nameHebrew: 'זַיִן', transliteration: 'z', sound: 'z as in zoo', soundEs: 'z como en zona (sonido z inglés)', gematria: 7, pictograph: 'Weapon/Sword — cut, nourish', pictographEs: 'Arma/Espada — cortar, nutrir' },
    'ח': { letter: 'ח', name: 'Chet', nameHebrew: 'חֵית', transliteration: 'ch', sound: 'ch — guttural, like Bach', soundEs: 'j fuerte como en jamón (español), o jota gutural', gematria: 8, pictograph: 'Fence/Wall — protect, separate', pictographEs: 'Cerca/Muro — proteger, separar' },
    'ט': { letter: 'ט', name: 'Tet', nameHebrew: 'טֵית', transliteration: 't', sound: 't as in top', soundEs: 't como en taza', gematria: 9, pictograph: 'Basket/Snake — surround, contain', pictographEs: 'Cesta/Serpiente — rodear, contener' },
    'י': { letter: 'י', name: 'Yod', nameHebrew: 'יוֹד', transliteration: 'y', sound: 'y as in yes', soundEs: 'y como en yo', gematria: 10, pictograph: 'Hand/Arm — work, deed', pictographEs: 'Mano/Brazo — trabajo, obra' },
    'כ': { letter: 'כ', name: 'Kaf', nameHebrew: 'כַּף', transliteration: 'k/kh', sound: 'k as in king / kh guttural', soundEs: 'k como en kilo / j suave', gematria: 20, pictograph: 'Palm of hand — bend, allow', pictographEs: 'Palma de mano — doblar, permitir' },
    'ל': { letter: 'ל', name: 'Lamed', nameHebrew: 'לָמֶד', transliteration: 'l', sound: 'l as in love', soundEs: 'l como en luna', gematria: 30, pictograph: 'Staff/Shepherd — teach, authority', pictographEs: 'Cayado/Pastor — enseñar, autoridad' },
    'מ': { letter: 'מ', name: 'Mem', nameHebrew: 'מֵם', transliteration: 'm', sound: 'm as in mother', soundEs: 'm como en madre', gematria: 40, pictograph: 'Water — chaos, mighty', pictographEs: 'Agua — caos, poderoso' },
    'נ': { letter: 'נ', name: 'Nun', nameHebrew: 'נוּן', transliteration: 'n', sound: 'n as in now', soundEs: 'n como en noche', gematria: 50, pictograph: 'Fish/Seed — life, continue', pictographEs: 'Pez/Semilla — vida, continuar' },
    'ס': { letter: 'ס', name: 'Samech', nameHebrew: 'סָמֶך', transliteration: 's', sound: 's as in sun', soundEs: 's como en sol', gematria: 60, pictograph: 'Thorn/Prop — support, protect', pictographEs: 'Espina/Apoyo — sostener, proteger' },
    'ע': { letter: 'ע', name: 'Ayin', nameHebrew: 'עַיִן', transliteration: '', sound: 'Guttural — like a deep throat sound', soundEs: 'Gutural — sonido profundo de garganta', gematria: 70, pictograph: 'Eye — see, experience', pictographEs: 'Ojo — ver, experimentar' },
    'פ': { letter: 'פ', name: 'Pe', nameHebrew: 'פֵּא', transliteration: 'p/f', sound: 'p as in peace / f as in face', soundEs: 'p como en paz / f como en faro', gematria: 80, pictograph: 'Mouth — speak, word', pictographEs: 'Boca — hablar, palabra' },
    'צ': { letter: 'צ', name: 'Tzadi', nameHebrew: 'צָדִי', transliteration: 'tz', sound: 'tz as in pizza', soundEs: 'ts como en tsunami', gematria: 90, pictograph: 'Fish hook/Man — desire, righteous', pictographEs: 'Anzuelo/Hombre — deseo, justo' },
    'ק': { letter: 'ק', name: 'Qof', nameHebrew: 'קוֹף', transliteration: 'q/k', sound: 'k — from back of throat', soundEs: 'k gutural desde la garganta', gematria: 100, pictograph: 'Horizon/Sun — behind, last', pictographEs: 'Horizonte/Sol — detrás, último' },
    'ר': { letter: 'ר', name: 'Resh', nameHebrew: 'רֵישׁ', transliteration: 'r', sound: 'r — rolled slightly', soundEs: 'r suave como en pero', gematria: 200, pictograph: 'Head — first, top, beginning', pictographEs: 'Cabeza — primero, cima, comienzo' },
    'ש': { letter: 'ש', name: 'Shin', nameHebrew: 'שִׁין', transliteration: 'sh/s', sound: 'sh as in shore / s as in sun', soundEs: 'sh como en show / s como en sol', gematria: 300, pictograph: 'Teeth/Fire — consume, destroy, divine', pictographEs: 'Dientes/Fuego — consumir, destruir, divino' },
    'ת': { letter: 'ת', name: 'Tav', nameHebrew: 'תָּו', transliteration: 't/th', sound: 't as in top', soundEs: 't como en taza', gematria: 400, pictograph: 'Mark/Cross — sign, covenant', pictographEs: 'Marca/Cruz — señal, pacto' },
    // Final forms
    'ך': { letter: 'ך', name: 'Kaf Sofit', nameHebrew: 'כַּף סוֹפִית', transliteration: 'kh', sound: 'kh — guttural final form', soundEs: 'j gutural (forma final)', gematria: 500, pictograph: 'Palm — final form of Kaf', pictographEs: 'Palma — forma final de Kaf' },
    'ם': { letter: 'ם', name: 'Mem Sofit', nameHebrew: 'מֵם סוֹפִית', transliteration: 'm', sound: 'm — closed final form', soundEs: 'm cerrada (forma final)', gematria: 600, pictograph: 'Water — closed, complete', pictographEs: 'Agua — cerrada, completa' },
    'ן': { letter: 'ן', name: 'Nun Sofit', nameHebrew: 'נוּן סוֹפִית', transliteration: 'n', sound: 'n — extended final form', soundEs: 'n extendida (forma final)', gematria: 700, pictograph: 'Fish — extended life', pictographEs: 'Pez — vida extendida' },
    'ף': { letter: 'ף', name: 'Pe Sofit', nameHebrew: 'פֵּא סוֹפִית', transliteration: 'f', sound: 'f — extended final form', soundEs: 'f extendida (forma final)', gematria: 800, pictograph: 'Mouth — extended speech', pictographEs: 'Boca — habla extendida' },
    'ץ': { letter: 'ץ', name: 'Tzadi Sofit', nameHebrew: 'צָדִי סוֹפִית', transliteration: 'tz', sound: 'tz — extended final form', soundEs: 'ts extendida (forma final)', gematria: 900, pictograph: 'Fish hook — extended desire', pictographEs: 'Anzuelo — deseo extendido' },
};
