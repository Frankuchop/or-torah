export interface HebrewLetter {
  name: string;
  transliteration: string;
  sound: string;
  gematria: number;
  pictograph: string;
  isFinal?: boolean;
}

export interface WordData {
  hebrew: string;
  transliteration: string;
  translation: string;
  root: string;
  rootMeaning: string;
  partOfSpeech: string;
  gematria: number;
  letters: string[];
}

export interface VerseData {
  reference: string;
  referenceHebrew: string;
  book: string;
  chapter: number;
  verse: number;
  hebrew: string;
  english: string;
  words: WordData[];
}

export const HEBREW_LETTERS: Record<string, HebrewLetter> = {
  'א': { name: 'Alef', transliteration: '–', sound: 'Silent / glottal stop', gematria: 1, pictograph: 'Ox — strength, leader, first' },
  'ב': { name: 'Bet', transliteration: 'b / v', sound: 'B as in boy, or V as in vine', gematria: 2, pictograph: 'House — dwelling, family, inside' },
  'ג': { name: 'Gimel', transliteration: 'g', sound: 'G as in girl', gematria: 3, pictograph: 'Camel — journey, reward, lifting up' },
  'ד': { name: 'Dalet', transliteration: 'd', sound: 'D as in door', gematria: 4, pictograph: 'Door — pathway, entry, lowliness' },
  'ה': { name: 'He', transliteration: 'h', sound: 'H as in hello', gematria: 5, pictograph: 'Window — behold, revelation, breath' },
  'ו': { name: 'Vav', transliteration: 'v / w', sound: 'V as in vine, or W as in water', gematria: 6, pictograph: 'Hook / Nail — connection, and, securing' },
  'ז': { name: 'Zayin', transliteration: 'z', sound: 'Z as in zero', gematria: 7, pictograph: 'Weapon — sustenance, cut, nourishment' },
  'ח': { name: 'Chet', transliteration: 'ch', sound: 'Ch as in Bach (guttural)', gematria: 8, pictograph: 'Fence — enclosure, private, life' },
  'ט': { name: 'Tet', transliteration: 't', sound: 'T as in time', gematria: 9, pictograph: 'Snake / Basket — surround, contain, goodness' },
  'י': { name: 'Yod', transliteration: 'y', sound: 'Y as in yes', gematria: 10, pictograph: 'Hand — work, deed, making' },
  'כ': { name: 'Kaf', transliteration: 'k / kh', sound: 'K as in king, or Kh as in Bach', gematria: 20, pictograph: 'Palm — open hand, bend, cover' },
  'ל': { name: 'Lamed', transliteration: 'l', sound: 'L as in learn', gematria: 30, pictograph: 'Staff / Goad — teach, learn, toward' },
  'מ': { name: 'Mem', transliteration: 'm', sound: 'M as in mother', gematria: 40, pictograph: 'Water — flow, chaos, massive' },
  'נ': { name: 'Nun', transliteration: 'n', sound: 'N as in now', gematria: 50, pictograph: 'Fish / Seed — life, activity, offspring' },
  'ס': { name: 'Samekh', transliteration: 's', sound: 'S as in sun', gematria: 60, pictograph: 'Support — prop, circle, protect' },
  'ע': { name: 'Ayin', transliteration: '–', sound: 'Silent (deep guttural)', gematria: 70, pictograph: 'Eye — see, know, experience' },
  'פ': { name: 'Pe', transliteration: 'p / f', sound: 'P as in peace, or F as in father', gematria: 80, pictograph: 'Mouth — speak, word, edge' },
  'צ': { name: 'Tsade', transliteration: 'ts', sound: 'Ts as in cats', gematria: 90, pictograph: 'Fishhook — righteous, catch, desire' },
  'ק': { name: 'Qof', transliteration: 'q', sound: 'Q / K as in queen (back of throat)', gematria: 100, pictograph: 'Back of head — holy, cycle, horizon' },
  'ר': { name: 'Resh', transliteration: 'r', sound: 'R as in run (slightly rolled)', gematria: 200, pictograph: 'Head — beginning, highest, person' },
  'ש': { name: 'Shin', transliteration: 'sh / s', sound: 'Sh as in shalom, or S as in sin', gematria: 300, pictograph: 'Teeth — consume, destroy, divine fire' },
  'ת': { name: 'Tav', transliteration: 't', sound: 'T as in Torah', gematria: 400, pictograph: 'Cross / Mark — sign, covenant, truth' },
  // Final forms
  'ך': { name: 'Kaf Sofit', transliteration: 'kh', sound: 'Kh as in Bach (final)', gematria: 20, pictograph: 'Open palm — final, completion', isFinal: true },
  'ם': { name: 'Mem Sofit', transliteration: 'm', sound: 'M as in mother (final)', gematria: 40, pictograph: 'Closed water — sealed, completion', isFinal: true },
  'ן': { name: 'Nun Sofit', transliteration: 'n', sound: 'N as in now (final)', gematria: 50, pictograph: 'Extended seed — faithfulness, heir', isFinal: true },
  'ף': { name: 'Pe Sofit', transliteration: 'f', sound: 'F as in father (final)', gematria: 80, pictograph: 'Closed mouth — final word', isFinal: true },
  'ץ': { name: 'Tsade Sofit', transliteration: 'ts', sound: 'Ts as in cats (final)', gematria: 90, pictograph: 'Righteous one — final justice', isFinal: true },
};

export const BOOKS = [
  { name: 'Bereishit', hebrew: 'בְּרֵאשִׁית', english: 'Genesis', spanish: 'Génesis' },
  { name: 'Shemot', hebrew: 'שְׁמוֹת', english: 'Exodus', spanish: 'Éxodo' },
  { name: 'Vayikra', hebrew: 'וַיִּקְרָא', english: 'Leviticus', spanish: 'Levítico' },
  { name: 'Bamidbar', hebrew: 'בְּמִדְבַּר', english: 'Numbers', spanish: 'Números' },
  { name: 'Devarim', hebrew: 'דְּבָרִים', english: 'Deuteronomy', spanish: 'Deuteronomio' },
];

export const VERSES: VerseData[] = [
  {
    reference: 'Bereishit 1:1',
    referenceHebrew: 'בראשית א:א',
    book: 'Bereishit',
    chapter: 1,
    verse: 1,
    hebrew: 'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ',
    english: 'In the beginning God created the heavens and the earth.',
    words: [
      {
        hebrew: 'בְּרֵאשִׁית',
        transliteration: 'Bereishit',
        translation: 'In the beginning',
        root: 'ראש',
        rootMeaning: 'head, beginning, first',
        partOfSpeech: 'Noun (prepositional)',
        gematria: 913,
        letters: ['ב', 'ר', 'א', 'ש', 'י', 'ת'],
      },
      {
        hebrew: 'בָּרָא',
        transliteration: 'Bara',
        translation: 'created',
        root: 'ברא',
        rootMeaning: 'to create (ex nihilo)',
        partOfSpeech: 'Verb (Qal perfect)',
        gematria: 203,
        letters: ['ב', 'ר', 'א'],
      },
      {
        hebrew: 'אֱלֹהִים',
        transliteration: 'Elohim',
        translation: 'God',
        root: 'אלה',
        rootMeaning: 'god, mighty one, power',
        partOfSpeech: 'Noun (plural majestic)',
        gematria: 86,
        letters: ['א', 'ל', 'ה', 'י', 'ם'],
      },
      {
        hebrew: 'אֵת',
        transliteration: 'Et',
        translation: '(direct object marker)',
        root: '—',
        rootMeaning: 'untranslatable particle',
        partOfSpeech: 'Particle',
        gematria: 401,
        letters: ['א', 'ת'],
      },
      {
        hebrew: 'הַשָּׁמַיִם',
        transliteration: 'HaShamayim',
        translation: 'the heavens',
        root: 'שמם',
        rootMeaning: 'sky, heaven, heights',
        partOfSpeech: 'Noun (definite, plural)',
        gematria: 395,
        letters: ['ה', 'ש', 'מ', 'י', 'ם'],
      },
      {
        hebrew: 'וְאֵת',
        transliteration: "Ve'et",
        translation: 'and (marker)',
        root: '—',
        rootMeaning: 'conjunction + particle',
        partOfSpeech: 'Conjunction + Particle',
        gematria: 407,
        letters: ['ו', 'א', 'ת'],
      },
      {
        hebrew: 'הָאָרֶץ',
        transliteration: "Ha'aretz",
        translation: 'the earth',
        root: 'ארץ',
        rootMeaning: 'earth, land, ground',
        partOfSpeech: 'Noun (definite)',
        gematria: 296,
        letters: ['ה', 'א', 'ר', 'ץ'],
      },
    ],
  },
  {
    reference: 'Bereishit 1:2',
    referenceHebrew: 'בראשית א:ב',
    book: 'Bereishit',
    chapter: 1,
    verse: 2,
    hebrew: 'וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל פְּנֵי תְהוֹם וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל פְּנֵי הַמָּיִם',
    english: 'And the earth was formless and void, and darkness was over the surface of the deep, and the Spirit of God was hovering over the surface of the waters.',
    words: [
      { hebrew: 'וְהָאָרֶץ', transliteration: "Veha'aretz", translation: 'And the earth', root: 'ארץ', rootMeaning: 'earth, land', partOfSpeech: 'Conjunction + Noun', gematria: 302, letters: ['ו', 'ה', 'א', 'ר', 'ץ'] },
      { hebrew: 'הָיְתָה', transliteration: 'Hayeta', translation: 'was', root: 'היה', rootMeaning: 'to be, to exist', partOfSpeech: 'Verb (Qal perfect)', gematria: 420, letters: ['ה', 'י', 'ת', 'ה'] },
      { hebrew: 'תֹהוּ', transliteration: 'Tohu', translation: 'formless / void', root: 'תהה', rootMeaning: 'waste, emptiness', partOfSpeech: 'Noun', gematria: 411, letters: ['ת', 'ה', 'ו'] },
      { hebrew: 'וָבֹהוּ', transliteration: 'Vavohu', translation: 'and empty', root: 'בהה', rootMeaning: 'emptiness, void', partOfSpeech: 'Conjunction + Noun', gematria: 19, letters: ['ו', 'ב', 'ה', 'ו'] },
      { hebrew: 'וְחֹשֶׁךְ', transliteration: 'Vechoshekh', translation: 'and darkness', root: 'חשך', rootMeaning: 'darkness, obscurity', partOfSpeech: 'Conjunction + Noun', gematria: 334, letters: ['ו', 'ח', 'ש', 'ך'] },
      { hebrew: 'עַל', transliteration: 'Al', translation: 'upon / over', root: 'על', rootMeaning: 'upon, above', partOfSpeech: 'Preposition', gematria: 100, letters: ['ע', 'ל'] },
      { hebrew: 'פְּנֵי', transliteration: 'Penei', translation: 'face of / surface of', root: 'פנה', rootMeaning: 'face, turn, surface', partOfSpeech: 'Noun (construct)', gematria: 140, letters: ['פ', 'נ', 'י'] },
      { hebrew: 'תְהוֹם', transliteration: 'Tehom', translation: 'the deep', root: 'תהם', rootMeaning: 'deep, abyss, ocean', partOfSpeech: 'Noun', gematria: 451, letters: ['ת', 'ה', 'ו', 'ם'] },
      { hebrew: 'וְרוּחַ', transliteration: 'Veruach', translation: 'and the Spirit of', root: 'רוח', rootMeaning: 'wind, breath, spirit', partOfSpeech: 'Conjunction + Noun', gematria: 220, letters: ['ו', 'ר', 'ו', 'ח'] },
      { hebrew: 'אֱלֹהִים', transliteration: 'Elohim', translation: 'God', root: 'אלה', rootMeaning: 'god, mighty one', partOfSpeech: 'Noun', gematria: 86, letters: ['א', 'ל', 'ה', 'י', 'ם'] },
      { hebrew: 'מְרַחֶפֶת', transliteration: 'Merachefet', translation: 'was hovering', root: 'רחף', rootMeaning: 'hover, flutter, brood', partOfSpeech: 'Verb (Piel participle)', gematria: 728, letters: ['מ', 'ר', 'ח', 'פ', 'ת'] },
      { hebrew: 'עַל', transliteration: 'Al', translation: 'over', root: 'על', rootMeaning: 'upon, above', partOfSpeech: 'Preposition', gematria: 100, letters: ['ע', 'ל'] },
      { hebrew: 'פְּנֵי', transliteration: 'Penei', translation: 'face of / surface of', root: 'פנה', rootMeaning: 'face, turn', partOfSpeech: 'Noun (construct)', gematria: 140, letters: ['פ', 'נ', 'י'] },
      { hebrew: 'הַמָּיִם', transliteration: 'HaMayim', translation: 'the waters', root: 'מים', rootMeaning: 'water, waters', partOfSpeech: 'Noun (definite, plural)', gematria: 95, letters: ['ה', 'מ', 'י', 'ם'] },
    ],
  },
  {
    reference: 'Bereishit 1:3',
    referenceHebrew: 'בראשית א:ג',
    book: 'Bereishit',
    chapter: 1,
    verse: 3,
    hebrew: 'וַיֹּאמֶר אֱלֹהִים יְהִי אוֹר וַיְהִי אוֹר',
    english: 'And God said, "Let there be light," and there was light.',
    words: [
      { hebrew: 'וַיֹּאמֶר', transliteration: 'Vayomer', translation: 'And [He] said', root: 'אמר', rootMeaning: 'to say, to speak', partOfSpeech: 'Verb (Qal imperfect)', gematria: 257, letters: ['ו', 'י', 'א', 'מ', 'ר'] },
      { hebrew: 'אֱלֹהִים', transliteration: 'Elohim', translation: 'God', root: 'אלה', rootMeaning: 'god, mighty one', partOfSpeech: 'Noun', gematria: 86, letters: ['א', 'ל', 'ה', 'י', 'ם'] },
      { hebrew: 'יְהִי', transliteration: 'Yehi', translation: 'Let there be', root: 'היה', rootMeaning: 'to be, to exist', partOfSpeech: 'Verb (Qal jussive)', gematria: 25, letters: ['י', 'ה', 'י'] },
      { hebrew: 'אוֹר', transliteration: 'Or', translation: 'light', root: 'אור', rootMeaning: 'light, illumination', partOfSpeech: 'Noun', gematria: 207, letters: ['א', 'ו', 'ר'] },
      { hebrew: 'וַיְהִי', transliteration: 'Vayehi', translation: 'and there was', root: 'היה', rootMeaning: 'to be, to exist', partOfSpeech: 'Verb (Qal imperfect)', gematria: 31, letters: ['ו', 'י', 'ה', 'י'] },
      { hebrew: 'אוֹר', transliteration: 'Or', translation: 'light', root: 'אור', rootMeaning: 'light, illumination', partOfSpeech: 'Noun', gematria: 207, letters: ['א', 'ו', 'ר'] },
    ],
  },
];

export const DAILY_VERSE_INDEX = 2; // "Let there be light" - perfect daily inspiration

export const getAllLettersFromVerses = (): string[] => {
  const letters = new Set<string>();
  VERSES.forEach(v => v.words.forEach(w => w.letters.forEach(l => letters.add(l))));
  return Array.from(letters);
};

export const getLetterInfo = (letter: string): HebrewLetter | undefined => {
  return HEBREW_LETTERS[letter];
};
