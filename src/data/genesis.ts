export interface Verse {
    chapter: number;
    verse: number;
    hebrew: string;
    transliteration: string;
    english: string;
    spanish: string;
    words: Word[];
}

export interface Word {
    hebrew: string;
    transliteration: string;
    english: string;
    spanish: string;
    root: string;
    rootMeaning: string;
    rootMeaningEs: string;
    partOfSpeech: string;
    partOfSpeechEs: string;
    gematria: number;
}

export const GENESIS: Verse[] = [
    {
        chapter: 1, verse: 1,
        hebrew: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ',
        transliteration: 'Bereishit bara Elohim et hashamayim ve\'et ha\'aretz',
        english: 'In the beginning God created the heavens and the earth.',
        spanish: 'En el principio creó Dios los cielos y la tierra.',
        words: [
            { hebrew: 'בְּרֵאשִׁית', transliteration: 'Bereishit', english: 'In the beginning', spanish: 'En el principio', root: 'ראש', rootMeaning: 'head, beginning', rootMeaningEs: 'cabeza, principio', partOfSpeech: 'noun + preposition', partOfSpeechEs: 'sustantivo + preposición', gematria: 913 },
            { hebrew: 'בָּרָא', transliteration: 'bara', english: 'created', spanish: 'creó', root: 'ברא', rootMeaning: 'to create from nothing', rootMeaningEs: 'crear de la nada', partOfSpeech: 'verb', partOfSpeechEs: 'verbo', gematria: 203 },
            { hebrew: 'אֱלֹהִים', transliteration: 'Elohim', english: 'God', spanish: 'Dios', root: 'אלה', rootMeaning: 'power, deity', rootMeaningEs: 'poder, deidad', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 86 },
            { hebrew: 'אֵת', transliteration: 'et', english: '(direct object marker)', spanish: '(marcador de objeto directo)', root: 'את', rootMeaning: 'direct object marker — from Alef to Tav, all', rootMeaningEs: 'marcador de objeto directo — de Alef a Tav, todo', partOfSpeech: 'particle', partOfSpeechEs: 'partícula', gematria: 401 },
            { hebrew: 'הַשָּׁמַיִם', transliteration: 'hashamayim', english: 'the heavens', spanish: 'los cielos', root: 'שמי', rootMeaning: 'sky, heights', rootMeaningEs: 'cielo, alturas', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 395 },
            { hebrew: 'וְאֵת', transliteration: 've\'et', english: 'and', spanish: 'y', root: 'את', rootMeaning: 'and + direct object', rootMeaningEs: 'y + objeto directo', partOfSpeech: 'conjunction + particle', partOfSpeechEs: 'conjunción + partícula', gematria: 407 },
            { hebrew: 'הָאָרֶץ', transliteration: 'ha\'aretz', english: 'the earth', spanish: 'la tierra', root: 'ארץ', rootMeaning: 'earth, land', rootMeaningEs: 'tierra, suelo', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 296 },
        ]
    },
    {
        chapter: 1, verse: 2,
        hebrew: 'וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם',
        transliteration: 'Ve\'ha\'aretz hayetah tohu vavohu ve\'choshech al-penei tehom ve\'ruach Elohim merachefet al-penei hamayim',
        english: 'Now the earth was formless and empty, darkness was over the surface of the deep, and the Spirit of God was hovering over the waters.',
        spanish: 'Y la tierra estaba desordenada y vacía, y las tinieblas estaban sobre la faz del abismo, y el Espíritu de Dios se movía sobre la faz de las aguas.',
        words: [
            { hebrew: 'וְהָאָרֶץ', transliteration: 've\'ha\'aretz', english: 'and the earth', spanish: 'y la tierra', root: 'ארץ', rootMeaning: 'earth, land', rootMeaningEs: 'tierra, suelo', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 302 },
            { hebrew: 'הָיְתָה', transliteration: 'hayetah', english: 'was', spanish: 'estaba', root: 'היה', rootMeaning: 'to be, to exist, to become', rootMeaningEs: 'ser, existir, llegar a ser', partOfSpeech: 'verb', partOfSpeechEs: 'verbo', gematria: 420 },
            { hebrew: 'תֹהוּ', transliteration: 'tohu', english: 'formless/chaos', spanish: 'sin forma/caos', root: 'תהה', rootMeaning: 'emptiness, wasteland', rootMeaningEs: 'vacío, desolación', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 411 },
            { hebrew: 'וָבֹהוּ', transliteration: 'vavohu', english: 'and empty/void', spanish: 'y vacío', root: 'בהה', rootMeaning: 'void, emptiness', rootMeaningEs: 'vacío, nada', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 14 },
            { hebrew: 'וְחֹשֶׁךְ', transliteration: 've\'choshech', english: 'and darkness', spanish: 'y tinieblas', root: 'חשך', rootMeaning: 'darkness, to withhold', rootMeaningEs: 'oscuridad, retener', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 334 },
            { hebrew: 'עַל', transliteration: 'al', english: 'over/upon', spanish: 'sobre', root: 'על', rootMeaning: 'above, upon', rootMeaningEs: 'sobre, encima', partOfSpeech: 'preposition', partOfSpeechEs: 'preposición', gematria: 100 },
            { hebrew: 'פְּנֵי', transliteration: 'penei', english: 'the face/surface of', spanish: 'la faz de', root: 'פנה', rootMeaning: 'face, surface, to turn', rootMeaningEs: 'cara, superficie, girar', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 140 },
            { hebrew: 'תְהוֹם', transliteration: 'tehom', english: 'the deep', spanish: 'el abismo', root: 'תהם', rootMeaning: 'deep waters, abyss', rootMeaningEs: 'aguas profundas, abismo', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 451 },
            { hebrew: 'וְרוּחַ', transliteration: 've\'ruach', english: 'and the Spirit/wind/breath', spanish: 'y el Espíritu/viento', root: 'רוח', rootMeaning: 'spirit, wind, breath', rootMeaningEs: 'espíritu, viento, aliento', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 214 },
            { hebrew: 'אֱלֹהִים', transliteration: 'Elohim', english: 'God', spanish: 'Dios', root: 'אלה', rootMeaning: 'power, deity', rootMeaningEs: 'poder, deidad', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 86 },
            { hebrew: 'מְרַחֶפֶת', transliteration: 'merachefet', english: 'was hovering', spanish: 'se movía/aleteaba', root: 'רחף', rootMeaning: 'to hover, to flutter', rootMeaningEs: 'planear, aletear', partOfSpeech: 'verb', partOfSpeechEs: 'verbo', gematria: 728 },
            { hebrew: 'הַמָּיִם', transliteration: 'hamayim', english: 'the waters', spanish: 'las aguas', root: 'מים', rootMeaning: 'water', rootMeaningEs: 'agua', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 95 },
        ]
    },
    {
        chapter: 1, verse: 3,
        hebrew: 'וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי־אוֹר',
        transliteration: 'Vayomer Elohim yehi or vayehi-or',
        english: 'And God said, "Let there be light," and there was light.',
        spanish: 'Y dijo Dios: Sea la luz; y fue la luz.',
        words: [
            { hebrew: 'וַיֹּאמֶר', transliteration: 'vayomer', english: 'And said', spanish: 'Y dijo', root: 'אמר', rootMeaning: 'to say, to speak', rootMeaningEs: 'decir, hablar', partOfSpeech: 'verb', partOfSpeechEs: 'verbo', gematria: 257 },
            { hebrew: 'אֱלֹהִים', transliteration: 'Elohim', english: 'God', spanish: 'Dios', root: 'אלה', rootMeaning: 'power, deity', rootMeaningEs: 'poder, deidad', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 86 },
            { hebrew: 'יְהִי', transliteration: 'yehi', english: 'let there be', spanish: 'sea/haya', root: 'היה', rootMeaning: 'to be — jussive form', rootMeaningEs: 'ser — forma yusiva', partOfSpeech: 'verb', partOfSpeechEs: 'verbo', gematria: 25 },
            { hebrew: 'אוֹר', transliteration: 'or', english: 'light', spanish: 'luz', root: 'אור', rootMeaning: 'light, fire, shine', rootMeaningEs: 'luz, fuego, brillar', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 207 },
            { hebrew: 'וַיְהִי', transliteration: 'vayehi', english: 'and there was', spanish: 'y fue/hubo', root: 'היה', rootMeaning: 'to be, to become', rootMeaningEs: 'ser, llegar a ser', partOfSpeech: 'verb', partOfSpeechEs: 'verbo', gematria: 31 },
            { hebrew: 'אוֹר', transliteration: 'or', english: 'light', spanish: 'luz', root: 'אור', rootMeaning: 'light, fire, shine', rootMeaningEs: 'luz, fuego, brillar', partOfSpeech: 'noun', partOfSpeechEs: 'sustantivo', gematria: 207 },
        ]
    }
];
