import { LearningStory } from '../../types/vocab';
import coverB2 from '../../assets/images/story_b2_observatory_ridge_1797382032872.jpg';
import ch3B2 from '../../assets/images/story_b2_ch3_rescue_map_1797388125894.jpg';

export const b2Story: LearningStory = {
  id: 'story-b2',
  level: 'B2',
  titleEn: 'Signals Across the Observatory Ridge',
  titleKu: 'ئاماژە ل سەر گرێ ڕەسەدخانێ',
  titleSo: 'ئاماژەکان بەسەر تەپۆڵکەی ڕوانگەکەدا',
  titleKm: 'Sînyalên li Ser Zinarê Çavdêriyê',
  summaryEn:
    'During an unexpected autumn storm, junior meteorologist Nalin decodes faint radio messages from a stranded research team and coordinates a dawn rescue.',
  summaryKu:
    'د دەمێ باهۆزەکا پاییزی یا ژ نیشکەکێ ڤە دا، زانستڤانا کەشناسیێ یا گەنج نالین پەیامێن کێم یێن ڕادیۆیێ ژ تیمەکا ڤەکۆلینێ یا ئاسێمای شیفرە دکەت و ڕزگارکرنا بەرێ سپێدێ ڕێکدئێخیت.',
  summarySo:
    'لە کاتی زریانێکی پاییزی چاوەڕواننەکراودا، کەشناسی گەنج نالین پەیامە لاوازەکانی ڕادیۆ لە تیمێکی لێکۆڵینەوەی گیرخواردووەوە دەکاتەوە و ڕزگارکردنێکی بەرەبەیان ڕێکدەخات.',
  summaryKm:
    'Di dema bahozeke payîzê ya ji nişka ve de, meteorologa ciwan Nalîn peyamên qels ên radyoyê ji tîmeke lêkolînê ya asêmayî şîrove dike û rizgarkirina berbangê rêk dixe.',
  readingMinutes: 8,
  coverImage: coverB2,
  moralEn: 'Steady preparation turns quiet data into courage when lives depend on clarity.',
  moralKu: 'ئامادەکاریا هێمن داتایێن بێدەنگ دگۆڕیت بۆ وێرەکیێ دەمێ ژیان ب ڕوونیێ ڤە گرێدایی بیت.',
  moralSo: 'ئامادەکاری هێمنانە داتا بێدەنگەکان دەگۆڕێت بۆ بوێری کاتێک ژیان پشت بە ڕوونی دەبەستێت.',
  moralKm: 'Amadekariya aram daneyên bêdeng vediguherîne wêrekiyê gava jiyan girêdayî zelaliyê ye.',
  keyWords: [
    { word: 'altitude', phonetic: '/ˈæltɪtuːd/', meaningKu: 'بلنداهی', meaningSo: 'بەرزی', meaningKm: 'bilindahî' },
    { word: 'forecast', phonetic: '/ˈfɔːrkæst/', meaningKu: 'پێشبینی', meaningSo: 'پێشبینی', meaningKm: 'pêşbînî' },
    { word: 'signal', phonetic: '/ˈsɪɡnəl/', meaningKu: 'ئاماژە', meaningSo: 'ئاماژە', meaningKm: 'sînyal' },
    { word: 'reluctant', phonetic: '/rɪˈlʌktənt/', meaningKu: 'دوو دڵ', meaningSo: 'دڵنەوا', meaningKm: 'dudil' },
    { word: 'coordinate', phonetic: '/koʊˈɔːrdɪneɪt/', meaningKu: 'هەماهەنگیکرن', meaningSo: 'هاوئاهەنگیکردن', meaningKm: 'hevrêzkirin' },
    { word: 'visibility', phonetic: '/ˌvɪzəˈbɪləti/', meaningKu: 'دیتن', meaningSo: 'توانای بینین', meaningKm: 'dîtin' },
    { word: 'resilience', phonetic: '/rɪˈzɪliəns/', meaningKu: 'خۆڕاگری', meaningSo: 'خۆڕاگری', meaningKm: 'berxwedan' },
    { word: 'relieved', phonetic: '/rɪˈliːvd/', meaningKu: 'ئاسوودە', meaningSo: 'ئاسوودە', meaningKm: 'rihetbûyî' },
  ],
  chapters: [
    {
      id: 'b2-ch1',
      number: 1,
      titleEn: 'The Night Shift at Two Thousand Meters',
      titleKu: 'نۆبەداریا شەڤێ ل بلنداهیا دوو هزار مەتران',
      titleSo: 'نۆرەی شەوانە لە بەرزی دوو هەزار مەتردا',
      titleKm: 'Nobedariya Şevê li Du Hezar Metreyan',
      image: coverB2,
      paragraphs: [
        {
          id: 'b2-1-1',
          en: 'From the glass dome of the high observatory ridge, Nalin could usually trace the distant lights of three valleys beneath a sharp ribbon of stars. Tonight, however, dense purple clouds rolled across the mountain passes an hour earlier than the regional forecast had predicted, swallowing every landmark below in silver mist.',
          ku: 'ژ قوبەیا شووشەیی یا گرێ بلند یێ ڕەسەدخانێ، نالین ب گشتی دشیا ڕۆناهیێن دویر یێن سێ نهالان د بن شریتەکا تیژ یا ستێران دا ببینیت. لێ ئەڤ شەڤە، عەورێن موور یێن تژی ب سەر دەربەندێن چیایی دا گڤاشتن دەمژمێرەکێ زویتر ژ وێ یا پێشبینیا دەڤەرێ گۆتبوو، و هەمی نیشانێن ل خوارێ د ناڤ مژا زیڤی دا ڤەشارتن.',
          so: 'لە گومەزی شووشەیی تەپۆڵکە بەرزەکەی ڕوانگەوە، نالین بە شێوەیەکی ئاسایی دەیتوانی ڕووناکییە دوورەکانی سێ دۆڵ ببینێت لە ژێر هێڵێکی تیژی ئەستێرەکاندا. بەڵام ئەمشەو، هەورە مۆرە چڕەکان کاتژمێرێک پێشتر لەوەی پێشبینی ناوچەکە دیاری کردبوو بەسەر دۆڵەکانی چیادا تێپەڕین و هەموو نیشانەکانی خوارەوەیان لەناو تەمی زیویدا شاردەوە.',
          km: 'Ji qubeya camî ya zinarê çavdêriyê yê bilind, Nalîn bi gelemperî dikarîbû roniyên dûr ên sê geliyan di bin xeteke tûj a stêrkan de bibîne. Lê îşev, ewrên mor ên tîr saetekê zûtir ji pêşbîniya herêmî li ser derbendên çiyan geriyan û hemî nîşanên li jêrê di nav mijeke zîvîn de winda kirin.',
        },
        {
          id: 'b2-1-2',
          en: 'Inside the warm control room, wind sensors rattled steadily while blue monitors displayed dropping barometric pressure across the northern peaks. Nalin adjusted her headset, logged the sudden temperature shift, and noticed that a botanical team camping near Cedar Basin had not checked in since late afternoon.',
          ku: 'د ناڤ ژوورا کۆنتڕۆلێ یا گەرم دا، هەستەوەرێن بای ب بەردەوامی دلەرزین دەمێ شاشێن شین داکەفتنا پەستانا هەوایی ل سەر گۆپیتکێن باکوری نیشان ددان. نالینێ هێدفۆنا خۆ ڕێکخست، گۆڕینا ژ نیشکەکێ ڤە یا پلەیا گەرمێ تۆمار کر، و تێبینی کر کو تیمەکا ڕوەکناسیێ یا ل نێزیک حەوزا داربەڕوویان کەمپ دانای ژ ئێڤارا درەنگ وەرە پەیوەندی نەکریە.',
          so: 'لەناو ژووری کۆنتڕۆڵی گەرمدا، هەستەوەرەکانی با بە بەردەوامی دەلەرزین کاتێک شاشە شینەکان دابەزینی پەستانی هەوایان لەسەر لووتکەکانی باکوور پیشان دەدا. نالین بیستۆکەکەی ڕێکخست، گۆڕانکاری لەناکاوی پلەی گەرمای تۆمار کرد و تێبینی کرد کە تیمێکی ڕووەکناسی لە نزیک حەوزی سنەوبەرەکان لە ئێوارەوە پەیوەندییان نەکردووە.',
          km: 'Di hundirê odeya kontrolê ya germ de, hestewerên bayê bi domdarî dilerizîn dema ku ekranên şîn daketina pestoya hewayê li ser lûtkeyên bakur nîşan didan. Nalînê guhdaroka xwe rast kir, guhertina ji nişka ve ya germahiyê tomar kir û dît ku tîmeke botanîkê ya li nêzîkî Hewza Sedran ji êvarê ve têkilî nedaniye.',
        },
        {
          id: 'b2-1-3',
          en: 'Although protocol allowed her simply to wait until the automatic morning report, something in the sharp drop in wind visibility made her reluctant to close the logbook. She brewed a mug of dark tea, widened the emergency radio band, and began scanning the static for any weak signal.',
          ku: 'هەرچەندە ڕێکارێن فەرمی ڕێک ددا وێ ب سادەیی هەتا ڕاپۆرتا خۆکار یا سپێدێ چاڤەڕێ بکەت، تشتەکی د کێمبوونا تیژ یا دیتنێ ب سەدەما بای دا وەلێ کر ئەو یا دوو دڵ بیت دەفتەرا تۆماران بگریت. وێ کۆپەکێ چایا تاری چێکر، بازنەیا ڕادیۆیا تەنگاڤیان بەرفرەهـ کر، و دەست ب پشکنینا خشخشێ کر بۆ هەر ئاماژەیەکا لاواز.',
          so: 'هەرچەندە ڕێکارەکان ڕێگەیان پێ دەدا بە سادەیی تا ڕاپۆرتی خۆکاری بەیانی چاوەڕێ بکات، بەڵام شتێک لە دابەزینی خێرای توانای بینینی بادا وای لێ کرد دوودڵ بێت لە داخستنی دەفتەری تۆمارەکان. کوپێک چای ڕەشی دروست کرد، شەپۆلی ڕادیۆی فریاگوزاری فراوانتر کرد و دەستی کرد بە گەڕان لەناو خشەدا بۆ هەر ئاماژەیەکی لاواز.',
          km: 'Her çend rêbazan rê dida wê ku tenê heta rapora xweber a sibehê li benda bimîne jî, tiştekî di daketina tûj a dîtinê de ew dudil kir ku deftera tomarê bigire. Wê fîncanek çaya tarî amade kir, banda radyoya awarte fireh kir û li nav dengê bêserûber de li her sînyaleke qels geriya.',
        },
      ],
    },
    {
      id: 'b2-ch2',
      number: 2,
      titleEn: 'Fragments in the Static',
      titleKu: 'پارچەیێن پەیامێ د ناڤ خشخشا ڕادیۆیێ دا',
      titleSo: 'پارچە پەیامەکان لەناو خشەی ڕادیۆدا',
      titleKm: 'Parçeyên di Nav Dengê Radyoyê de',
      paragraphs: [
        {
          id: 'b2-2-1',
          en: 'Twenty minutes past midnight, a broken metallic click cut through the hiss on channel seven, followed by three short tones that repeated every fifteen seconds. Nalin leaned closer to the speakers, filtered out the low thunder interference, and recognized an emergency beacon pattern used by mountain surveyors.',
          ku: 'بیست خۆلەکان پشتی نیڤا شەڤێ، کرتەیەکا کانزایی یا پچڕپچڕ ب ناڤ خشخشا کەنالێ حەفتێ دا بڕی، و ل دووڤ دا سێ دەنگێن کورت هاتن کو هەر پازدە چرکان دووبارە دبوون. نالین نێزیکترێ بلندگۆیان بوو، دەنگێ نزم یێ برووسیان ژێ جودا کر، و شێوازێ چرایا تەنگاڤیێ یا کو پێوانەکارێن چیایی بکار دئینن نیاسی.',
          so: 'بیست خولەک پاش نیوەشەو، تەقەیەکی کانزایی پچڕپچڕ بەناو خشەی کەناڵی حەوتدا تێپەڕی و دواتر سێ دەنگی کورت هاتن کە هەر پانزە چرکە جارێک دووبارە دەبوونەوە. نالین لە بڵندگۆکان نزیکتر بووەوە، تێکەڵبوونی دەنگی هەورەتریشقەکانی پاک کردەوە و شێوازی ئاماژەی فریاگوزاری پێوانەکارانی شاخاوی ناسییەوە.',
          km: 'Bîst xulek piştî nîvê şevê, klikîneke metalî ya qutkirî dengê kanala heftan birî û pişt re sê dengên kurt hatin ku her panzdeh çirkeyan carekê dubare dibûn. Nalîn nêzîkî hoparloran bû, dengê birûskên nizm jê parzûn kir û şêweya îşareta awarte ya pîvanvanên çiyan nas kir.',
        },
        {
          id: 'b2-2-2',
          en: 'Soon a hoarse voice emerged between gusts of wind: “Observatory, this is Cedar Team. Rockfall blocked the lower track after heavy rain, and our battery is down to twelve percent.” Nalin pressed the transmit key calmly, reassured them that their voice was audible, and asked for their exact altitude reading.',
          ku: 'زوی دەنگەکێ گڕ د ناڤبەرا باهۆزێن بای دا دیار بوو: «ڕەسەدخانە، ئەڤە تیما داربەڕوویانە. کەڤتینا بەران پشتی بارانا گران ڕێکا خوارێ گرتیە، و پاتریێ مە داکەفتیە دوازدە ژ سەدێ». نالینێ ب هێمنی دوگمەیا پەیامهنارتنێ گڤاشت، ئەو دلنیا کرن کو دەنگێ وان دهێتە بهیستن، و داخوازا خویندنا دروست یا بلنداهیا وان کر.',
          so: 'بە زوویی دەنگێکی گڕ لە نێوان تەوژمەکانی بادا دەرکەوت: «ڕوانگە، ئەمە تیمی سنەوبەرە. داڕمانی بەرد ڕێگای خوارەوەی دوای بارانە بەخوڕەکە گرتووە و پاترییەکەمان دابەزیوە بۆ دوازدە لە سەدا». نالین بە هێمنی دوگمەی ناردنی داگرت، دڵنیای کردنەوە کە دەنگیان دەبیسترێت و داوای خوێندنەوەی وردی بەرزییەکەیانی کرد.',
          km: 'Di demeke kin de dengekî qelş di nav pêlên bayê de derket: «Çavdêrî, ev Tîma Sedran e. Kevirbarînê piştî barana dijwar rêya jêrîn girt û bataryaya me daket ji sedî dwanzdehan». Nalînê bi aramî bişkoka şandinê da, ew piştrast kirin ku dengê wan tê bihîstin û pîvana rast a bilindahiya wan xwest.',
        },
        {
          id: 'b2-2-3',
          en: 'Because the ridge interfered with direct valley communication, her station was the only point high enough to hear their handheld radio clearly. She instructed the hikers to turn off their screen lights, save their remaining charge, and wait for her check-in every half hour.',
          ku: 'چنکو گرێ بلند ڕێگری ل پەیوەندیا ڕاستەوخۆ دگەل نهالێ دکر، وێستگەها وێ ئێکانە جهێ هند بلند بوو کو ڕادیۆیا وان یا دەستی ب ڕوونی ببهیسیت. وێ فەرمان دا گەڕۆکان کو ڕۆناهیا شاشەیێن خۆ بڤەمرینن، بارگاویێ ماوی بپارێزن، و هەر نیڤ دەمژمێرێ چاڤەڕێی پەیوەندیا وێ بکەن.',
          so: 'چونکە تەپۆڵکەکە ڕێگری لە پەیوەندی ڕاستەوخۆ بە دۆڵەکەوە دەکرد، وێستگەکەی ئەو تاکە خاڵ بوو کە ئەوەندە بەرز بێت ڕادیۆ دەستییەکەیان بە ڕوونی ببیستێت. فەرمانی بە شاخەوانەکان کرد ڕووناکی شاشەکانیان بکوژێننەوە، وزەی ماوە بپارێزن و هەموو نیو کاتژمێرێک چاوەڕێی پەیوەندییەکەی بن.',
          km: 'Ji ber ku zinarê bilind rê li pêwendiya rasterast bi geliyê re digirt, îstasyona wê tekane xala ewqas bilind bû ku radyoya wan a destî bi zelalî bibihîze. Wê ji meşvanan re got ku roniyên ekranên xwe vemirînin, şarja mayî biparêzin û her nîv saetê li benda banga wê bin.',
        },
      ],
    },
    {
      id: 'b2-ch3',
      number: 3,
      titleEn: 'Charting the Safe Corridor',
      titleKu: 'نەخشەکێشانا ڕێڕەوێ پاراستی',
      titleSo: 'نەخشە کێشانی ڕێڕەوە سەلامەتەکە',
      titleKm: 'Xêzkirina Rêgeha Ewle',
      image: ch3B2,
      paragraphs: [
        {
          id: 'b2-3-1',
          en: 'Nalin immediately alerted the regional rescue coordinator in the town below and laid out two topographic maps under the bright blue desk lamp. Using recent wind measurements and drainage charts, she identified a sheltered eastern trail that avoided both the flooded stream and the unstable cliffside.',
          ku: 'نالینێ دەمێست هەماهەنگیکارێ ڕزگارکرنێ یێ دەڤەرێ ل باژێڕکێ خوارێ ئاگەهدار کر و دوو نەخشەیێن تۆپۆگرافی ل بن گلوپا مێزێ یا شین یا گەش دانان. ب بکارئینانا پێوانێن نوی یێن بای و نەخشێن ئاڤڕێژان، وێ ڕێچکەکا پاراستی یا ڕۆژهەلاتی دیار کر کو هەم ژ جۆگەلەیا لافاوگرتی و هەم ژ کەڤرێن نەجێگیر دویر دکەفت.',
          so: 'نالین دەستبەجێ هەماهەنگیکاری ڕزگارکردنی ناوچەکەی لە شارۆچکەکەی خوارەوە ئاگادار کردەوە و دوو نەخشەی تۆپۆگرافی لە ژێر گڵۆپە شینە گەشەکەی مێزەکەدا دانا. بە بەکارهێنانی پێوانە نوێیەکانی با و نەخشەی ئاوەڕۆکان، ڕێڕەوێکی پارێزراوی ڕۆژهەڵاتی دەستنیشان کرد کە هەم لە جۆگە لافاوگرتووەکە و هەم لە هەڵدێرە ناجێگیرەکە دوور بوو.',
          km: 'Nalînê tavilê hevrêzkarê rizgarkirinê yê herêmî li bajarokê jêrîn agahdar kir û du nexşeyên topografî di bin çiraya şîn a geş a maseyê de raxist. Bi karanîna pîvanên nû yên bayê û nexşeyên avrijan, wê rêyeke parastî ya rojhilatê destnîşan kir ku hem ji çemê lehîgirtî hem ji zinarê nelirê dûr bû.',
        },
        {
          id: 'b2-3-2',
          en: 'For three exhausting hours, she served as the vital link between the rescue vehicle creeping up the misty switchbacks and the team huddled inside their silver emergency shelter. Every time the storm shifted direction, she recalculated the wind speed and passed crisp, steady guidance through the headphones.',
          ku: 'بۆ ماوەیێ سێ دەمژمێرێن ماندویکەر، وێ وەک گرێدەرا ژیانی کار کر د ناڤبەرا ترۆمبێلا ڕزگارکرنێ یا کو ب هێدی د پێچێن مژاوی دا دچوو سەری و تیما د ناڤ پەناگەها خۆ یا زیڤی یا تەنگاڤیێ دا کۆمبوویی. هەر جارا باهۆزێ ئاراستە دگۆڕی، وێ لەزاتیا بای ژ نوی هەژمار دکر و ڕێنمایا ڕوون و جێگیر ب ڕێکا هێدفۆنێ دهنارت.',
          so: 'بۆ ماوەی سێ کاتژمێری ماندووکەر، ئەو وەک بەستەرە سەرەکییەکە کاری کرد لە نێوان ئۆتۆمبێلی ڕزگارکردن کە بە هێواشی لە پێچە تەماوییەکان سەردەکەوت و ئەو تیمەی لەناو پەناگە زیوییەکەی فریاگوزاریدا کۆببووەوە. هەر کاتێک زریانەکە ئاراستەی دەگۆڕی، خێرایی باکەی دەژماردەوە و ڕێنمایی ڕوون و جێگیری دەنارد.',
          km: 'Sê saetên westîner ew wekî girêdana jiyanî xebitî di navbera wesayîta rizgarkirinê ya ku bi hêdî di zîvirên mijawî re hildikişiya û tîma ku di stargeha xwe ya zîvîn a awarte de kom bûbû. Her carê ku bahozê araste diguherand, wê leza bayê ji nû ve hesab dikir û rêberiya zelal û sabît dişand.',
        },
        {
          id: 'b2-3-3',
          en: 'Watching the blinking GPS dot converge with Cedar Basin reminded her why patience and atmospheric science mattered far beyond charts on a screen. True resilience was not loudness or drama; it was staying attentive long after everyone else assumed the night would stay quiet.',
          ku: 'تەماشەکرنا خالا برەقبووی یا جی پی ئێسێ دەمێ بەرەڤ حەوزا داربەڕوویان دچوو ب بیرا وێ ئینا کو بۆچی بێهنفرەهی و زانستێ کەشناسیێ گەلەک ژ نەخشەیێن ل سەر شاشێ گرنگترن. خۆڕاگریا ڕاستەقینە دەنگبلندی یان نمایش نەبوو؛ بەلکو هشیاربوون و پابەندبوون بوو دەمێ هەمیان هزر دکر شەڤ دێ بێدەنگ مینیت.',
          so: 'سەیرکردنی خاڵە بریقەدارەکەی GPS کاتێک بەرەو حەوزی سنەوبەرەکان دەچوو بیری خستەوە کە بۆچی سەبرگرتن و زانستی کەشناسی زۆر لە نەخشەکانی سەر شاشە گرنگترن. خۆڕاگری ڕاستەقینە دەنگبەرزی نەبوو؛ بەڵکو ئاگاداربوونی بەردەوام بوو زۆر دوای ئەوەی هەمووان وایان دەزانی شەوەکە هەر بە بێدەنگی دەمێنێتەوە.',
          km: 'Temaşekirina xala çirûskî ya GPSê dema ku nêzîkî Hewza Sedran dibû anî bîra wê ku çima sebir û zanista atmosferê ji nexşeyên li ser ekranê pir girîngtir bûn. Berxwedana rastîn ne qêrîn bû; ew hişyarmana domdar bû piştî ku her kesî digot qey şev dê bêdeng bimîne.',
        },
      ],
    },
    {
      id: 'b2-ch4',
      number: 4,
      titleEn: 'First Light Over the Valley',
      titleKu: 'تیشکا ئێکێ ل سەر نهالێ',
      titleSo: 'یەکەم تیشک بەسەر دۆڵەکەدا',
      titleKm: 'Tîrêja Yekem li Ser Geliyê',
      paragraphs: [
        {
          id: 'b2-4-1',
          en: 'Just as violet dawn edged over the eastern peaks, the cloud ceiling lifted in one sweeping breath, revealing crisp white snow along the ridges. Minutes later, the rescue team confirmed on channel seven that all four botanists were safely inside the warm cabin with hot soup and blankets.',
          ku: 'ڕاست دەمێ سپێدەیا موور ل سەر گۆپیتکێن ڕۆژهەلاتی دیار بوویی، بانێ عەوران ب ئێک هەناسەیا بەرفرەهـ بلند بوو، و بەفرا سپی یا پاقژ ل سەر لێڤێن چیایان ئاشکرا کر. چەند خۆلەکان پاشتر، تیما ڕزگارکرنێ ل سەر کەنالێ حەفتێ پشتڕاست کر کو هەمی چار ڕوەکناس ب سەلامەتی د ناڤ کابینا گەرم دا نە دگەل شۆربایا گەرم و بەتانیان.',
          so: 'ڕێک کاتێک بەرەبەیانی مۆر بەسەر لووتکەکانی ڕۆژهەڵاتدا دەرکەوت، هەورەکان بە یەک جار بەرز بوونەوە و بەفری سپی و پاکژیان لەسەر لێوارەکان دەرخست. چەند خولەکێک دواتر، تیمی ڕزگارکردن لە کەناڵی حەوتەوە پشتڕاستی کردەوە کە هەر چوار ڕووەکناسەکە بە سەلامەتی لەناو کابینە گەرمەکەدان لەگەڵ شۆربای گەرم و بەتانی.',
          km: 'Tam dema ku berbangê mor li ser lûtkeyên rojhilat xuya kir, banê ewran bi carekê bilind bû û berfa spî ya zelal li ser zinarên çiyê eşkere kir. Çend xulekan şûnde, tîma rizgarkirinê li ser kanala heftan piştrast kir ku her çar botanîkzan bi ewlehî di hundirê kabîna germ de bi şorba germ û betaniyan re ne.',
        },
        {
          id: 'b2-4-2',
          en: 'When Nalin stepped outside onto the observation balcony, the air smelled sharply of wet pine and cold stone. Down along the winding eastern pass, two tiny red tail-lights curved toward the valley floor while purple shadows retreated into the gorges.',
          ku: 'دەمێ نالین دەرکەفتیە سەر بالكۆنا چاڤدێریێ، هەوای بێهنا تیژ یا دارسنۆبەرێن تەڕ و بەرا سار ددا. ل خوارێ ب درێژاهیا دەربەندێ پێچپێچ یێ ڕۆژهەلاتی، دوو گلوپێن سور یێن بچویک یێن پاشیا ترۆمبێلێ بەرەڤ بنێ نهالێ دزڤڕین دەمێ سیبەرێن موور د ناڤ دۆڵان دا پاشڤە دچوون.',
          so: 'کاتێک نالین هاتە دەرەوە بۆ سەر باڵکۆنی چاودێری، هەوا بۆنی تیژی سنەوبەری تەڕ و بەردی سار دەدا. لە خوارەوە بە درێژایی پێچەکانی دۆڵی ڕۆژهەڵات، دوو گڵۆپی سووری بچووکی ئۆتۆمبێل بەرەو ناوەندی دۆڵەکە دەسووڕانەوە کاتێک سێبەرە مۆرەکان بەرەو خەرەندەکان پاشەکشەیان دەکرد.',
          km: 'Gava Nalîn derket ser balkona çavdêriyê, hewa bêhna tûj a çamên şil û kevirên sar dida. Li jêrê li ser rêya zîvirî ya rojhilatê, du roniyên sor ên biçûk ên paşiya wesayîtê ber bi binê geliyê ve diçûn dema ku siyên mor vedikişiyan nav newalan.',
        },
        {
          id: 'b2-4-3',
          en: 'She felt deeply relieved yet unusually wakeful as the senior meteorologist arrived for the morning handover and read her detailed log with quiet admiration. Before walking down for breakfast, Nalin glanced once more at the clear blue horizon, grateful that every quiet instrument on the ridge had done its part.',
          ku: 'وێ هەست ب ئاسوودەهیا کویر دکر لێ ب شێوەیەکێ نەئاسایی یا هشیار بوو دەمێ کەشناسێ مەزن بۆ ڕادەستکرنا نۆبەداریا سپێدێ گەهشتی و دەفتەرا وێ یا هور ب ڕێزەکا بێدەنگ خویندی. بەرێ کو بۆ تێشتێ بچیتە خوارێ، نالینێ جارەکا دی تەماشەی ئاسۆیێ شین یێ ڕوون کر، ب سوپاسی کو هەمی ئامیرێن بێدەنگ ل سەر گری ئەرکێ خۆ ب جیهـ ئینابوو.',
          so: 'هەستی بە ئاسوودەییەکی قووڵ کرد لەگەڵ ئەوەی بە شێوەیەکی نائاسایی بەئاگا بوو کاتێک کەشناسە باڵاکە بۆ وەرگرتنی نۆرەی بەیانی گەیشت و تۆمارە وردەکەی ئەوی بە سەرسامییەکی هێمنەوە خوێندەوە. پێش ئەوەی بۆ نانی بەیانی بڕواتە خوارەوە، نالین جارێکی تر سەیری ئاسۆ شینە ڕوونەکەی کرد، سوپاسگوزار بوو کە هەموو ئامێرە بێدەنگەکان ئەرکی خۆیان جێبەجێ کردبوو.',
          km: 'Wê hest bi rihetiyeke kûr kir lê bi awayekî neasayî şiyar bû dema ku meteorologê bilind ji bo radestkirina nobedariya sibehê gihîşt û tomara wê ya hûrgulî bi heyranîyeke bêdeng xwend. Berî ku ji bo taştê dakeve xwarê, Nalînê careke din li asoya şîn a zelal nêrî, spasdar ku hemî amûrên bêdeng ên li ser zinarî erka xwe pêk anîbûn.',
        },
      ],
    },
  ],
};
