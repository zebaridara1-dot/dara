import { LearningStory } from '../../types/vocab';
import coverC2 from '../../assets/images/story_c2_cartographer_rivers_1797382034196.jpg';
import ch3C2 from '../../assets/images/story_c2_ch3_vellum_atlas_1797388125921.jpg';

export const c2Story: LearningStory = {
  id: 'story-c2',
  level: 'C2',
  titleEn: 'The Cartographer of Shifting Rivers',
  titleKu: 'نەخشەسازێ ڕووبارێن گۆڕاو',
  titleSo: 'نەخشەسازی ڕووبارە گۆڕاوەکان',
  titleKm: 'Nexşesazê Çemên Guherbar',
  summaryEn:
    'Tasked with revising imperial flood charts that ignore seasonal reality, an aging river cartographer invents a layered map capable of depicting time itself.',
  summaryKu:
    'پشتی کو ئەرکێ نویژەنکرنا نەخشەیێن فەرمی یێن کو ڕاستیا وەرزان پشتگوهـ دهاڤێژن دکەڤیتە ستۆیێ وی، نەخشەسازەکێ پیر یێ ڕووباران نەخشەیەکێ چەندتەخێی داهێنان دکەت کو دشێت دەم بخۆ وێنە بکەت.',
  summarySo:
    'دوای ئەوەی ئەرکی پێداچوونەوەی نەخشە فەرمییەکانی پێ دەسپێردرێت کە ڕاستی وەرزەکان پشتگوێ دەخەن، نەخشەسازێکی بەتەمەنی ڕووبارەکان نەخشەیەکی چیندار دادەهێنێت کە توانای نیشاندانی خودی کاتی هەیە.',
  summaryKm:
    'Piştî ku erka nûjenkirina nexşeyên fermî yên ku rastiya demsalan paşguh dikin dikeve ser milê wî, nexşesazekî kal ê çeman nexşeyeke qatqatî diafirîne ku dikare dem bi xwe nîşan bide.',
  readingMinutes: 10,
  coverImage: coverC2,
  moralEn: 'Wisdom lies not in forcing a changing world to stand still, but in learning how to map motion faithfully.',
  moralKu: 'زیرەکی د وێ چەندێ دا نینە کو جیهانەکا گۆڕاو نەچار بکەی ب ڕاوەستیت، بەلکو د فێربوونا نەخشەکێشانا بزاڤێ ب ڕاستگۆیی دایە.',
  moralSo: 'دانایی لەوەدا نییە جیهانێکی گۆڕاو ناچار بکەیت بوەستێت، بەڵکو لە فێربوونی نەخشەکێشانی جووڵە بە دڵسۆزییەوەیە.',
  moralKm: 'Zanayî ne di wê yekê de ye ku cîhaneke guherbar neçar bikî raweste, lê di hînbûna nexşekirina tevgerê bi dilsozî de ye.',
  keyWords: [
    { word: 'ephemeral', phonetic: '/ɪˈfemərəl/', meaningKu: 'کورتخایەن', meaningSo: 'کاتی', meaningKm: 'demkurt' },
    { word: 'alluvial', phonetic: '/əˈluːviəl/', meaningKu: 'خۆلەمێشی ئاڤێ', meaningSo: 'نیشتەنی ڕووبار', meaningKm: 'heriyî' },
    { word: 'palimpsest', phonetic: '/ˈpælɪmpsest/', meaningKu: 'پەڕا چەندتەخ', meaningSo: 'پەڕەی فرەچین', meaningKm: 'nivîsa qatqatî' },
    { word: 'inexorable', phonetic: '/ɪnˈeksərəbəl/', meaningKu: 'نەڕاوەستیاو', meaningSo: 'نەوەستاو', meaningKm: 'bêrawestan' },
    { word: 'topography', phonetic: '/təˈpɑːɡrəfi/', meaningKu: 'ڕووپێڤان', meaningSo: 'تۆپۆگرافیا', meaningKm: 'topografî' },
    { word: 'verisimilitude', phonetic: '/ˌverɪsɪˈmɪlɪtuːd/', meaningKu: 'نێزیکی ژ ڕاستیێ', meaningSo: 'نزیکی لە ڕاستی', meaningKm: 'nêzîkbûna rastiyê' },
    { word: 'confluence', phonetic: '/ˈkɑːnfluəns/', meaningKu: 'یەکگرتنا ئاڤان', meaningSo: 'بەیەکگەیشتنی ڕووبار', meaningKm: 'hevgihîştina avan' },
    { word: 'chronicle', phonetic: '/ˈkrɑːnɪkəl/', meaningKu: 'تۆمارا دیرۆکی', meaningSo: 'تۆماری مێژوویی', meaningKm: 'tomara dîrokî' },
  ],
  chapters: [
    {
      id: 'c2-ch1',
      number: 1,
      titleEn: 'The Archive of Fixed Lines',
      titleKu: 'ئەرشیفێ هێلێن جێگیر',
      titleSo: 'ئەرشیفی هێڵە جێگیرەکان',
      titleKm: 'Arşîva Xêzên Sabît',
      image: coverC2,
      paragraphs: [
        {
          id: 'c2-1-1',
          en: 'For forty winters, Sirwan had served the Ministry of Waterways from a vaulted drafting hall whose tall brass compasses and vellum scrolls promised an illusion of permanence. Every official atlas in the archive treated the southern delta as though its banks were carved from granite rather than swept together by seasonal silt and snowmelt.',
          ku: 'بۆ چل زڤستانان، سیروان ل وەزارەتا ڕێکێن ئاڤێ خزمەت دکر د ناڤ هۆلەکا کڤانەیی یا نەخشەکێشانێ دا کو پەرگارێن وێ یێن مسی یێن بلند و پەڕێن چەرمی سۆزا مانەوەیا هەتا هەتایێ ددان. هەمی ئەتڵەسێن فەرمی د ناڤ ئەرشیفی دا دگەل دێلتایا باشوور وەسا سەرەدەری دکر وەک کو لێڤێن وێ ژ گڕانیتێ هاتبنە نەخشاندن نەک ب لەما وەرزان و حەلیانا بەفرێ هاتبنە کۆمکرن.',
          so: 'بۆ چل زستان، سیروان لە وەزارەتی ڕێڕەوە ئاوییەکاندا خزمەتی دەکرد لە هۆڵێکی کەوانەیی نەخشەکێشاندا کە پەرگارە مسە بەرزەکان و پەڕە پێستەکان وەهمی مانەوەی هەمیشەییان دەبەخشی. هەموو ئەتلەسە فەرمییەکانی ناو ئەرشیفەکە وەک ئەوە مامەڵەیان لەگەڵ دێڵتای باشوور دەکرد کە کەنارەکانی لە بەردی گرانیت تاشرابن نەک بە قوڕی وەرزان و توانەوەی بەفر کۆکرابنەوە.',
          km: 'Çil zivistanan, Sîrwan di Wezareta Rêyên Avê de di saloneke kevanî ya nexşekirina bilind de xizmet kir, ku pergêrên wê yên mis û pelên çermî xeyala mayîndebûnê didan. Hemî atlasên fermî yên di arşîvê de bi deltaya başûr re wisa tevdigeriyan wekî ku peravên wê ji granîtê hatibin kolandin û ne ji heriya demsalan û helîna berfê.',
        },
        {
          id: 'c2-1-2',
          en: 'Yet whenever spring thunder broke above the headwaters, the alluvial plains rewrote their own geography in a single week, abandoning old stone bridges in dry meadows while carving sudden turquoise channels through orchards. Tax clerks and engineers arrived at his desk complaining that the ministry’s celebrated maps had grown untrustworthy.',
          ku: 'لێ هەر دەمێ برووسیا بهارێ ل سەر سەرچاڤەیان دپەقی، دەشتێن ئاڤنیشێنێ جوگرافیا خۆ د ئێک حەفتیێ دا ژ نوی دنڤیسی، پرا بەری یا کەڤن د ناڤ مێرگێن هشک دا دهێلا دەمێ کەنالێن فیرۆزەیی یێن ژ نیشکەکێ ڤە د ناڤ باخان دا دکۆلان. فەرمانبەرێن باجێ و ئەندازیار ل بەر مێزا وی کۆم دبوون و گازندە دکرن کو نەخشەیێن بناڤودەنگ یێن وەزارەتێ بێ باوەری بووینە.',
          so: 'بەڵام هەر کاتێک هەورەتریشقەی بەهار بەسەر سەرچاوەکاندا دەتەقییەوە، دەشتە نیشتەنییەکان لە یەک هەفتەدا جوگرافیای خۆیان دەنووسینەوە، پردە بەردینە کۆنەکانیان لە مێرگە وشکەکاندا جێدەهێشت لە کاتێکدا جۆگە فیروزەییە لەناکاوەکانیان بەناو باخەکاندا هەڵدەکەند. فەرمانبەرانی باج و ئەندازیاران دەهاتنە لای مێزەکەی و سکاڵایان دەکرد کە نەخشە بەناوبانگەکانی وەزارەت متمانەیان نەماوە.',
          km: 'Lê her gava birûska biharê li ser çavkaniyan diteqiya, deştên heriyî di hefteyekê de erdnîgariya xwe ji nû ve dinivîsandin, pirên kevir ên kevin di nav mêrgên hişk de dihiştin dema ku kanalên fîrûzeyî yên ji nişka ve di nav baxçeyan re dikolan. Karmendên bacê û endazyar dihatin ser maseya wî û gilî dikirin ku nexşeyên navdar ên wezaretê êdî ne pêbawer in.',
        },
        {
          id: 'c2-1-3',
          en: 'Sirwan listened without defense, knowing the fault lay not in flawed measurements but in the conceit of static ink. A river was never an object confined between parallel lines; it was an inexorable argument conducted between gravity, stone, and water across centuries.',
          ku: 'سیروانی بێ بەرگری گوهداری دکر، ب زانین کو کێماسی نە د پێوانێن شاش دا بوو بەلکو د خۆپەسەندیا مەرەکەبێ جێگیر دا بوو. ڕووبار چ جاران تشتەکێ د ناڤبەرا دوو هێلێن تەریب دا گرتی نەبوو؛ بەلکو گەنگەشەکا نەڕاوەستیاو بوو د ناڤبەرا هێزا کێشکرنێ، بەری، و ئاڤێ دا ب درێژاهیا چەرخان.',
          so: 'سیروان بەبێ بەرگریکردن گوێی دەگرت، بە زانینی ئەوەی هەڵەکە لە پێوانە چەوتەکاندا نەبوو بەڵکو لە لووتبەرزی مەرەکەبی جێگیردا بوو. ڕووبار هەرگیز شتێک نەبوو لە نێوان دوو هێڵی هاوتەریبدا بەند کرابێت؛ بەڵکو گفتوگۆیەکی نەوەستاو بوو لە نێوان هێزی کێشکردن، بەرد و ئاودا بە درێژایی سەدەکان.',
          km: 'Sîrwan bêyî parastinê guhdarî dikir, dizanî ku xeletî ne di pîvanên şaş de bû lê di quretiya murekeba sabît de bû. Çem tu carî tiştekî di navbera du xêzên paralel de girtî nebû; ew nîqaşeke bêrawestan bû di navbera kêşhêzî, kevir û avê de li seranserê sedsalan.',
        },
      ],
    },
    {
      id: 'c2-ch2',
      number: 2,
      titleEn: 'Listening to the Reed-Gatherers',
      titleKu: 'گوهداریا زەلامێن قامیشکێ',
      titleSo: 'گوێگرتن لە قامیشبڕەکان',
      titleKm: 'Guhdarîkirina Qamîşbiran',
      paragraphs: [
        {
          id: 'c2-2-1',
          en: 'Rather than ordering another expensive survey by brass transit alone, Sirwan traveled downriver in autumn with a satchel of translucent vellum sheets and indigo pigments. At the muddy confluence near Old Weir, he spent three weeks interviewing reed-cutters, ferrymen, and grandmothers who remembered the exact years when sandbars migrated eastward.',
          ku: 'ل شوونا داخوازکرنا پێوانەکا دی یا گران ب ئامیرێن مسی تنێ، سیروان د پاییزێ دا دگەل جانتایەکا پەڕێن چەرمی یێن نیڤشەفاف و ڕەنگێن نیلی بەرەڤ خوارێ ڕووباری چوو. ل یەکگرتنا ئاڤان یا هەریی ل نێزیک بەنداڤا کەڤن، ئەوێ سێ حەفتیان دگەل قامیشبڕان، کەشتیڤانان، و داپیران ئاخفت یێن کو سالێن دروست یێن کۆچکرنا تەپۆلکێن خیزێ بەرەڤ ڕۆژهەلاتی ل بیرا وان بوون.',
          so: 'لە بری داواکردنی پێوانەکردنێکی تری گرانبەها تەنها بە ئامێرە مسەکان، سیروان لە پاییزدا لەگەڵ جانتایەک پەڕەی نیمچە ڕوون و ڕەنگی نیلی بەرەو خوارەوەی ڕووبارەکە گەشتی کرد. لە بەیەکگەیشتنی قوڕاوی نزیک بەنداوی کۆن، سێ هەفتەی بە چاوپێکەوتن لەگەڵ قامیشبڕەکان، بەلەمەوانەکان و داپیرەکان بەسەربرد کە ساڵە وردەکانی کۆچکردنی لمی ڕووبارەکانیان لە یاد بوو.',
          km: 'Li şûna xwestina pîvaneke din a biha tenê bi amûrên misî, Sîrwan di payîzê de bi çenteyek pelên çermî yên nîvzelal û rengên şîn ber bi jêrê çem ve çû. Li hevgihîştina heriyî ya nêzîkî bendava kevin, wî sê hefteyan bi qamîşbiran, keştîvanan û dapîran re hevpeyvîn kir ku salên rast ên koçkirina girikên qûmê ber bi rojhilatê ve di bîra wan de bûn.',
        },
        {
          id: 'c2-2-2',
          en: 'What they offered was not frozen topography, but an oral chronicle of tendencies: where the frost cracked black clay banks, where willows anchored ephemeral islands, and which forgotten oxbows always filled first whenever snow lingered late on the northern ridge.',
          ku: 'ئەوا وان پێشکێش کری ڕووپێڤانەکا بەستی نەبوو، بەلکو تۆمارەکا زارەکی یا مەیلبوونان بوو: ل کیرێ شەختە لێڤێن ئاخا ڕەش دقەلشاندن، ل کیرێ داربیان گزیرتێن کورتخایەن دچەسپاندن، و کیژ پێچێن ژبیرکری یێن ڕووباری هەردەم بەرێ هەمیان تژی دبوون هەر دەمێ بەفر درەنگ ل سەر چیایێ باکوری دما.',
          so: 'ئەوەی ئەوان پێشکەشیان کرد تۆپۆگرافیایەکی بەستوو نەبوو، بەڵکو تۆمارێکی زارەکی بوو لە مەیل و ڕەوتەکان: لە کوێ زوقم کەنارە گڵە ڕەشەکانی دەقڵیشاند، لە کوێ داربییەکان دوورگە کاتییەکانیان جێگیر دەکرد و کام پێچە لەبیرکراوانە هەمیشە یەکەم جار پڕ دەبوونەوە کاتێک بەفر لەسەر لووتکەکانی باکوور درەنگ دەمایەوە.',
          km: 'Tişta ku wan pêşkêş kir ne topografyayeke cemidî bû, lê tomareke devkî ya meylan bû: li ku derê qeşayê peravên axa reş diqelişand, li ku derê darbiyan giravên demkurt sabît dikirin û kîjan zîvirên jibîrkirî her tim pêşî tijî dibûn gava berf li ser zinarê bakur dereng dima.',
        },
        {
          id: 'c2-2-3',
          en: 'Watching an old boatman sketch tidal memory in wet sand with an ash oar, Sirwan experienced an unexpected epiphany. Why compel one piece of parchment to lie by drawing a single channel when transparent overlays could capture every probable course the water might claim across twelve months?',
          ku: 'تەماشەکرنا کەشتیڤانەکێ پیر دەمێ ب سەوڵەکێ داری بیرهاتنا لافاوان د ناڤ خیزا تەڕ دا دکێشا، سیروان گەهاندە دیتنەکا ژ نیشکەکێ ڤە. بۆچی پەڕەکێ چەرمی نەچار بکەین درەوان بکەت ب کێشانا ئێک کەنالی دەمێ تەخێن شەفاف دشێن هەمی ڕێڕەوێن گونجاو یێن ئاڤ دشێت د دوازدە مەهان دا بگریت وێنە بکەن؟',
          so: 'سەیرکردنی بەلەمەوانێکی بەتەمەن کاتێک یادەوەری لافاوەکانی لەناو لمی تەڕدا بە سەوڵێک دەکێشا، سیروانی گەیاندە ئیلهامێکی چاوەڕواننەکراو. بۆچی پارچە پێستێک ناچار بکەین درۆ بکات بە کێشانی تەنها یەک ڕێڕەو کاتێک چینە ڕوونەکان دەتوانن هەموو ڕێگا ئەگەرییەکان لە ماوەی دوازدە مانگدا تۆمار بکەن؟',
          km: 'Temaşekirina keştîvanekî kal dema ku bîranîna lehiyan di qûma şil de bi kolekekî xêz dikir, Sîrwan gihand kifşeke ji nişka ve. Çima em peleke çermî neçar bikin ku derewan bike bi xêzkirina tekane kanalekê dema ku qatên zelal dikarin hemî rêyên muhtemel ên ku av di dwanzdeh mehan de digire nîşan bidin?',
        },
      ],
    },
    {
      id: 'c2-ch3',
      number: 3,
      titleEn: 'A Palimpsest of Water and Time',
      titleKu: 'پەڕا چەندتەخ یا ئاڤ و دەمی',
      titleSo: 'پەڕەی فرەچینی ئاو و کات',
      titleKm: 'Nivîsa Qatqatî ya Av û Demê',
      image: ch3C2,
      paragraphs: [
        {
          id: 'c2-3-1',
          en: 'Returning to the capital before the winter solstice, he spent five months assembling a luminous cartographic palimpsest bound along a brass spine. Upon a heavy white base sheet showing permanent limestone ridges, he hinged four whisper-thin translucent vellum leaves tinted in pale cyan, cobalt, violet, and silver ink.',
          ku: 'ب زڤڕینا بۆ پایتەختی بەری چله‌یا زڤستانێ، ئەوێ پێنج مەهان پەڕەکا چەندتەخ یا گەش یا نەخشەسازیێ کۆم کر کو ب پشتا مسی هاتبوو گرێدان. ل سەر پەڕەکا سپی یا گران کو گرێن کەڤرێ کلسێ یێن هەردەمی نیشان ددان، وێ چار گەلاێن چەرمی یێن نیڤشەفاف یێن تەنک وەک هەناسێ ب مەرەکەبێ شینێ ڤەکری، کۆبالت، مۆر، و زیڤی پێڤە گرێدان.',
          so: 'پێش چله‌ی زستان گەڕایەوە پایتەخت و پێنج مانگی بە کۆکردنەوەی پەڕەیەکی فرەچینی ڕووناکی نەخشەسازی بەسەربرد کە بە بڕبڕەیەکی مس بەسترابووەوە. لەسەر پەڕەیەکی سپی ئەستوور کە تەپۆڵکە جێگیرەکانی بەردی کلسی نیشان دەدا، چوار پەڕەی نیمچە ڕوونی تەنکی بە مەرەکەبی شینی کاڵ، کۆباڵت، مۆر و زیوی پێوە بەستەوە.',
          km: 'Berî zivistanê vegeriya paytextê û pênc mehan nexşeyeke qatqatî ya ronî ya bi stûna misî girêdayî amade kir. Li ser pelê spî yê giran ê ku zinarên kilsê yên mayînde nîşan dida, wî çar pelên çermî yên nîvzelal ên zirav bi murekeba şîna vekirî, kobalt, mor û zîvîn pê ve girê dan.',
        },
        {
          id: 'c2-3-2',
          en: 'Lowered one at a time, each sheet disclosed a different season: snowmelt swell in violet, summer drought channels in silver, autumn meanders in cobalt, and the probable path of catastrophic century floods in dashed cerulean. Seen together, the overlaid layers stopped pretending that water obeyed borders; instead, they achieved rare verisimilitude.',
          ku: 'دەمێ ئێک ل دووڤ ئێکێ دهاتنە خوارێ، هەر گەلایەکێ وەرزەکێ جودا ئاشکرا دکر: بلندبوونا حەلیانا بەفرێ ب مۆر، جۆگەیێن هشکەسالیا هاڤینێ ب زیڤی، پێچێن پاییزێ ب کۆبالت، و ڕێڕەوێ گونجاو یێ لافاوێن مەزن یێن سەدسالان ب شینێ ئاسمانی یێ پچڕپچڕ. دەمێ پێکڤە دهاتنە دیتن، تەخێن سەرئێک ئێدی خۆ نەدخاپاند کو ئاڤ گوهداریا سنووران دکەت؛ ل شوونا وێ، گەهشتنە نێزیکبوونەکا دەگمەن ژ ڕاستیێ.',
          so: 'کاتێک یەک لە دوای یەک دەهێنرانە خوارەوە، هەر پەڕەیەک وەرزێکی جیاوازی ئاشکرا دەکرد: هەڵکشانی توانەوەی بەفر بە مۆر، جۆگەلەکانی وشکەساڵی هاوین بە زیوی، پێچەکانی پاییز بە کۆباڵت و ڕێڕەوی ئەگەری لافاوە سەدساڵەکان بە شینی پچڕپچڕ. کاتێک پێکەوە دەبینران، چینە سەریەکخراوەکان وازیان لەو خەیاڵە هێنا کە ئاو گوێڕایەڵی سنوورەکان دەبێت و گەیشتنە نزیکییەکی دەگمەن لە ڕاستی.',
          km: 'Dema ku yek li pey yekê dihatin daxistin, her pelekê demsaleke cuda eşkere dikir: bilindbûna helîna berfê bi mor, kanalên ziwabûna havînê bi zîvîn, zîvirên payîzê bi kobalt û rêya muhtemel a lehiyên sedsalî bi şîna qutkirî. Bi hev re hatin dîtin, qatên li ser hev dev ji wê xeyalê berdan ku av guh dide sînoran û gihîştin nêzîkbûneke kêmpeyda ya rastiyê.',
        },
        {
          id: 'c2-3-3',
          en: 'When the Chief Minister inspected the folio, his initial skepticism gave way to quiet astonishment as he turned the translucent leaves back and forth over the lamp. For the first time, granary builders could distinguish soil merely resting between floods from ground genuinely safe for permanent stone foundations.',
          ku: 'دەمێ وەزیرێ سەرەکی پەڕتوکا نەخشەیان پشکنی، گۆمانا وی یا دەستپێکێ جهێ خۆ دا سەرسورمانەکا بێدەنگ دەمێ گەلاێن نیڤشەفاف پێش و پاش ل سەر گلوپێ زڤڕاندین. بۆ جارا ئێکێ، ئاڤاکەرێن ئەنباری دشیا ئاخا کو تنێ د ناڤبەرا لافاوان دا ڕاوەستای ژ عەردێ ب ڕاستی پاراستی بۆ بناغێن بەری یێن هەردەمی جودا بکەن.',
          so: 'کاتێک وەزیری باڵا پەڕتووکە نەخشەکەی پشکنی، گومانە سەرەتاییەکەی گۆڕا بۆ سەرسامییەکی هێمن کاتێک پەڕە نیمچە ڕوونەکانی لەسەر گڵۆپەکە هەڵدەدایەوە. بۆ یەکەم جار، دروستکەرانی کۆگای دانەوێڵە دەیانتوانی ئەو خاکەی تەنها لە نێوان لافاوەکاندا ماوەتەوە لەو زەوییە جیا بکەنەوە کە بە ڕاستی بۆ بناغەی بەردینی هەمیشەیی سەلامەتە.',
          km: 'Dema Wezîrê Sereke pirtûka nexşeyan kontrol kir, gumanbariya wî ya destpêkê cihê xwe da heyranîyeke bêdeng gava ku pelên nîvzelal li ser çirayê zîvirandin. Cara yekem, avakerên embarên genim dikarîbûn axa ku tenê di navbera lehiyan de rawestaye ji erdê bi rastî ewle yê ji bo bingehên kevir ên mayînde cuda bikin.',
        },
      ],
    },
    {
      id: 'c2-ch4',
      number: 4,
      titleEn: 'The Art of Faithfully Mapping Motion',
      titleKu: 'هونەرێ نەخشەکێشانا بزاڤێ ب دلسۆزی',
      titleSo: 'هونەری نەخشەکێشانی جووڵە بە دڵسۆزییەوە',
      titleKm: 'Hunera Nexşekirina Tevgerê bi Dilsozî',
      paragraphs: [
        {
          id: 'c2-4-1',
          en: 'News of the layered river atlas spread rapidly beyond the ministry, prompting young scholars to gather in the vaulted hall to study how uncertainty itself could be rendered with elegance and rigor. Instead of hiding ambiguity behind thick black borders, Sirwan taught them to shade probability transparently so future eyes could judge risk for themselves.',
          ku: 'دەنگوباسێ ئەتڵەسێ چەندتەخێی یێ ڕووباران ب لەز ژ وەزارەتێ دەرکەفت، و وەلێ کر قوتابیێن گەنج د هۆلا کڤانەیی دا کۆم ببن دا فێر ببن کا چاوا نەدیاری بخۆ دشێت ب جوانی و هویربینی بهێتە وێنەکرن. ل شوونا ڤەشارتنا گۆمانێ ل پشت سنوورێن ڕەش یێن ستویر، سیروانی فێری وان کر کا چاوا ئەگەری ب شەفافی سێبەر بکەن دا چاڤێن پاشەڕۆژێ بخۆ مەترسیێ هەلسەنگینن.',
          so: 'هەواڵی ئەتلەسە فرەچینەکەی ڕووبارەکان بە خێرایی لە وەزارەت بڵاوبووەوە و بووە هۆی ئەوەی خوێندکارە گەنجەکان لە هۆڵە کەوانەییەکەدا کۆببنەوە بۆ فێربوونی چۆنیەتی نیشاندانی ناڕوونی بە شێوەیەکی قەشەنگ و ورد. لە بری شاردنەوەی گومان لە پشت سنوورە ڕەشە ئەستوورەکانەوە، سیروان فێری کردن چۆن ئەگەرەکان بە ڕوونی سێبەربەندی بکەن.',
          km: 'Nûçeya atlasa çeman a qatqatî bi lez li derveyî wezaretê belav bû û hişt ku xwendekarên ciwan di salona kevanî de kom bibin da ku fêr bibin ka nezelalî bi xwe çawa dikare bi xweşikî û hûrgulî were nîşandan. Li şûna veşartina gumanê li pişt sînorên reş ên stûr, Sîrwan ew hîn kirin ku îhtîmalan bi zelalî reng bikin.',
        },
        {
          id: 'c2-4-2',
          en: 'On his retirement afternoon, the Ministry offered to frame his earlier gold-leaf imperial charts on the main wall, yet Sirwan quietly pointed instead toward the well-thumbed vellum folio sitting open on the drafting table. A pristine monument flatters pride, he reflected, whereas an honest instrument spares villages from ruin.',
          ku: 'ل ئێڤارا خانەنشینبوونا وی، وەزارەتێ پێشنیاز کر نەخشەیێن وی یێن بەرێ یێن ب پەڕێن زێڕی د چوارچوڤە بگرن ل سەر دیوارێ سەرەکی، لێ سیروانی ب هێمنی ل شوونا وێ ئاماژە ب پەڕتوکا چەرمی یا گەلەک هاتیە بکارئینان کر یا ل سەر مێزا نەخشەکێشانێ ڤەکری. یادگارەکا بێ کێماسی شانازیێ مەزن دکەت، وێ د دلێ خۆ دا هزر کر، دەمێ ئامیرەکێ ڕاستگۆ گوندان ژ وێرانبوونێ دپارێزیت.',
          so: 'لە ئێوارەی خانەنشینبوونیدا، وەزارەت پێشنیاری کرد نەخشە کۆنە زێڕینەکانی لەسەر دیواری سەرەکی هەڵبواسرێن، بەڵام سیروان بە هێمنی ئاماژەی بۆ پەڕتووکە پێستە بەکارهێنراوەکە کرد کە لەسەر مێزی نەخشەکێشان کرابووەوە. یادگارییەکی نەجوڵاو شانازی گەورە دەکات، لە دڵی خۆیدا بیری کردەوە، لە کاتێکدا ئامێرێکی ڕاستگۆ گوندەکان لە وێرانبوون دەپارێزێت.',
          km: 'Di êvara teqawîdbûna wî de, wezaretê pêşniyar kir ku nexşeyên wî yên kevin ên bi zêr xemilandî li ser dîwarê sereke werin çarçovekirin, lê Sîrwan bi aramî îşaret da pirtûka çermî ya pir bikarhatî ya li ser maseya nexşekirinê vekirî. Bîrdariyeke bêkêmasî pesnê quretiyê dide, wî di dilê xwe de fikirî, lê amûreke rastgo gundan ji wêraniyê diparêze.',
        },
        {
          id: 'c2-4-3',
          en: 'Walking beside the embankment at dusk, watching the wide river turn violet beneath the first evening stars, he realized his life’s work had finally caught up with the water itself. Nothing enduring is ever truly finished; the truest map is always humble enough to leave room for the next flood.',
          ku: 'دەمێ ل بەر ئێڤاری ل تەنشت لێڤا ڕووباری دچوو و تەماشەی ڕووبارێ بەرفرەهـ دکر کو د بن ستێرێن ئێکێ یێن شەڤێ دا مۆر دبوو، وێ زانی کو کارێ ژیانا وی دویماهیێ ب ئاڤێ بخۆ گەهشت. چ تشتێ هەردەمی چ جاران ب ڕاستی تمام نابیت؛ ڕاستگۆترین نەخشە هەردەم هند یێ دلنزمە کو جهـ بۆ لافاوا پاشتر دهێلیت.',
          so: 'کاتێک لە کازیوەی ئێوارەدا بە تەنیشت لێواری ڕووبارەکەدا پیاسەی دەکرد و سەیری ڕووبارە پانەکەی دەکرد کە لە ژێر یەکەم ئەستێرەکانی شەودا ڕەنگی مۆر دەبوو، هەستی کرد کارە گرنگەکەی ژیانی لە کۆتاییدا گەیشتووەتە ئاستی ئاوەکە خۆی. هیچ شتێکی هەمیشەیی هەرگیز تەواو نابێت؛ ڕاستگۆترین نەخشە هەمیشە ئەوەندە خاکەڕایە کە جێگا بۆ لافاوی داهاتوو دەهێڵێتەوە.',
          km: 'Dema ku di êvarê de li kêleka qeraxê çem dimeşiya û li çemê fireh dinêrî ku di bin stêrkên yekem ên şevê de mor dibû, wî fêm kir ku karê jiyana wî dawiyê gihîşt asta avê bi xwe. Tu tiştê mayînde tu carî bi temamî naqede; nexşeya herî rastgo her tim ewqas dilnizm e ku cih ji bo lehiya bê dihêle.',
        },
      ],
    },
  ],
};
