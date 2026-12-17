import { LearningStory } from '../../types/vocab';
import coverC1 from '../../assets/images/story_c1_glassmaker_workshop_1797382033168.jpg';
import ch3C1 from '../../assets/images/story_c1_ch3_prism_light_1797388126489.jpg';

export const c1Story: LearningStory = {
  id: 'story-c1',
  level: 'C1',
  titleEn: "The Glassmaker's Silence",
  titleKu: 'بێدەنگیا شووشەسازێ کەڤن',
  titleSo: 'بێدەنگی شووشەسازەکە',
  titleKm: 'Bêdengiya Camkerî',
  summaryEn:
    'In a quiet sunlit workshop, an apprentice learns why a master craftsman leaves one deliberate imperfection inside an exquisite cobalt chandelier.',
  summaryKu:
    'د کارگەهەکا بێدەنگ یا پڕ تیشکا ڕۆژێ دا، شاگردەک فێر دبیت کا بۆچی مامۆستایێ دەستڕەنگین کێماسیەکا بچویک ب مەرەم د ناڤ ئاڤیزەیا کۆبالت یا هەرە جوان دا دهێلیت.',
  summarySo:
    'لە وەرشەیەکی بێدەنگ و پڕ لە تیشکی خۆردا، شاگردێک فێر دەبێت کە بۆچی وەستا لێهاتووەکە کەموکوڕییەکی بچووکی بەمەبەست لەناو چرا شینە ناوازەکەدا دەهێڵێتەوە.',
  summaryKm:
    'Di kargeheke bêdeng û tije tîrêjên rojê de, şagirdek fêr dibe ka çima hostayê jêhatî kêmasiyeke biçûk bi zanebûn di nav avîzeya şîn a bêhempa de dihêle.',
  readingMinutes: 9,
  coverImage: coverC1,
  moralEn: 'Mastery honors truth over sterile perfection, leaving space for light to breathe.',
  moralKu: 'شارەزاییا ڕاستەقینە ڕێزێ ل ڕاستیێ دگریت بەری بێکێماسییا هشک، و جهـ بۆ هەناسەدانا ڕۆناهیێ دهێلیت.',
  moralSo: 'شارەزایی ڕاستەقینە ڕێز لە ڕاستی دەگرێت لە پێش بێکەموکوڕی وشک و بێگیان، و جێگا بۆ هەناسەدانی ڕووناکی دەهێڵێتەوە.',
  moralKm: 'Pisporkariya rastîn rêzê li rastiyê digire berî bêkêmasiya hişk û cih ji bo bêhnvedana ronahiyê dihêle.',
  keyWords: [
    { word: 'craftsmanship', phonetic: '/ˈkræftsmənʃɪp/', meaningKu: 'هونەرێ دەستی', meaningSo: 'کارامەیی دەستی', meaningKm: 'hostatî' },
    { word: 'translucent', phonetic: '/trænzˈluːsənt/', meaningKu: 'نیڤشەفاف', meaningSo: 'نیمچە ڕوون', meaningKm: 'nîvzelal' },
    { word: 'deliberate', phonetic: '/dɪˈlɪbərət/', meaningKu: 'ب مەرەم', meaningSo: 'بە ئەنقەست', meaningKm: 'bi zanebûn' },
    { word: 'imperfection', phonetic: '/ˌɪmpərˈfekʃən/', meaningKu: 'کێماسی', meaningSo: 'کەموکوڕی', meaningKm: 'kêmasî' },
    { word: 'discipline', phonetic: '/ˈdɪsəplɪn/', meaningKu: 'ڕێکخستن', meaningSo: 'سەربازگەری', meaningKm: 'disîplîn' },
    { word: 'refraction', phonetic: '/rɪˈfrækʃən/', meaningKu: 'شکەستنا ڕۆناهیێ', meaningSo: 'شکانەوەی ڕووناکی', meaningKm: 'şikestina ronahiyê' },
    { word: 'symmetry', phonetic: '/ˈsɪmətri/', meaningKu: 'هەڤسەنگی', meaningSo: 'هاوسەنگی', meaningKm: 'hevrengî' },
    { word: 'authentic', phonetic: '/ɔːˈθentɪk/', meaningKu: 'ڕەسەن', meaningSo: 'ڕەسەن', meaningKm: 'resen' },
  ],
  chapters: [
    {
      id: 'c1-ch1',
      number: 1,
      titleEn: 'Heat, Sand, and Patience',
      titleKu: 'گەرمی، خیز و بێهنفرەهی',
      titleSo: 'گەرما، لم و سەبرگرتن',
      titleKm: 'Germahî, Qûm û Sebir',
      image: coverC1,
      paragraphs: [
        {
          id: 'c1-1-1',
          en: 'Behind tall arched windows overlooking the stone courtyard, Master Soran rarely spoke more than a dozen sentences before noon. His workshop smelled of dry cedar ash, warm brass molds, and mineral dust, while rows of cobalt-blue and amethyst glass vessels caught the morning sun like suspended droplets of water.',
          ku: 'ل پشت پەنجەرێن کڤانەیی یێن بلند کو ل سەر حەوشا بەری دڕوانن، مامۆستا سۆران ب دەگمەنی پتر ژ دوانزدە ڕستان بەرێ نیڤرۆ دئاخفت. کارگەها وی بێهنا خۆلیا داربەڕوویا هشک، قاڵبێن مسی یێن گەرم، و تۆزا کانزایی ددا، دەمێ ڕێزێن ئامانێن شووشەیی یێن شینێ کۆبالت و یاقووتێ موور تیشکا ڕۆژا سپێدێ وەک دلۆپێن ئاڤا هەلاویستی دگرتن.',
          so: 'لە پشت پەنجەرە کەوانەییە بەرزەکانەوە کە دەڕواننە حەوشە بەردینەکە، وەستا سۆران بە دەگمەن پێش نیوەڕۆ لە دوازدە ڕستە زیاتر قسەی دەکرد. وەرشەکەی بۆنی خۆڵەمێشی داری وشک، قاڵبی مسی گەرم و تۆزی کانزایی دەدا، لە کاتێکدا ڕیزی دەفرە شووشە شین و مۆرەکان تیشکی خۆری بەیانییان وەک دڵۆپە ئاوی هەڵواسراو دەگرتەوە.',
          km: 'Li pişt pencereyên kevanî yên bilind ên ku li hewşa kevir dinêrin, Hosta Soran berî nîvro bi kêmî ji dwanzdeh hevokan zêdetir diaxivî. Kargeha wî bêhna xweliya darê hişk, qalibên mis ên germ û toza mîneralan dida, dema ku rêzên firaxên camî yên şîn û mor tîrêjên roja sibehê mîna dilopên avê yên daliqandî digirtin.',
        },
        {
          id: 'c1-1-2',
          en: 'To Bahar, who had arrived six months earlier as an ambitious apprentice from an architecture school, the master’s unhurried silence initially felt impenetrable. She was accustomed to digital models where every curve could be measured to a fraction of a millimeter and corrected with a single keystroke.',
          ku: 'بۆ بەهارێ، یا کو شەش مەهان بەری نوکە وەک شاگردەکا خۆدان خەون ژ کۆلیژا ئەندازیاریا تەلارسازی هاتبوو، بێدەنگیا بێ لەز یا مامۆستای ل دەستپێکێ وەک دیوارەکێ نەبڕیای دهاتە دیتن. ئەو فێربوو بوو مۆدێلێن دیجیتاڵی کو هەر چەماندنەک دشیا ب پارچەیەکا میلیمەتری بهێتە پێوان و ب ئێک کلیک بهێتە ڕاستڤەکرن.',
          so: 'بۆ بەهار، کە شەش مانگ پێشتر وەک شاگردێکی خاوەن خەون لە کۆلێژی ئەندازیاری تەلارسازییەوە هاتبوو، بێدەنگی هێمنی وەستاکە لە سەرەتادا وەک دیوارێکی تێنەپەڕ دەهاتە بەرچاو. ئەو لەسەر مۆدێلی دیجیتاڵی ڕاهاتبوو کە هەموو چەمانەوەیەک بە وردی دەپێورا و بە یەک کرتە چاک دەکرایەوە.',
          km: 'Ji bo Beharê, ku şeş mehan berê wekî şagirdeke xwedî xewn ji dibistana mîmariyê hatibû, bêdengiya bêleza hostayî di destpêkê de nedihate fêmkirin. Ew fêrî modelên dîjîtal bûbû ku her xwarî dikarîbû bi parçeyekî mîlîmetreyî bihata pîvan û bi yek tikandinê bihata rastkirin.',
        },
        {
          id: 'c1-1-3',
          en: 'In molten silica, however, hesitation left a scar and haste ruined the symmetry of an entire piece within seconds. When Master Soran finally entrusted her with assisting on the city hall’s grand chandelier, he offered only one instruction: “Listen to the glass before you ask it to obey.”',
          ku: 'لێ د سیریکایێ حەلیایدا، دوودڵیێ برینەک دهێلا و لەزکرنێ د چەند چرکان دا هەڤسەنگیا هەمی پارچەی تێک ددا. دەمێ مامۆستا سۆرانی دویماهیێ باوەری پێ ئینای کو هاریکاریا وی بکەت ل سەر ئاڤیزەیا مەزن یا هۆلا باژێڕڤانیێ، ئەوێ تنێ ئێک ڕێنما داێ: «گوهـ بدە شووشەی بەری تو ژێ بخوازی گوهداریا تە بکەت».',
          so: 'بەڵام لە شووشەی تواوەدا، دوودڵی برینێکی جێدەهێشت و پەلەکردن لە چەند چرکەیەکدا هاوسەنگی هەموو پارچەکەی تێکدەدا. کاتێک وەستا سۆران لە کۆتاییدا متمانەی پێ کرد لەسەر چرا مەزنەکەی هۆڵی شارەوانی یارمەتی بدات، تەنها یەک ڕێنمایی پێ دا: «گوێ لە شووشەکە بگرە پێش ئەوەی داوای لێ بکەیت گوێڕایەڵت بێت».',
          km: 'Lê di cama heliyayî de, dudiliyê birînek dihişt û lezê di çend çirkeyan de hevrengiya hemî parçeyê xera dikir. Dema ku Hosta Soran dawiyê baweriya xwe pê anî ku li ser avîzeya mezin a şaredariyê alîkariya wî bike, tenê yek şîret da: «Guh bide camê berî ku tu jê bixwazî guhdariya te bike».',
        },
      ],
    },
    {
      id: 'c1-ch2',
      number: 2,
      titleEn: 'The Architecture of Light',
      titleKu: 'تەلارسازیا ڕۆناهیێ',
      titleSo: 'تەلارسازی ڕووناکی',
      titleKm: 'Mîmariya Ronahiyê',
      paragraphs: [
        {
          id: 'c1-2-1',
          en: 'The chandelier was designed as an inverted spiral of sixty-four blown petals, shifting gradually from crystalline white at the center to luminous sapphire and deep violet along the outer rim. Each petal required twelve precise rotations at the furnace mouth before cooling slowly inside an annealing kiln overnight.',
          ku: 'ئاڤیزە وەک پێچەکا بەرۆڤاژی ژ شێست و چار پەڕێن پفکری هاتبوو نەخشاندن، کو ب هێدی ژ سپیێ بلووری ل ناڤەندێ دگۆڕی بۆ شینێ یاقووتی یێ گەش و مۆرێ کویر ل لێڤا دەرڤە. هەر پەڕەکی دوازدە زڤڕاندنێن هویر ل بەر دەمێ کورێ پێدڤی بوون بەری ب هێدی شەڤێ هەمیێ د ناڤ فڕنا سارکرنێ دا بهێتە ئارامکرن.',
          so: 'چراکە وەک پێچێکی پێچەوانە لە شەست و چوار پەڕەی فوودراو دیزاین کرابوو، کە بە هێواشی لە سپیی کریستاڵی ناوەڕاستەوە دەگۆڕا بۆ شینی یاقووتی ڕووناک و مۆری قووڵ بە درێژایی لێواری دەرەوە. هەر پەڕەیەک دوازدە سووڕانەوەی وردی لە بەر دەرگای کوورەکەدا دەویست پێش ئەوەی شەو لەناو فڕنی ساردکردنەوەدا هێمن بکرێتەوە.',
          km: 'Avîze wekî pêçeke berevajî ya ji şêst û çar pelên pifkirî hatibû sêwirandin, ku hêdî hêdî ji spiya krîstalî ya li navendê diguherî bo şîna geş û mora kûr li qeraxê derve. Ji bo her pelekê berî ku tevahiya şevê di firna sarkirinê de bêhn vede, dwanzdeh zîvirên hûr li ber devê koçê hewce bûn.',
        },
        {
          id: 'c1-2-2',
          en: 'Week after week, Bahar practiced drawing translucent ribbons of molten glass until her wrists learned the exact resistance of cooling quartz. She discovered that discipline did not restrict creativity; rather, repeating the same balanced motion a hundred times freed her eyes to notice subtle ripples of light.',
          ku: 'حەفتی پشتی حەفتیێ، بەهارێ مەشق ل کێشانا شریتێن نیڤشەفاف یێن شووشەیا حەلیایی دکر هەتا مەچەکێن وێ بەرگرییا دروست یا کوارتزێ ساردبوویی فێربووین. وێ دیت کو ڕێکخستنا توند داهێنانێ ئاستەنگ ناکەت؛ بەلکو دووبارەکرنا هەمان لڤینا هەڤسەنگ سەد جاران چاڤێن وێ ئازاد کرن دا کو پێلێن هویر یێن ڕۆناهیێ ببینن.',
          so: 'هەفتە دوای هەفتە، بەهار مەشقی کێشانی شریتە نیمچە ڕوونەکانی شووشەی تواوەی کرد تا مەچەکەکانی فێری بەرگری وردی کوارتزی ساردبووەوە بوون. ئەو بۆی دەرکەوت کە ڕێکخستن و دیسپلین داهێنان سنووردار ناکات؛ بەڵکو دووبارەکردنەوەی هەمان جووڵەی هاوسەنگ سەد جار چاوەکانی ئازاد کرد بۆ بینینی شەپۆلە وردەکانی ڕووناکی.',
          km: 'Hefte li pey hefteyê, Beharê perwerdehiya kişandina şerîtên nîvzelal ên cama heliyayî dikir heta ku destên wê berxwedana rast a kuwartza sarbûyî hîn bûn. Wê kifş kir ku disîplîn afirîneriyê sînordar nake; berevajî vê, dubarekirina heman tevgera hevseng sed caran çavên wê azad kirin da ku pêlên nazik ên ronahiyê bibînin.',
        },
        {
          id: 'c1-2-3',
          en: 'On the final Thursday, sixty-three petals hung ready from the silver suspension frame, each curve seemingly indistinguishable from the next. Only one centerpiece remained on Master Soran’s iron blowpipe, glowing like liquid sunrise above the cooling table.',
          ku: 'ل پێنجشەمبا دویماهیێ، شێست و سێ پەڕ ئامادە ژ چوارچوڤێ زیڤی یێ هەلاویستنێ دالیقاندی بوون، کو هەر چەماندنەکا وان وەک ئەوا دی یا بێ جوداهی دیار دکر. تنێ ئێک پارچەیا سەرەکی ل سەر بۆرییا پفکرنێ یا ئاسنی یا مامۆستا سۆرانی مابوو، کو وەک ڕۆژهەلاتنا شل ل سەر مێزا سارکرنێ دگەشیا.',
          so: 'لە پێنجشەممەی کۆتاییدا، شەست و سێ پەڕە بە ئامادەیی بە چوارچێوە زیوییەکەوە هەڵواسرابوون، کە هەر چەمانەوەیەکیان وەک ئەوی تر بێ جیاوازی دەردەکەوت. تەنها یەک پارچەی سەرەکی لەسەر بۆری فوودانی وەستا سۆران مابووەوە وەک هەڵاتنی خۆری شل لەسەر مێزەکە دەدرەوشایەوە.',
          km: 'Roja pêncşema dawî, şêst û sê pel amade ji çarçoveya zîvîn a daliqandinê ve hatibûn girêdan, her xwarbûnek wekî ya din bê ferq xuya dikir. Tenê yek parçeya navendî li ser lûleya pifkirinê ya hesinî ya Hosta Soran mabû, mîna rojhilata şil li ser maseya sarkirinê dibiriqî.',
        },
      ],
    },
    {
      id: 'c1-ch3',
      number: 3,
      titleEn: 'The Deliberate Ripple',
      titleKu: 'پێلا ب مەرەم د شووشەیا ناڤەندێ دا',
      titleSo: 'شەپۆلە بەمەبەستەکە',
      titleKm: 'Pêla Bi Zanebûn',
      image: ch3C1,
      paragraphs: [
        {
          id: 'c1-3-1',
          en: 'As Bahar watched closely, expecting the final petal to mirror the mathematical symmetry of the others, Master Soran gently touched the side of the warm glass with a damp wooden block. A delicate, unmistakable wave formed across one edge—an intentional asymmetry that made Bahar gasp involuntarily.',
          ku: 'دەمێ بەهار ب هویری دڕوانی، ب هیڤییا وێ یەکێ کو پەڕێ دویماهیێ هەڤسەنگیا ماتماتیکی یا یێن دی دووبارە بکەت، مامۆستا سۆرانی ب نەرمی ل تەنشت شووشەیا گەرم دا ب پارچەدارەکێ شل. پێلەکا نازک و ئاشکرا ل سەر ئێک لێڤ چێبوو—ناهەڤسەنگیەکا ب مەرەم کو ب نەچاریا خۆ هەناسا بەهارێ بڕی.',
          so: 'کاتێک بەهار بە وردی سەیری دەکرد و چاوەڕێ بوو پەڕەی کۆتایی هاوسەنگی بیرکاریانەی ئەوانی تر دووبارە بکاتەوە، وەستا سۆران بە نەرمی بە پارچە دارێکی تەڕ دەستی لە تەنیشت شووشە گەرمەکە دا. شەپۆلێکی ناسک و دیار لەسەر لێوارێکی دروست بوو—ناهاوسەنگییەکی بەئەنقەست کە هەناسەی بەهاری بڕی.',
          km: 'Dema ku Behar bi baldarî lê dinêrî û li benda bû ku pela dawî hevrengiya matematîkî ya yên din dubare bike, Hosta Soran bi nermî bi parçeyekî darê şil dest da kêleka cama germ. Pêleke nazik û eşkere li ser qeraxekê çêbû—nehevrengiyeke bi zanebûn ku bû sedem Behar bêhemdî bêhna xwe bikişîne.',
        },
        {
          id: 'c1-3-2',
          en: '“Why break the pattern?” she asked, genuinely bewildered after months of relentless precision. Master Soran placed the cooling piece under a spotlight and invited her to look at the stone wall behind them: while the uniform petals cast neat geometric ovals, that single ripple threw a living cascade of prism colors across the room.',
          ku: 'وێ پرسیار کر: «بۆچی شێوازی تێک ددەی؟»، ب ڕاستی یا سەرگێژبوویی پشتی مەهێن هویرکاریا بێ ڕاوەستان. مامۆستا سۆرانی پارچەیا ساردبوویی ل بن تیشکا ڕۆناهیێ دانا و داخواز ژێ کر تەماشەی دیوارێ بەری یێ ل پشت وان بکەت: دەمێ پەڕێن وەک ئێک هێلێن هەندەسی یێن ڕێک و پێک دروست دکرن، وێ پێلا تاک ڕۆژانەکا زیندی ژ ڕەنگێن شووشەیا برەقدار ب سەر هەمی ژوورێ دا بەلاڤ دکر.',
          so: 'بە سەرسوڕمانەوە پرسی: «بۆچی شێوازەکە دەشکێنیت؟»، دوای چەندین مانگ لە وردکاری بێوچان. وەستا سۆران پارچەکەی لە ژێر تیشکی گڵۆپێکدا دانا و داوای لێ کرد سەیری دیوارە بەردینەکەی پشتیان بکات: کاتێک پەڕە هاوشێوەکان شێوەی ئەندازەیی ڕێکیان دروست دەکرد، ئەو تاکە شەپۆلە ڕووناکییەکی زیندووی ڕەنگاورەنگی بەسەر هەموو ژوورەکەدا بڵاو دەکردەوە.',
          km: 'Wê pirsî: «Çima şêwazê dişikînî?», bi rastî şaş mabû piştî mehên hûrguliyeke bênavber. Hosta Soran parçe xist bin tîrêjekê û jê xwest li dîwarê kevir ê li pişt wan binêre: dema ku pelên wekhev xêzên geometrîk ên birêkûpêk çêdikirin, wê pêla tekane şelaleyeke zindî ya rengên prizmayê li tevahiya odeyê belav kir.',
        },
        {
          id: 'c1-3-3',
          en: '“Machines produce flawless repetition,” he said quietly, “because nothing inside a machine trembles or hopes. A human imperfection reminds the viewer that light passes through real breath, real fire, and real hands. Without that ripple, the refraction becomes predictable—and predictable beauty soon turns invisible.”',
          ku: 'ب هێمنی گۆت: «ئامیر دووبارەکرنەکا بێ کێماسی چێدکەن چنکو چ تشت د ناڤ ئامیرەکی دا نالەرزیت و هیڤی ناکەت. کێماسیەکا مرۆڤی دبینەری دئینیتە بیرا وی کو ڕۆناهی د ناڤ هەناسا ڕاستەقینە، ئاگرێ ڕاستەقینە، و دەستێن ڕاستەقینە دا دەرباز دبیت. بێ وێ پێلێ، شکەستنا ڕۆناهیێ دبیتە تشتەکێ پێشبینیکری—و جوانیا پێشبینیکری زوی ژ بەر چاڤان بەرزە دبیت».',
          so: 'بە هێمنی وتی: «ئامێرەکان دووبارەکردنەوەیەکی بێکەموکوڕی بەرهەم دەهێنن چونکە هیچ شتێک لەناو ئامێرێکدا نالەرزێت و هیوا ناخوازێت. کەموکوڕییەکی مرۆیی بینەر دەخاتە یاد کە ڕووناکی بەناو هەناسەی ڕاستەقینە، ئاگری ڕاستەقینە و دەستی ڕاستەقینەدا تێدەپەڕێت. بەبێ ئەو شەپۆلە، شکانەوەی ڕووناکی پێشبینیکراو دەبێت و زوو لە بەرچاو ون دەبێت».',
          km: 'Bi aramî got: «Makîne dubarekirineke bêkêmasî çêdikin ji ber ku tiştek di hundirê makîneyekê de nalerize û hêvî nake. Kêmasiyeke mirovî temaşevan tîne bîra xwe ku ronahî di nav bêhna rastîn, agirê rastîn û destên rastîn re derbas dibe. Bêyî wê pêlê, şikestina ronahiyê dibe pêşbînîkirî—û bedewiya pêşbînîkirî zû winda dibe».',
        },
      ],
    },
    {
      id: 'c1-ch4',
      number: 4,
      titleEn: 'Leaving the Mark of Living Hands',
      titleKu: 'هێلانا شوونپەنجا دەستێن زیندی',
      titleSo: 'جێهێشتنی شوێنپەنجەی دەستە زیندووەکان',
      titleKm: 'Hiştina Şopa Destên Zindî',
      paragraphs: [
        {
          id: 'c1-4-1',
          en: 'Weeks later, when the finished chandelier was hoisted beneath the domed ceiling of the public hall, dignitaries gathered below admiring its sapphire glow. From across the marble floor, the eye first perceived total harmony, yet whenever someone walked beneath it, a sudden flash of violet danced unexpectedly across the columns.',
          ku: 'حەفتیان پاشتر، دەمێ ئاڤیزەیا تمامکری ل بن قوبەیا هۆلا گشتی هاتیە بلندکرن، مێڤانێن بلند ل خوارێ کۆم بوون و سەرسامێ شەوقا وێ یا یاقووتی بوون. ژ سەر عەردێ مەرمەڕی، چاڤان ل دەستپێکێ هەڤاهەنگیا تەمام ددیت، لێ هەر دەمێ کەسەک ل بن ڕا دەرباز دبووی، برەقینەکا ژ نیشکەکێ ڤە یا مۆر ل سەر ستوینان سەما دکر.',
          so: 'چەند هەفتەیەک دواتر، کاتێک چرا تەواوکراوەکە لە ژێر گومەزی هۆڵە گشتییەکەدا هەڵواسرا، میوانەکان لە خوارەوە کۆبوونەوە و سەرسامی درەوشانەوە شینەکەی بوون. لەسەر زەوییە مەڕمەڕەکەوە، چاو لە سەرەتادا هاوئاهەنگی تەواوی دەبینی، بەڵام هەر کاتێک کەسێک بە ژێریدا تێدەپەڕی، تیشکێکی مۆری چاوەڕواننەکراو بەسەر ستوونەکاندا سەمای دەکرد.',
          km: 'Piştî çend hefteyan, dema ku avîzeya temamkirî di bin qubeya salona giştî de hate bilindkirin, mêvan li jêrê kom bûn û heyranê şewqa wê ya şîn bûn. Ji erdê mermerî, çav pêşî hevahengiyeke tam didît, lê her gava ku kesek di bin re derbas dibû, çirûskeke mor a ji nişka ve li ser stûnan direqisî.',
        },
        {
          id: 'c1-4-2',
          en: 'Watching people pause and smile at the shifting reflections, Bahar finally understood what authentic craftsmanship demanded. It was neither blind obedience to rigid geometry nor careless improvisation, but the quiet confidence to decide where precision should yield to life.',
          ku: 'تەماشەکرنا خەلکی دەمێ ڕادوەستن و ب دیمەنێن گۆڕاو یێن ڕۆناهیێ دگرنژین، وەلێ کر بەهار دویماهیێ تێبگەهیت کا هونەرێ ڕەسەن چ دڤێت. نە گوهداریا کۆرە بۆ هەندەسا هشک بوو و نە ژی کارێ بێ پلان بوو، بەلکو باوەریا بێدەنگ بوو بۆ بریاردانێ کا ل کیرێ پێدڤیە هویرکاری جهێ خۆ بۆ ژیانێ ڤەکەت.',
          so: 'کاتێک بەهار سەیری خەڵکی دەکرد کە دەوەستان و بەو تیشکە گۆڕاوانە پێدەکەنین، لە کۆتاییدا تێگەیشت کارامەیی ڕەسەن چی دەوێت. نە گوێڕایەڵییەکی کوێرانە بوو بۆ ئەندازەی وشک و نە هەڕەمەکی بوو، بەڵکو متمانە بەخۆبوونێکی هێمن بوو بۆ بڕیاردان لەوەی لە کوێدا پێویستە وردکاری جێگا بۆ ژیان چۆڵ بکات.',
          km: 'Dema Beharê li mirovan dinêrî ku disekinin û bi rengên guherbar dikeniyan, dawiyê fêm kir ku hostatiya resen çi dixwaze. Ne guhdariya kor ji bo geometriya hişk bû û ne jî bêplanî bû, lê baweriya bêdeng bû ku biryar bide li ku derê hûrgulî cihê xwe ji jiyanê re veke.',
        },
        {
          id: 'c1-4-3',
          en: 'Back in the quiet studio that evening, Bahar took up her own blowpipe beside the dying embers, no longer intimidated by the master’s silence. She understood now that his quietness was simply an open space where attentive hands could hear the language of light.',
          ku: 'وێ ئێڤارێ ل ناڤ ستۆدیۆیا بێدەنگ دا، بەهارێ بۆرییا خۆ یا پفکرنێ ل تەنشت پشکۆیێن دکەفتنە خوارێ هەلگرت، و ئێدی ژ بێدەنگیا مامۆستای نەدترسیا. وێ نوکە تێدگەهشت کو بێدەنگیا وی ب سادەیی پانتاهیەکا ڤەکری بوو کو دەستێن هشیار تێدا دشیا گوهـ ل زمانێ ڕۆناهیێ بگرن.',
          so: 'ئەو ئێوارەیە لە ستۆدیۆ بێدەنگەکەدا، بەهار بۆری فوودانی خۆی لە تەنیشت پشکۆکاندا هەڵگرت، ئیتر لە بێدەنگی وەستاکە نەدەترسا. ئێستا تێگەیشت کە بێدەنگی ئەو تەنها فەزایەکی کراوە بوو کە تێیدا دەستە هۆشیارەکان دەیانتوانی گوێ لە زمانی ڕووناکی بگرن.',
          km: 'Wê êvarê di studyoya bêdeng de, Beharê lûleya xwe ya pifkirinê li kêleka pizotên vemirî rakir, êdî ji bêdengiya hostayî nedetirsiya. Wê niha fêm kir ku bêdengiya wî tenê qadeke vekirî bû ku destên hişyar dikarîbûn tê de guh bidin zimanê ronahiyê.',
        },
      ],
    },
  ],
};
