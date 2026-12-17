import { LearningStory } from '../../types/vocab';
import coverA1 from '../../assets/images/story_a1_morning_market_1797382031680.jpg';
import ch3A1 from '../../assets/images/story_a1_ch3_fruit_stall_1797388124229.jpg';

export const a1Story: LearningStory = {
  id: 'story-a1',
  level: 'A1',
  titleEn: 'A Morning in the Old Market',
  titleKu: 'سپێدەیەک ل بازاڕێ کەڤن',
  titleSo: 'بەیانییەک لە بازاڕە کۆنەکە',
  titleKm: 'Sibehêyek li Bazara Kevin',
  summaryEn:
    'Dara and his little sister Lana walk through the sunny morning market, buy fresh bread and sweet apples, and help a kind visitor.',
  summaryKu:
    'دارا و خویشكا خۆ یا بچویک لانا سپێدێ دچنە بازاڕێ ب ڕۆناهی، نانێ گەرم و سێڤێن شرین دکڕن، و هاریکاریا گەشتیارەکی دکەن.',
  summarySo:
    'دارا و خوشکە بچووکەکەی لانا بەیانی دەچنە بازاڕە ڕووناکەکە، نانی گەرم و سێوی شیرین دەکڕن و یارمەتی گەشتیارێکی میهرەبان دەدەن.',
  summaryKm:
    'Dara û xwişka xwe ya biçûk Lana sibehê diçin bazara ronî, nanê germ û sêvên şîrîn dikirin û alîkariya geştiyarekî dikin.',
  readingMinutes: 5,
  coverImage: coverA1,
  moralEn: 'Small kindnesses make an ordinary morning bright for everyone.',
  moralKu: 'باشی و هاریکاریا بچویک سپێدەکا ئاسایی بۆ هەمی کەسان گەش دکەت.',
  moralSo: 'چاکە و یارمەتی بچووک بەیانییەکی ئاسایی بۆ هەمووان ڕووناک دەکاتەوە.',
  moralKm: 'Qencî û alîkariya biçûk sibehêyeke asayî ji bo herkesî geş dike.',
  keyWords: [
    { word: 'morning', phonetic: '/ˈmɔːrnɪŋ/', meaningKu: 'سپێدە', meaningSo: 'بەیانی', meaningKm: 'sibeh' },
    { word: 'market', phonetic: '/ˈmɑːrkɪt/', meaningKu: 'بازاڕ', meaningSo: 'بازاڕ', meaningKm: 'bazar' },
    { word: 'bread', phonetic: '/bred/', meaningKu: 'نان', meaningSo: 'نان', meaningKm: 'nan' },
    { word: 'sweet', phonetic: '/swiːt/', meaningKu: 'شرین', meaningSo: 'شیرین', meaningKm: 'şîrîn' },
    { word: 'smile', phonetic: '/smaɪl/', meaningKu: 'گرنژین', meaningSo: 'پێکەنین', meaningKm: 'kenîn' },
    { word: 'map', phonetic: '/mæp/', meaningKu: 'نەخشە', meaningSo: 'نەخشە', meaningKm: 'nexşe' },
    { word: 'happy', phonetic: '/ˈhæpi/', meaningKu: 'دلخۆش', meaningSo: 'دڵخۆش', meaningKm: 'dilxweş' },
    { word: 'home', phonetic: '/hoʊm/', meaningKu: 'مال', meaningSo: 'ماڵ', meaningKm: 'mal' },
  ],
  chapters: [
    {
      id: 'a1-ch1',
      number: 1,
      titleEn: 'Waking Up Early',
      titleKu: 'ژ خەو ڕابوونا ب لەز',
      titleSo: 'زوو لە خەو هەستان',
      titleKm: 'Zû Ji Xewê Rabûn',
      image: coverA1,
      paragraphs: [
        {
          id: 'a1-1-1',
          en: 'The sun comes up over the old stone walls at seven o’clock. Dara opens his blue window and feels the cool morning air on his face. Today is Friday, and the streets below his house are already awake and full of life.',
          ku: 'ل دەمژمێر حەفتێ سپێدێ، ڕۆژ ل سەر دیوارێن کەڤن یێن بەری دهێتە خوارێ. دارا پەنجەرا خۆ یا شین ڤەدکەت و هەوایێ فێنک یێ سپێدێ ل سەر ڕویێ خۆ هەست پێ دکەت. ئەڤرۆ ڕۆژا ئەینی یە، و کۆلانێن بن مالا وی ژ نۆکە وەرە د هشیار و پڕ ژیانن.',
          so: 'کاتژمێر حەوتی بەیانی خۆر بەسەر دیوارە بەردینە کۆنەکاندا هەڵدێت. دارا پەنجەرە شینەکەی دەکاتەوە و هەست بە هەوای فێنکی بەیانی دەکات لەسەر ڕوخساری. ئەمڕۆ هەینییە و کۆڵانەکانی خوار ماڵەکەیان پڕن لە جووڵە و ژیان.',
          km: 'Di saet heftê sibehê de roj li ser dîwarên kevir ên kevin hiltê. Dara pencereya xwe ya şîn vedike û hewayê hênik ê sibehê li ser rûyê xwe hîs dike. Îro în e û kolanên li jêrê mala wî ji zû ve şiyar û tijî jiyan in.',
        },
        {
          id: 'a1-1-2',
          en: 'His little sister Lana runs into the kitchen with a big smile. She wears her favorite purple coat and carries a clean woven basket. Their mother gives them a small list on white paper: warm bread, green apples, and fresh mint tea.',
          ku: 'خویشكا وی یا بچویک لانا ب گرنژینەکا مەزن دهێتە د ناڤ مەتبەخێ دا. وێ قەمسەلا خۆ یا موور یا دلخواز ل بەرە و سەلکەکا پاقژ هەلگرتیە. دایکا وان لیستەیەکا بچویک ل سەر کاغەزەکا سپی ددەتە وان: نانێ گەرم، سێڤێن کەسک، و چایا نەعنا یا تەڕ.',
          so: 'خوشکە بچووکەکەی لانا بە پێکەنینێکی گەورەوە ڕادەکاتە ناو چێشتخانەکە. قەمسەڵە مۆرە دڵخوازەکەی لەبەردایە و سەبەتەیەکی خاوێنی هەڵگرتووە. دایکیان لیستێکی بچووک لەسەر کاغەزێکی سپییان پێ دەدات: نانی گەرم، سێوی سەوز و چای نەعنای تازە.',
          km: 'Xwişka wî ya biçûk Lana bi keneke mezin baz dide nav metbexê. Çakêtê xwe yê mor ê bijarte li xwe kiriye û selikeke paqij hilgirtiye. Dayika wan lîsteyeke biçûk li ser kaxizeke spî dide wan: nanê germ, sêvên kesk û çaya pûngê ya teze.',
        },
        {
          id: 'a1-1-3',
          en: 'They step outside together and walk down the clean stone street. Birds sing on the roofs, and neighbors say “Good morning!” from their balconies. Lana holds Dara’s hand tightly because she loves visiting the busy market.',
          ku: 'ئەو پێکڤە دچنە دەرڤە و ب کۆلانا بەری یا پاقژ دا دچنە خوارێ. چویچک ل سەر بانان سترانان دبێژن، و جیران ژ بالكۆنێن خۆ دبێژن «سپێدە باش!». لانا ب تووندی دەستێ دارایی دگریت چنکو ئەو گەلەک حەز ژ سەرەدانا بازاڕێ قەرەباڵغ دکەت.',
          so: 'ئەوان پێکەوە دەچنە دەرەوە و بە شەقامە بەردینە خاوێنەکەدا دەڕۆنە خوارەوە. چۆلەکەکان لەسەر سەربانەکان دەخوێنن و دراوسێکان لە باڵکۆنەکانەوە دەڵێن «بەیانیتان باش!». لانا بە توندی دەستی دارا دەگرێت چونکە زۆر حەزی لە سەردانی بازاڕە قەرەباڵغەکەیە.',
          km: 'Ew bi hev re derdikevin derve û di kolana kevir a paqij de dadikevin xwarê. Çûk li ser banan distirên û cîran ji balkonên xwe dibêjin «Sibeh baş!». Lana bi tundî destê Dara digire ji ber ku ew pir hez ji serdana bazara qerebalix dike.',
        },
      ],
    },
    {
      id: 'a1-ch2',
      number: 2,
      titleEn: 'The Warm Bakery',
      titleKu: 'نانپێژخانا گەرم',
      titleSo: 'نانەواخانە گەرمەکە',
      titleKm: 'Nanpêjxaneya Germ',
      paragraphs: [
        {
          id: 'a1-2-1',
          en: 'Their first stop is Uncle Azad’s bakery beside the tall wooden gate. The smell of fresh bread fills the whole square, and five people wait politely in line. Dara counts his coins carefully while Lana watches the glowing fire inside the oven.',
          ku: 'وێستگەها وان یا ئێکێ نانپێژخانا مام ئازادی یە ل تەنشت دەرگەهێ داری یێ بلند. بێهنا نانێ گەرم هەمی گۆڕەپانێ پڕ دکەت، و پێنج کەس ب ڕێز ل سەر ڕیزێ چاڤەڕێ دکەن. دارا پارەیێن خۆ ب هشیاری دهەژمێریت دەمێ لانا تەماشەی ئاگرێ گەش یێ د ناڤ تەنیرێ دا دکەت.',
          so: 'یەکەم وێستگەیان نانەواخانەکەی مام ئازادە لە تەنیشت دەرگا دارینە بەرزەکە. بۆنی نانی تازە هەموو گۆڕەپانەکەی پڕ کردووە و پێنج کەس بە ڕێزەوە لە ڕیزدا وەستاون. دارا پارەکانی بە وردی دەژمێرێت کاتێک لانا سەیری ئاگرە گەشەکەی ناو تەنوورەکە دەکات.',
          km: 'Rawestgeha wan a yekem nanpêjxaneya Apo Azad e li kêleka deriyê darîn ê bilind. Bêhna nanê teze hemî qadê tijî dike û pênc kes bi rêz li dorê disekinin. Dara pereyên xwe bi baldarî dijmêre dema ku Lana li agirê geş ê di hundirê tenûrê de dinêre.',
        },
        {
          id: 'a1-2-2',
          en: 'Uncle Azad wears a clean white apron and smiles when he sees the children. “Welcome, my young friends! Four loaves of bread today?” he asks kindly. “Yes, please, Uncle Azad,” says Dara, handing over the money.',
          ku: 'مام ئازاد بەرۆکەکا سپی یا پاقژ ل بەرە و دەمێ زارۆکان دبینیت دگرنژیت. ب دلوڤانی پرسیار دکەت: «بخێر بێن هەڤالێن من یێن بچویک! ئەڤرۆ چار نان؟». دارا دبێژیت: «بەلێ ب زەحمەت نەبیت مام ئازاد»، و پارەی ددەتێ.',
          so: 'مام ئازاد پێشگریکی سپی و خاوێنی لەبەردایە و کاتێک منداڵەکان دەبینێت پێدەکەنێت. بە میهرەبانی دەپرسێت: «بەخێربێن هاوڕێ بچووکەکانم! ئەمڕۆ چوار نان؟». دارا دەڵێت: «بەڵێ تکایە مام ئازاد»، و پارەکەی پێ دەدات.',
          km: 'Apo Azad pêşgirekî spî yê paqij li xwe kiriye û gava zarokan dibîne dikene. Bi dilovanî dipirse: «Bi xêr hatin hevalên min ên biçûk! Îro çar nan?». Dara dibêje: «Erê ji kerema xwe Apo Azad», û pereyî dide wî.',
        },
        {
          id: 'a1-2-3',
          en: 'He wraps the warm bread in thick brown paper so it stays soft. Lana puts the parcel gently inside her basket and says “Thank you very much!” They wave goodbye to the baker and walk toward the colorful fruit stands.',
          ku: 'ئەو نانێ گەرم د کاغەزەکا قەهوایی یا ستویر دا دپێچیت دا کو یێ نەرم بمینیت. لانا نانان ب هێمنی د دانیتە د ناڤ سەلکا خۆ دا و دبێژیت «گەلەک سوپاس!». ئەو دەستێ خاترخواستنێ بۆ نانپێژی دهەژینن و بەرەڤ مێزێن فێقیێن ڕەنگاورەنگ دچن.',
          so: 'ئەو نانە گەرمەکان لە کاغەزێکی قاوەیی ئەستووردا دەپێچێتەوە تا بە نەرمی بمێننەوە. لانا بە هێمنی دەیانخاتە ناو سەبەتەکەی و دەڵێت «زۆر سوپاس!». دەستی ماڵئاوایی بۆ نانەواکە دەجوڵێنن و بەرەو مێزی میوە ڕەنگاوڕەنگەکان دەڕۆن.',
          km: 'Ew nanên germ di kaxizeke qehweyî ya stûr de dipêçe da ku nerm bimînin. Lana bi nermî wan datîne nav selika xwe û dibêje «Gelek spas!». Ew destê xatirxwestinê ji nanpêj re dihejînin û ber bi dezgehên fêkiyên rengîn ve diçin.',
        },
      ],
    },
    {
      id: 'a1-ch3',
      number: 3,
      titleEn: 'Colors of the Fruit Stall',
      titleKu: 'ڕەنگێن فێقیفڕۆشی',
      titleSo: 'ڕەنگەکانی میوەفرۆشەکە',
      titleKm: 'Rengên Dezgeha Fêkiyan',
      image: ch3A1,
      paragraphs: [
        {
          id: 'a1-3-1',
          en: 'Under a bright blue awning, wooden boxes shine with red apples, yellow lemons, and purple grapes. A cheerful woman helps customers choose the best fruit for their families. Lana points at the green apples because they taste both crisp and sweet.',
          ku: 'ل بن سێبەرەکا شین یا گەش، سندوقێن داری ب سێڤێن سور، لیمۆیێن زەر، و تریێ موور دبرەقن. ژنەکا ڕووخۆش هاریکاریا کڕیاران دکەت دا کو باشترین فێقی بۆ خێزانێن خۆ هەلبژێرن. لانا تبلێ خۆ بۆ سێڤێن کەسک درێژ دکەت چنکو تاما وان هەم تیژە و هەم شرینە.',
          so: 'لە ژێر سێوانێکی شینی گەشدا، سندووقە دارینەکان بە سێوی سوور، لیمۆی زەرد و ترێی مۆر دەدرەوشێنەوە. خانمێکی ڕووخۆش یارمەتی کڕیاران دەدات باشترین میوە بۆ خێزانەکانیان هەڵبژێرن. لانا ئاماژە بۆ سێوە سەوزەکان دەکات چونکە تامیان هەم تازە و هەم شیرینە.',
          km: 'Di bin sîwaneke şîn a geş de, sindoqên darîn bi sêvên sor, lîmonên zer û tiriyê mor dibiriqin. Jineke rûken alîkariya kiriyaran dike ku baştirîn fêkiyan ji bo malbatên xwe hilbijêrin. Lana tiliya xwe dirêjî sêvên kesk dike ji ber ku tama wan hem tûj hem şîrîn e.',
        },
        {
          id: 'a1-3-2',
          en: 'Dara asks for one kilo of green apples and a small bunch of fresh green mint. The woman weighs the apples on a brass scale and adds one extra orange for Lana. “Here is a little gift for your smile,” she says warmly.',
          ku: 'دارا داخوازیا کیلۆیەکا سێڤێن کەسک و قەفتەکا بچویک یا نەعنایا تەڕ دکەت. ژنک سێڤان ل سەر تەرازویەکا مسی دکێشیت و پرتەقالەکا زێدە بۆ لانایێ د دانیتە سەر. ب گەرمی دبێژیت: «ئەڤە دیاریەکا بچویکە بۆ گرنژینا تە».',
          so: 'دارا داوای یەک کیلۆ سێوی سەوز و دەستەیەکی بچووک نەعنای تازە دەکات. خانمەکە سێوەکان لەسەر تەرازوویەکی مس دەکێشێت و پرتەقاڵێکی زیادەش بۆ لانا دادەنێت. بە گەرمی دەڵێت: «ئەمە دیارییەکی بچووکە بۆ پێکەنینەکەت».',
          km: 'Dara kîloyek sêvên kesk û baqekî biçûk ê pûnga teze dixwaze. Jinik sêvan li ser mêzîneke mis dikêşe û pirteqaleke zêde jî ji bo Lanayê datîne ser. Bi germî dibêje: «Ev diyariyeke biçûk e ji bo kena te».',
        },
        {
          id: 'a1-3-3',
          en: 'Now their basket is heavy, and they sit on a cool stone bench beside the market well. They peel the sweet orange together and watch children play with a friendly white dog. Everything in the square looks bright, safe, and peaceful.',
          ku: 'نوکە سەلکا وان یا گرانە، و ئەو ل سەر تەختەکێ بەری یێ فێنک ل تەنشت بیرێ بازاڕی دڕوینن. ئەو پرتەقالا شرین پێکڤە دقەلپینن و تەماشەی زارۆکان دکەن دەمێ دگەل سەگەکێ سپی یێ هەڤال یاریان دکەن. هەمی تشت د ناڤ گۆڕەپانێ دا گەش، پاراستی و ئارام دیار دبیت.',
          so: 'ئێستا سەبەتەکەیان قورس بووە و ئەوان لەسەر کورسییەکی بەردینی فێنک لە تەنیشت بیرەکەی بازاڕ دادەنیشن. پێکەوە پرتەقاڵە شیرینەکە پاک دەکەن و سەیری منداڵەکان دەکەن کە لەگەڵ سەگێکی سپی میهرەباندا یاری دەکەن. هەموو شتێک لە گۆڕەپانەکەدا گەش، ئارام و سەلامەت دەردەکەوێت.',
          km: 'Niha selika wan giran bûye û ew li ser kursiyeke kevir a hênik li kêleka bîra bazarê rûdinin. Ew bi hev re pirteqala şîrîn qeşêr dikin û temaşeyî zarokan dikin ku bi kûçikekî spî yê dost re dilîzin. Her tişt li qadê geş, ewle û aram xuya dike.',
        },
      ],
    },
    {
      id: 'a1-ch4',
      number: 4,
      titleEn: 'Helping a Kind Visitor',
      titleKu: 'هاریکاریا مێڤانەکی',
      titleSo: 'یارمەتیدانی میوانێک',
      titleKm: 'Alîkariya Mêvanekî',
      paragraphs: [
        {
          id: 'a1-4-1',
          en: 'Just before they walk home, a tall traveler with a camera stops near the fountain. He looks carefully at a paper map in his hands and looks a little confused. Dara remembers his English lessons at school and walks over politely.',
          ku: 'بەرێ کو بچنە مال، گەشتیارەکێ بلند ب کامیرەیەکا خۆ ڤە ل نێزیک کانیێ ڕادوەستیت. ئەو ب هشیاری تەماشەی نەخشەیەکێ کاغەزی د دەستێن خۆ دا دکەت و پیچەکێ سەر لێ شێلیایە. دارا وانێن خۆ یێن ئینگلیزی ل قوتابخانێ دئینیتە بیرا خۆ و ب ڕێز نێزیک دبیت.',
          so: 'پێش ئەوەی بگەڕێنەوە ماڵەوە، گەشتیارێکی باڵابەرز بە کامێراکەیەوە لە نزیک کانیاوەکە دەوەستێت. بە وردی سەیری نەخشەیەکی کاغەزی ناو دەستی دەکات و کەمێک سەری لێ شێواوە. دارا وانەکانی ئینگلیزی لە قوتابخانە دێنێتەوە یادی و بە ڕێزەوە لێی نزیک دەبێتەوە.',
          km: 'Berî ku vegerin malê, geştiyarekî bejnbilind bi kameraya xwe ve li nêzîkî kaniyê disekine. Ew bi baldarî li nexşeyeke kaxizî ya di destên xwe de dinêre û hinekî şaş maye. Dara dersên xwe yên Îngilîzî yên dibistanê tîne bîra xwe û bi rêzdarî nêzîk dibe.',
        },
        {
          id: 'a1-4-2',
          en: '“Excuse me, sir. Can I help you?” Dara asks clearly in English. The visitor smiles with relief and points to a drawing of the high stone citadel. “Oh, yes! Where is the main gate, please?” he asks slowly.',
          ku: 'دارا ب ئینگلیزیەکا ڕوون دبێژیت: «ببوورە مامۆستا، ئەز دشێم هاریکاریا تە بکەم؟». گەشتیار ب ئارامی دگرنژیت و تبلێ خۆ بۆ وێنەیێ کەلها بەری یا بلند درێژ دکەت. ب هێدی دبێژیت: «ئۆهـ بەلێ! ب زەحمەت نەبیت دەرگەهێ سەرەکی ل کیرێ یە؟».',
          so: 'دارا بە ئینگلیزییەکی ڕوون دەڵێت: «ببوورە بەڕێزم، دەتوانم یارمەتیت بدەم؟». گەشتیارەکە بە ئاسوودەییەوە پێدەکەنێت و ئاماژە بۆ وێنەی قەڵا بەردینە بەرزەکە دەکات. بە هێواشی دەپرسێت: «ئۆهـ بەڵێ! تکایە دەروازە سەرەکییەکە لە کوێیە؟».',
          km: 'Dara bi Îngilîziyeke zelal dibêje: «Bibore birêz, ma ez dikarim alîkariya te bikim?». Mêvan bi rehetî dikene û tiliya xwe dirêjî wêneyê keleha kevir a bilind dike. Bi hêdî dipirse: «Oh erê! Ji kerema xwe deriyê sereke li ku ye?».',
        },
        {
          id: 'a1-4-3',
          en: 'Dara points straight up the wide stone steps just past the spice shop. “Walk straight ahead for two minutes, and you are there,” he explains happily. The visitor thanks both children, and Dara and Lana walk home proud and smiling under the morning sky.',
          ku: 'دارا ئاماژێ ب پلیکانێن بەری یێن بەرفرەهـ ددەت ڕێک پشت دکانا بەهاراتان. ب دلخۆشی ڕوون دکەت: «دوو خۆلەکان ڕاست بەرەڤ پێش هەڕە، تو گەهشتی». گەشتیار سوپاسیا هەردوو زارۆکان دکەت، و دارا و لانا ب شانازی و گرنژین د بن ئاسمانێ سپێدێ دا بەرەڤ مال دزڤڕن.',
          so: 'دارا ئاماژە بۆ پلیکانە بەردینە پانەکان دەکات ڕاست لە دوای دووکانی بەهاراتەکان. بە دڵخۆشییەوە ڕوونی دەکاتەوە: «دوو خولەک ڕاست بڕۆ پێشەوە و دەگەیت». گەشتیارەکە سوپاسی هەردوو منداڵەکە دەکات، و دارا و لانا بە شانازی و پێکەنینەوە لە ژێر ئاسمانی بەیانیدا دەگەڕێنەوە ماڵەوە.',
          km: 'Dara îşaretê dide pêpelûkên kevir ên fireh rasterast piştî dikana biharatan. Bi kêfxweşî rave dike: «Du xulekan rast biçe pêş, tu digihîjî». Geştiyar spasiya her du zarokan dike, û Dara û Lana bi serbilindî û ken di bin esmanê sibehê de vedigerin malê.',
        },
      ],
    },
  ],
};
