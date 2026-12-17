import { LearningStory } from '../../types/vocab';
import coverB1 from '../../assets/images/story_b1_library_key_1797382032735.jpg';
import ch3B1 from '../../assets/images/story_b1_ch3_secret_room_1797388126484.jpg';

export const b1Story: LearningStory = {
  id: 'story-b1',
  level: 'B1',
  titleEn: 'The Forgotten Library Key',
  titleKu: 'کلیلا پەرتووکخانا ژبیرکری',
  titleSo: 'کلیلە لەبیرکراوەکەی کتێبخانە',
  titleKm: 'Mifteya Pirtûkxaneya Jibîrkirî',
  summaryEn:
    'While organizing dusty shelves in a historic library, Karim discovers an old brass key inside a leather atlas and follows gentle clues to a hidden reading room.',
  summaryKu:
    'دەمێ کەریم پەرتووکخانەکا دیرۆکی ڕێکدئێخیت، کلیلا برۆنزی یا کەڤن د ناڤ ئەتڵەسەکێ کۆن دا دبینیت و ب شوین پێیێن نهێنی دگەهیتە ژوورەکا ڤەشارتی یا خواندنێ.',
  summarySo:
    'کاتێک کەریم ڕەفەکانی کتێبخانەیەکی مێژوویی ڕێکدەخات، کلیلێکی برۆنزی کۆن لە ناو ئەتڵەسێکی پێستدا دەدۆزێتەوە و بە شوێن نیشانەکاندا دەگاتە ژوورێکی نهێنی خوێندنەوە.',
  summaryKm:
    'Gava Kerîm refikên pirtûkxaneyeke dîrokî rêk dixe, di nav atlaseke çermîn a kevin de mifteyeke bronz dibîne û li dû şopan digihîje odeyeke veşartî ya xwendinê.',
  readingMinutes: 7,
  coverImage: coverB1,
  moralEn: 'Curiosity and respect for the past often unlock gifts meant for future learners.',
  moralKu: 'مەراق و ڕێزگرتن ل بۆریێ زۆر جاران دەرگەهێ دیاریێن مەزن بۆ فێرخوازێن پاشەڕۆژێ ڤەدکەت.',
  moralSo: 'کنجکاوی و ڕێزگرتن لە ڕابردوو زۆر جار دەرگای دیارییە گەورەکان بۆ فێرخوازانی داهاتوو دەکاتەوە.',
  moralKm: 'Meraq û rêzgirtina li rabirdûyê gelek caran deriyê diyariyên mezin ji bo fêrxwazên pêşerojê vedike.',
  keyWords: [
    { word: 'library', phonetic: '/ˈlaɪbreri/', meaningKu: 'پەرتووکخانە', meaningSo: 'کتێبخانە', meaningKm: 'pirtûkxane' },
    { word: 'brass', phonetic: '/bræs/', meaningKu: 'مس', meaningSo: 'برۆنز', meaningKm: 'bronz' },
    { word: 'atlas', phonetic: '/ˈætləs/', meaningKu: 'ئەتڵەس', meaningSo: 'ئەتڵەس', meaningKm: 'atlas' },
    { word: 'bookmark', phonetic: '/ˈbʊkmɑːrk/', meaningKu: 'نیشانەیا پەرتووکێ', meaningSo: 'نیشانەی کتێب', meaningKm: 'nîşana pirtûkê' },
    { word: 'spiral', phonetic: '/ˈspaɪrəl/', meaningKu: 'بادایی', meaningSo: 'پێچاوپێچ', meaningKm: 'badayî' },
    { word: 'clue', phonetic: '/kluː/', meaningKu: 'بەڵگە', meaningSo: 'سەرەداو', meaningKm: 'şop' },
    { word: 'journal', phonetic: '/ˈdʒɜːrnəl/', meaningKu: 'ڕۆژانەنامە', meaningSo: 'یاداشتنامە', meaningKm: 'rojnivîsk' },
    { word: 'wisdom', phonetic: '/ˈwɪzdəm/', meaningKu: 'زانیاری', meaningSo: 'دانایی', meaningKm: 'zanîn' },
  ],
  chapters: [
    {
      id: 'b1-ch1',
      number: 1,
      titleEn: 'Sunlight on the Atlas',
      titleKu: 'تیشکا ڕۆژێ ل سەر ئەتڵەسی',
      titleSo: 'تیشکی خۆر لەسەر ئەتڵەسەکە',
      titleKm: 'Tîrêjên Rojê li Ser Atlasê',
      image: coverB1,
      paragraphs: [
        {
          id: 'b1-1-1',
          en: 'Every afternoon after university classes, Karim volunteered at the oldest public library in the city. Tall arched windows let golden afternoon light fall across rows of dark oak bookshelves and quiet wooden tables. Most visitors came for modern textbooks, so the upper balcony remained peaceful and almost untouched.',
          ku: 'هەر ئێڤار پشتی وانێن زانکۆیێ، کەریم ب خۆبەخشی ل کەڤنترین پەرتووکخانا گشتی یا باژێڕی کار دکر. پەنجەرێن بلند یێن کێڤانی ڕێک ددا ڕۆناهیا زێڕین یا ئێڤاری ل سەر ڕیزێن پەرتووکان و مێزێن داری یێن بێدەنگ بکەڤیت. پتریا سەرەدەران بۆ پەرتووکێن سەردەم دهاتن، لەوما قاتێ سەری یێ ئارام و نەلڤیای مابوو.',
          so: 'هەموو ئێوارەیەک دوای وانەکانی زانکۆ، کەریم بە خۆبەخشی لە کۆنترین کتێبخانەی گشتی شاردا کاری دەکرد. پەنجەرە کەوانەییە بەرزەکان ڕێگەیان دەدا ڕووناکی زێڕینی ئێوارە بەسەر ڕیزە ڕەفەی کتێبەکان و مێزە بێدەنگەکاندا بڕژێت. زۆربەی سەردانیکەران بۆ کتێبی نوێ دەهاتن، بۆیە نهۆمی سەرەوە ئارام و دەستلێنەدراو مابووەوە.',
          km: 'Her êvar piştî dersên zanîngehê, Kerîm bi xwebexşî li kevintirîn pirtûkxaneya giştî ya bajêr dixebitî. Pencereyên bilind ên kevanî dihîştin ronahiya zêrîn a êvarê li ser rêzên refikan û maseyên bêdeng bikeve. Piraniya serdêran ji bo pirtûkên nûjen dihatin, lewra qata jorîn aram û bêdestlêdan mabû.',
        },
        {
          id: 'b1-1-2',
          en: 'One Tuesday, the head librarian asked Karim to sort a collection of donated geography books on the top shelf. While lifting a heavy leather-bound world atlas from 1954, something metallic slid out from between the thick pages and landed softly on the desk. Karim picked it up carefully: it was an ornate brass key tied with a faded purple ribbon.',
          ku: 'ڕۆژەکا سێشەمبی، سەرپەرشتیارێ پەرتووکخانێ ژ کەریمی خواست کۆمەکا پەرتووکێن جۆگرافی یێن دیاریکری ل ڕەفەیا سەری ڕێکبێخیت. دەمێ ئەتڵەسەکێ جیهانێ یێ گران ژ سالا ١٩٥٤ ڕاکری، تشتەکێ کانزایی ژ ناڤ بەرپەڕێن ستویر هاتە دەرێ و ل سەر مێزێ کەفت. کەریمی ب هشیاری ڕاکر: کلیلا برۆنزی یا نەخشاندی ب شەریتەکا موور یا ڕەنگچوویی ڤە گرێدای بوو.',
          so: 'ڕۆژێکی سێشەممە، بەڕێوەبەری کتێبخانەکە داوای لە کەریم کرد کۆمەڵێک کتێبی جوگرافیای بەخشراو لە ڕەفەی سەرەوە ڕێکبخات. کاتێک ئەتڵەسێکی قورسی جیهانی ساڵی ١٩٥٤ی هەڵگرت، شتێکی کانزایی لە نێوان لاپەڕە ئەستوورەکانەوە خزا و کەوتە سەر مێزەکە. کەریم بە وریاییەوە هەڵیگرتەوە: کلیلێکی برۆنزی نەخشێنراو بوو کە بە قردێلەیەکی مۆری کاڵ بەسترابووەوە.',
          km: 'Roja sêşemê, berpirsê pirtûkxaneyê ji Kerîm xwest ku komek pirtûkên erdnîgariyê yên diyarkirî li refika jorîn rêk bixe. Gava atlaseke giran a cîhanê ya sala 1954an rakir, tiştekî metalî ji nav rûpelên stûr şemitî û ket ser maseyê. Kerîm bi baldarî ew rakir: mifteyeke bronz a nexşandî bû ku bi şerîteke mor a rengçûyî ve girêdayî bû.',
        },
        {
          id: 'b1-1-3',
          en: 'Inside the cover of the atlas, pressed gently beside an illustrated map of blue oceans, lay a handwritten bookmark. The ink was slightly faded, yet the neat English words were still easy to read: “Where silence keeps the blue banner high, turn toward the clock that stopped at five.” Karim felt his heart beat faster—he loved solving mysteries.',
          ku: 'د ناڤ بەرگێ ئەتڵەسێ دا، ل تەنشت نەخشەیێ زەریایێن شین، نیشانەکا پەرتووکێ یا ب دەست نڤیسی هەبوو. حوبرا وێ پیچەکێ کاڵ ببوو، لێ پەیڤێن ئینگلیزی یێن ڕێکوپێک هێشتا ب ساناهی دهاتنە خواندن: «ل جهێ کو بێدەنگی ئالایێ شین بلند ڕادگریت، بەرێ خۆ بدە دەمژمێرا کو ل پێنجێ ڕاوەستای». دلێ کەریمی ب لەز لێدا—ئەو گەلەک حەز ژ چێکرنا نهێنیان دکر.',
          so: 'لە ناو بەرگی ئەتڵەسەکەدا، لە تەنیشت نەخشەی زەریا شینەکان، نیشانەیەکی کتێب هەبوو کە بە دەست نووسرابوو. مەرەکەبەکەی کەمێک کاڵ ببووەوە، بەڵام وشە ئینگلیزییە ڕێکوپێکەکان هێشتا بە ئاسانی دەخوێنرانەوە: «لەو شوێنەی بێدەنگی ئاڵا شینەکە بە بەرزی ڕادەگرێت، ڕوو بکەرە ئەو کاتژمێرەی لە پێنجدا وەستاوە». دڵی کەریم خێراتر لێی دا—ئەو زۆر حەزی لە کردنەوەی مەتەڵ بوو.',
          km: 'Di hundirê bergê atlasê de, li kêleka nexşeya okyanûsên şîn, nîşaneke pirtûkê hebû ku bi dest hatibû nivîsandin. Hibirê wê hinekî çilmisî bû, lê peyvên Îngilîzî yên rêkûpêk hê jî bi hêsanî dihatin xwendin: «Li cihê ku bêdengî alaya şîn bilind dihêle, bizivire ber bi saeta ku li pêncan sekinî ye». Dilê Kerîm zûtir lê da—wî pir hez ji çareserkirina sîran dikir.',
        },
      ],
    },
    {
      id: 'b1-ch2',
      number: 2,
      titleEn: 'Following the Clues',
      titleKu: 'ل دویڤ سەرەداوان',
      titleSo: 'بە شوێن سەرەداوەکاندا',
      titleKm: 'Li Dû Şopan',
      paragraphs: [
        {
          id: 'b1-2-1',
          en: 'Karim looked up toward the high wooden ceiling above the main reading hall. Hanging peacefully near the spiral staircase was a tall royal blue banner embroidered with golden stars. He climbed the winding iron steps slowly, listening to the quiet echo of his footsteps across the hall.',
          ku: 'کەریمی بەرێ خۆ دا بنبانێ داری یێ بلند ل سەر هۆلا خواندنێ یا سەرەکی. ل نێزیک پلیکانا بادایی ئالایەکێ شین یێ شاهانە ب ستێرێن زێڕین هەلاویستی بوو. ئەو ب هێدی ب پلیکانێن ئاسنی یێن بادایی سەرکەفت و گوهداریا دەنگڤەدانا پێنگاڤێن خۆ د هۆلێ دا دکر.',
          so: 'کەریم سەیری بنمیچە دارینە بەرزەکەی سەر هۆڵی سەرەکی خوێندنەوەی کرد. لە نزیک پلیکانە پێچاوپێچەکەدا ئاڵایەکی شینی شاهانە هەڵواسرابوو کە بە ئەستێرەی زێڕین نەخشێنرابوو. ئەو بە هێواشی بە پلیکانە ئاسنینەکاندا سەرکەوت و گوێی لە دەنگدانەوەی هێمنی هەنگاوەکانی بوو.',
          km: 'Kerîm li banê darîn ê bilind ê li ser hola xwendinê ya sereke nihêrî. Li nêzîkî pêpelûka badayî alayeke şîn a şahane ya bi stêrkên zêrîn hatibû daliqandin. Ew hêdî bi pêpelûkên hesinî yên badayî re hilkişiya û guh da dengvedana nerm a gavên xwe.',
        },
        {
          id: 'b1-2-2',
          en: 'At the end of the upper gallery stood a grandfather clock made of dark walnut wood. Just as the bookmark promised, its golden hands stood perfectly still at five o’clock. Karim examined the oak wall beside the clock and noticed a tiny keyhole hidden behind a framed watercolor painting of mountains.',
          ku: 'ل دوماهیا قاتێ سەری، دەمژمێرەکا کەڤن یا داری یا گویزێ ڕاوەستابوو. ڕێک وەک نیشانەیا پەرتووکێ گۆتی، دەرزیێن وێ یێن زێڕین ل دەمژمێر پێنجێ ڕاوەستابوون. کەریمی ل دیوارێ داری یێ تەنشت دەمژمێرێ گەڕیا و کونەکا بچویک یا کلیلێ ل پشت وێنەیەکێ چیایان دیت.',
          so: 'لە کۆتایی نهۆمە سەرەوەکەدا، کاتژمێرێکی کۆنی داری گوێز وەستابوو. ڕێک وەک نیشانەی کتێبەکە باسی کردبوو، میلە زێڕینەکانی لە کاتژمێر پێنجدا وەستابوون. کەریم پشکنینی بۆ دیوارە دارینەکەی تەنیشت کاتژمێرەکە کرد و کونە کلیلێکی بچووکی لە پشت تابلۆیەکی شاخەکانەوە دۆزییەوە.',
          km: 'Li dawiya qata jorîn, saeteke kevin a dara gûzê rawestiyabû. Tam wek ku nîşana pirtûkê gotibû, milên wê yên zêrîn li saet pêncan sekinî bûn. Kerîm li dîwarê darîn ê kêleka saetê nihêrî û qulikeke biçûk a mifteyê li pişt tabloyeke çiyayan dît.',
        },
        {
          id: 'b1-2-3',
          en: 'He paused for a moment and called the head librarian, Mrs. Nadia, to make sure he had permission to open it. Mrs. Nadia arrived with a surprised smile, saying she had worked there for fifteen years and never seen behind that frame. Together, they gently lifted the painting off its hook.',
          ku: 'ئەو دەمەکێ ڕاوەستا و گازیا سەرپەرشتیارا پەرتووکخانێ خاتوون نادییا کر دا کو ژ وێ مۆلەتێ وەربگریت. خاتوون نادییا ب گرنژینەکا سەرسۆرمان هات و گۆت کو پازدە سالە ل ڤێرێ کار دکەت و چو جاران پشت وێ چوارچووڤێ نەدیتیە. پێکڤە ب هێمنی وێنە ژ بسمرێ وی ئینایە خوارێ.',
          so: 'ئەو کەمێک وەستا و بانگی بەڕێوەبەری کتێبخانە خاتوو نادیای کرد تا مۆڵەتی کردنەوەی وەربگرێت. خاتوو نادیا بە زەردەخەنەیەکی سەرسامەوە هات و وتی پازدە ساڵە لێرە کار دەکات و هەرگیز پشتی ئەو چوارچێوەیەی نەبینیوە. پێکەوە بە هێواشی تابلۆکەیان لابرد.',
          km: 'Ew demekê sekinî û gazî berpirsa pirtûkxaneyê Xanim Nadiyayê kir da ku destûra vekirinê bistîne. Xanim Nadiya bi kenekî matmayî hat û got ku panzdeh sal e li vir dixebite û qet piştî wî çarçoveyî nedîtiye. Bi hev re bi nermî tablo ji cihê wê rakirin.',
        },
      ],
    },
    {
      id: 'b1-ch3',
      number: 3,
      titleEn: 'Behind the Hidden Door',
      titleKu: 'ل پشت دەرگەهێ ڤەشارتی',
      titleSo: 'لە پشت دەرگا نهێنییەکەوە',
      titleKm: 'Li Pişt Deriyê Veşartî',
      image: ch3B1,
      paragraphs: [
        {
          id: 'b1-3-1',
          en: 'Karim inserted the brass key and turned it slowly to the right. With a soft metallic click, a narrow paneled wooden door swung inward, revealing a cozy circular room bathed in cool evening light. Dust danced peacefully in the air like tiny silver sparks.',
          ku: 'کەریمی کلیلا برۆنزی کرە د ناڤ قوفلێ دا و ب هێدی بەرەڤ ڕاستێ زڤڕاند. ب دەنگەکێ نەرم یێ کانزایی، دەرگەهەکێ داری یێ تەنگ بەرەڤ ناڤ دا ڤەبوو و ژوورەکا گرۆڤر یا گەرم د ناڤ ڕۆناهیا ئێڤارێ دا دیاربوو. تۆز ب ئارامی د ناڤ هەوای دا وەک چریسکێن زیڤی سەما دکر.',
          so: 'کەریم کلیلە برۆنزییەکەی خستە ناو قوفڵەکە و بە هێواشی بەرەو ڕاست سووڕاندی. بە دەنگێکی نەرم، دەرگایەکی دارینی باریک بەرەو ژوورەوە کرایەوە و ژوورێکی بازنەیی گەرم و خۆش لە ڕووناکی ئێوارەدا دەرکەوت. تۆز بە هێمنی لە هەوادا وەک پڕیشکی زیو دەجووڵایەوە.',
          km: 'Kerîm mifteya bronz xist qulê û hêdî ber bi rastê ve zivirand. Bi dengekî nerm ê metalî deriyekî darîn ê teng ber bi hundir ve vebû û odeyeke gilover a xweş di ronahiya êvarê de xuya bû. Toz bi aramî di hewayê de wek pêtên zîvîn direqisî.',
        },
        {
          id: 'b1-3-2',
          en: 'Inside stood a deep velvet purple armchair, a neat round reading table, and shelves lined with hand-illustrated notebooks and bilingual dictionaries. Every book had careful notes written in the margins in clean blue ink. On the center of the table lay a leather-bound journal addressed “To Whoever Loves Learning.”',
          ku: 'د ناڤ ژوورێ دا کورسیەکا موور یا نەرم، مێزەکا خواندنێ یا گرۆڤر، و ڕەفێن پڕ ژ دەفتەرێن وێنەدار و فەرهەنگێن دوو زمانی هەبوون. ل سەر هەر پەرتووکەکێ تێبینیێن ب هشیاری ب حوبرا شین هاتبوونە نڤیسین. ل سەر مێزێ ڕۆژانەنامەکا چەرمی هەبوو ل سەر نڤیسی بوو «بۆ هەر کەسێ حەز ژ فێربوونێ دکەت».',
          so: 'لە ژوورەوە کورسییەکی مەخمەلی مۆری قووڵ، مێزێکی خوێندنەوەی خڕ و ڕەفەی پڕ لە دەفتەری وێنەدار و فەرهەنگی دووزمانە هەبوون. لە پەراوێزی هەر کتێبێکدا تێبینی ورد بە مەرەکەبی شین نووسرابوو. لە ناوەڕاستی مێزەکەدا یاداشتنامەیەکی پێست هەبوو کە لەسەری نووسرابوو «بۆ هەر کەسێک خۆشەویستی فێربوونی هەیە».',
          km: 'Di hundir de kursiyeke qedîfe ya mor a kûr, maseyeke gilover a xwendinê û refikên tijî lênûskên wênekirî û ferhengên duzimanî hebûn. Li kêleka her pirtûkekê têbînîyên hûr bi hibira şîn hatibûn nivîsandin. Li ser maseyê rojnivîskeke çermîn hebû ku li ser wê hatibû nivîsandin «Ji bo her kesê ku ji fêrbûnê hez dike».',
        },
        {
          id: 'b1-3-3',
          en: 'Karim opened the journal carefully and read the first page aloud to Mrs. Nadia. It belonged to Professor Aram, a retired teacher who had created a quiet study sanctuary forty years earlier for students who needed a calm place to read English and Kurdish literature. He had locked the door before moving away, hoping an inquisitive student would one day rediscover it.',
          ku: 'کەریمی ڕۆژانەنامە ب هشیاری ڤەکر و بەرپەڕێ ئێکێ ب دەنگێ بلند بۆ خاتوون نادییا خواند. ئەو هی مامۆستا ئارامی بوو، مامۆستایەکێ خانەنشین کو چل سالان بەرێ ئەڤ پەناگەها بێدەنگ بۆ قوتابیان دروست کربوو دا ئەدەبیاتا ئینگلیزی و کوردی بخوینن. وی دەرگەهـ قوفل کربوو ب هیڤیا کو قوتابیەکێ مەراقدار ڕۆژەکێ ژ نوو ڤە ببینیت.',
          so: 'کەریم بە وریاییەوە یاداشتنامەکەی کردەوە و لاپەڕەی یەکەمی بە دەنگی بەرز بۆ خاتوو نادیا خوێندەوە. هی پرۆفیسۆر ئارام بوو، مامۆستایەکی خانەنشین کە چل ساڵ پێشتر ئەم ژوورە ئارامەی دروست کردبوو بۆ خوێندکاران تا ئەدەبی ئینگلیزی و کوردی بخوێننەوە. ئەو دەرگاکەی داخستبوو بە هیوای ئەوەی ڕۆژێک خوێندکارێکی کنجکاو بیدۆزێتەوە.',
          km: 'Kerîm bi baldarî rojnivîsk vekir û rûpela yekem bi dengê bilind ji bo Xanim Nadiyayê xwend. Ew ya Profesor Aram bû, mamosteyekî teqawitbûyî ku çil sal berê ev odeya aram ji bo xwendekaran çêkiribû da ku wêjeya Îngilîzî û Kurdî bixwînin. Wî derî kilît kiribû bi hêviya ku rojekê xwendekarekî meraqdar ji nû ve bibîne.',
        },
      ],
    },
    {
      id: 'b1-ch4',
      number: 4,
      titleEn: 'Opening the Room for Everyone',
      titleKu: 'ڤەکرنا ژوورێ بۆ هەمیان',
      titleSo: 'کردنەوەی ژوورەکە بۆ هەمووان',
      titleKm: 'Vekirina Odeyê ji Bo Herkesî',
      paragraphs: [
        {
          id: 'b1-4-1',
          en: 'That evening, Mrs. Nadia and Karim carefully cleaned the wooden table and opened the small arched window to let fresh air flow inside. They decided the secret room should never remain locked again. Instead, it would become the library’s special “Bilingual Reading Corner” for anyone eager to learn.',
          ku: 'وێ ئێڤارێ، خاتوون نادییا و کەریمی مێزا داری ب هشیاری پاقژ کر و پەنجەرا بچویک یا کێڤانی ڤەکر دا هەوایێ تەڕ بهێتە ژوورێ. وان بڕیار دا کو ئەڤ ژوورە چو جاران دی قوفل نەمینیت. دێ بیتە «کۆژیا خواندنا دووزمانی» یا تایبەت بۆ هەر کەسێ حەزا فێربوونێ هەبیت.',
          so: 'ئەو ئێوارەیە خاتوو نادیا و کەریم مێزە دارینەکەیان بە وریاییەوە پاک کردەوە و پەنجەرە بچووکەکەیان کردەوە تا هەوای تازە بێتە ژوورەوە. بڕیاریان دا کە ژوورە نهێنییەکە هەرگیز جارێکی تر دانەخرێت و ببێتە «گۆشەی خوێندنەوەی دووزمانە» بۆ هەر کەسێک حەزی لە فێربوون بێت.',
          km: 'Wê êvarê Xanim Nadiya û Kerîm maseya darîn bi baldarî paqij kirin û pencereya biçûk vekirin da ku hewayê teze bikeve hundir. Wan biryar da ku odeya veşartî êdî qet kilîtkirî nemîne û bibe «Goşeya Xwendina Duzimanî» ya taybet ji bo her kesê ku dixwaze fêr bibe.',
        },
        {
          id: 'b1-4-2',
          en: 'By the following week, local students began gathering around Professor Aram’s round table to practice English reading, share handwritten notes, and help younger pupils translate difficult words. The brass key stayed safely inside a glass display case beside the entrance, reminding everyone of how a single atlas had sparked a whole community.',
          ku: 'حەفتیا پاشتر، قوتابیێن باژێڕی ل دۆر مێزا مامۆستا ئارامی کۆم بوون دا کو ڕاهێنانا خواندنا ئینگلیزی بکەن و هاریکاریا قوتابیێن بچویکتر بکەن بۆ وەرگێڕانا پەیڤێن ب زەحمەت. کلیلا برۆنزی د ناڤ صندوقەکا شوشە دا ل بەر دەرگەهی هاتە دانان دا هەمیان بێخیتە بیر کا چاوا ئێک ئەتڵەس بوو سەدەما پێگەهاندنا جڤاکەکێ.',
          so: 'تا هەفتەی دواتر، خوێندکارانی ناوچەکە لە دەوری مێزە خڕەکەی پرۆفیسۆر ئارام کۆبوونەوە بۆ ڕاهێنانی خوێندنەوەی ئینگلیزی و یارمەتیدانی قوتابییە بچووکترەکان لە وەرگێڕانی وشە سەختەکاندا. کلیلە برۆنزییەکە لە ناو شووشەیەکدا لە تەنیشت دەروازەکە دانرا تا هەمووان بیر بخاتەوە کە چۆن یەک ئەتڵەس هەموو کۆمەڵگاکەی بەیەکەوە بەستەوە.',
          km: 'Heta hefteya din, xwendekarên bajêr li dora maseya Profesor Aram kom bûn da ku xwendina Îngilîzî bixebitînin û alîkariya şagirtên biçûktir bikin di wergerandina peyvên dijwar de. Mifteya bronz di nav şûşeyekê de li ber dergehê hate danîn ku her kesî bi bîr bîne ka çawa atlasekê civatek zindî kir.',
        },
        {
          id: 'b1-4-3',
          en: 'Whenever Karim sits in the purple armchair and watches students reading peacefully in the sunlight, he remembers the faded words on the bookmark. True treasures are never meant to stay hidden behind locked doors; they shine brightest when shared freely with others.',
          ku: 'هەر دەمێ کەریم د ناڤ کورسیێ موور دا دڕوینیت و تەماشەی قوتابیان دکەت دەمێ د بەر تیشکا ڕۆژێ دا ب ئارامی دخوینن، پەیڤێن سەر نیشانێ دئینیتە بیرا خۆ. گەنجینەیێن ڕاستەقینە چو جاران بۆ هندێ نینن ل پشت دەرگەهێن قوفلکری بهێنە ڤەشارتن؛ دەمێ ب ئازادی دگەل یێن دی دهێنە دابەشکرن پتر ژ هەر دەمی دبرەقن.',
          so: 'هەر کاتێک کەریم لەسەر کورسییە مۆرەکە دادەنیشێت و سەیری خوێندکاران دەکات کە بە ئارامی لەبەر خۆردا دەخوێننەوە، وشە کاڵبووەکانی سەر نیشانەکە دێنێتەوە یادی. گەنجینە ڕاستەقینەکان هەرگیز بۆ شاردنەوە لە پشت دەرگای داخراو نین؛ ئەوان کاتێک بە ئازادی لەگەڵ کەسانی تردا بەش دەکرێن گەشتر دەدرەوشێنەوە.',
          km: 'Her gava Kerîm li ser kursiya mor rûdine û temaşeyî xwendekaran dike dema ku di bin tava rojê de bi aramî dixwînin, ew peyvên li ser nîşanê tîne bîra xwe. Gencîneyên rastîn qet ji bo veşartina li pişt deriyên kilîtkirî nînin; ew herî zêde dibiriqin gava bi serbestî bi yên din re têne parvekirin.',
        },
      ],
    },
  ],
};
