// Native name, preview notice, headline (two lines), video, views, reward, parking tip.
const campaigns = {
  tr: [
    'Türkçe',
    'Kampanya ön izlemesi · Başvurular henüz başlamadı',
    'Bir video.|3 ay Premium.',
    'Tır Sıra Takip’i gösteren 30–90 saniyelik özgün bir video çekin.',
    '500 gerçek izlenmeye ulaşın.',
    'Ödülünüzü onaydan sonra alırsınız. Her kişi yalnızca bir kez ödül alabilir.',
    'Yalnızca aracınız park hâlindeyken çekim yapın.'
  ],
  en: [
    'English',
    'Campaign preview · Applications aren’t open yet',
    'One video.|3 months of Premium.',
    'Make an original 30–90 second video showing Truck Watch.',
    'Reach 500 genuine views.',
    'You’ll receive your reward after approval. One reward per person.',
    'Film only when you’re parked.'
  ],
  de: [
    'Deutsch',
    'Kampagnenvorschau · Anmeldungen sind noch nicht möglich',
    'Ein Video.|3 Monate Premium.',
    'Dreh ein eigenes Video von 30–90 Sekunden, in dem du Truck Watch zeigst.',
    'Erreiche 500 echte Aufrufe.',
    'Nach der Freigabe erhältst du deine Prämie. Pro Person gibt es eine Prämie.',
    'Filme nur, wenn dein Fahrzeug geparkt ist.'
  ],
  fr: [
    'Français',
    'Aperçu de la campagne · Les inscriptions ne sont pas encore ouvertes',
    'Une vidéo.|3 mois de Premium.',
    'Réalisez une vidéo originale de 30 à 90 secondes qui montre Truck Watch.',
    'Atteignez 500 vues authentiques.',
    'Vous recevrez votre récompense après validation. Une seule récompense par personne.',
    'Filmez uniquement lorsque votre véhicule est stationné.'
  ],
  pt: [
    'Português',
    'Prévia da campanha · As inscrições ainda não estão abertas',
    'Um vídeo.|3 meses de Premium.',
    'Grave um vídeo original de 30 a 90 segundos mostrando o Truck Watch.',
    'Alcance 500 visualizações reais.',
    'Você receberá a recompensa após a aprovação. Uma recompensa por pessoa.',
    'Grave apenas com o veículo estacionado.'
  ],
  nl: [
    'Nederlands',
    'Voorproefje van de campagne · Aanmelden kan nog niet',
    'Eén video.|3 maanden Premium.',
    'Maak een originele video van 30 tot 90 seconden waarin je Truck Watch laat zien.',
    'Haal 500 echte weergaven.',
    'Na goedkeuring krijg je je beloning. Eén beloning per persoon.',
    'Film alleen als je geparkeerd staat.'
  ],
  it: [
    'Italiano',
    'Anteprima della campagna · Le iscrizioni non sono ancora aperte',
    'Un video.|3 mesi di Premium.',
    'Gira un video originale di 30–90 secondi in cui mostri Truck Watch.',
    'Raggiungi 500 visualizzazioni autentiche.',
    'Riceverai il premio dopo l’approvazione. Un solo premio a persona.',
    'Gira il video solo quando il veicolo è parcheggiato.'
  ],
  es: [
    'Español',
    'Avance de la campaña · Las inscripciones aún no están abiertas',
    'Un vídeo.|3 meses de Premium.',
    'Graba un vídeo original de 30 a 90 segundos en el que muestres Truck Watch.',
    'Consigue 500 visualizaciones reales.',
    'Recibirás la recompensa tras la aprobación. Una sola recompensa por persona.',
    'Graba solo con el vehículo estacionado.'
  ],
  ro: [
    'Română',
    'Previzualizarea campaniei · Înscrierile nu au început încă',
    'Un videoclip.|3 luni de Premium.',
    'Filmează un videoclip original de 30–90 de secunde în care prezinți aplicația Truck Watch.',
    'Obține 500 de vizualizări reale.',
    'Vei primi recompensa după aprobare. O singură recompensă de persoană.',
    'Filmează doar când vehiculul este parcat.'
  ],
  hu: [
    'Magyar',
    'Kampányelőzetes · Még nem lehet jelentkezni',
    'Egy videó.|3 hónap Premium.',
    'Készíts egy 30–90 másodperces saját videót, amelyben bemutatod a Truck Watch alkalmazást.',
    'Érj el 500 valódi megtekintést.',
    'A jutalmat jóváhagyás után kapod meg. Mindenki csak egyszer kaphat jutalmat.',
    'Csak akkor videózz, ha már leparkoltál.'
  ],
  cs: [
    'Čeština',
    'Náhled kampaně · Přihlášky zatím nepřijímáme',
    'Jedno video.|3 měsíce Premium.',
    'Natočte vlastní video o délce 30–90 sekund, ve kterém ukážete aplikaci Truck Watch.',
    'Získejte 500 skutečných zhlédnutí.',
    'Odměnu získáte po schválení. Každý ji může získat jen jednou.',
    'Natáčejte pouze tehdy, když máte zaparkováno.'
  ],
  sk: [
    'Slovenčina',
    'Ukážka kampane · Prihlášky zatiaľ neprijímame',
    'Jedno video.|3 mesiace Premium.',
    'Natočte vlastné video v dĺžke 30–90 sekúnd, v ktorom ukážete aplikáciu Truck Watch.',
    'Získajte 500 skutočných zhliadnutí.',
    'Odmenu dostanete po schválení. Každý ju môže získať iba raz.',
    'Natáčajte len vtedy, keď máte zaparkované.'
  ],
  ru: [
    'Русский',
    'Анонс акции · Приём заявок ещё не начался',
    'Одно видео.|3 месяца Premium.',
    'Снимите оригинальное видео длительностью 30–90 секунд, в котором покажете приложение Truck Watch.',
    'Наберите 500 реальных просмотров.',
    'Вы получите награду после одобрения. Каждый может получить её только один раз.',
    'Снимайте только тогда, когда машина припаркована.'
  ],
  uk: [
    'Українська',
    'Анонс акції · Прийом заявок ще не розпочався',
    'Одне відео.|3 місяці Premium.',
    'Зніміть оригінальне відео тривалістю 30–90 секунд, у якому покажете застосунок Truck Watch.',
    'Наберіть 500 справжніх переглядів.',
    'Ви отримаєте винагороду після схвалення. Одна винагорода на людину.',
    'Знімайте лише тоді, коли автомобіль припарковано.'
  ],
  pl: [
    'Polski',
    'Zapowiedź akcji · Jeszcze nie przyjmujemy zgłoszeń',
    'Jeden film.|3 miesiące Premium.',
    'Nagraj własny film o długości 30–90 sekund, w którym pokażesz aplikację Truck Watch.',
    'Zdobądź 500 autentycznych wyświetleń.',
    'Nagrodę otrzymasz po zatwierdzeniu. Jedna nagroda na osobę.',
    'Nagrywaj tylko wtedy, gdy pojazd jest zaparkowany.'
  ],
  bg: [
    'Български',
    'Анонс на кампанията · Все още не приемаме заявки',
    'Едно видео.|3 месеца Premium.',
    'Заснемете оригинално видео с продължителност 30–90 секунди, в което показвате приложението Truck Watch.',
    'Съберете 500 реални гледания.',
    'Ще получите наградата след одобрение. По една награда на човек.',
    'Снимайте само когато автомобилът е паркиран.'
  ],
  be: [
    'Беларуская',
    'Анонс акцыі · Прыём заявак яшчэ не пачаўся',
    'Адно відэа.|3 месяцы Premium.',
    'Здыміце арыгінальнае відэа працягласцю 30–90 секунд, у якім пакажаце праграму Truck Watch.',
    'Набярыце 500 сапраўдных праглядаў.',
    'Вы атрымаеце ўзнагароду пасля ўхвалення. Кожны можа атрымаць яе толькі адзін раз.',
    'Здымайце толькі тады, калі машына прыпаркаваная.'
  ],
  sr: [
    'Српски',
    'Најава акције · Пријаве још нису отворене',
    'Један видео.|3 месеца Premium пакета.',
    'Снимите оригиналан видео у трајању од 30 до 90 секунди у ком приказујете апликацију Truck Watch.',
    'Прикупите 500 стварних прегледа.',
    'Награду добијате након одобрења. Једна награда по особи.',
    'Снимајте само када је возило паркирано.'
  ],
  lv: [
    'Latviešu',
    'Akcijas priekšskatījums · Pieteikšanās vēl nav sākusies',
    'Viens video.|Premium uz 3 mēnešiem.',
    'Uzņemiet oriģinālu 30–90 sekunžu garu video, kurā parādāt lietotni Truck Watch.',
    'Sasniedziet 500 īstu skatījumu.',
    'Balvu saņemsiet pēc apstiprināšanas. Viena balva katram cilvēkam.',
    'Filmējiet tikai tad, kad transportlīdzeklis ir novietots stāvēšanai.'
  ],
  lt: [
    'Lietuvių',
    'Akcijos peržiūra · Paraiškos dar nepriimamos',
    'Vienas vaizdo įrašas.|3 mėnesiai su „Premium“.',
    'Sukurkite originalų 30–90 sekundžių vaizdo įrašą, kuriame parodytumėte programėlę „Truck Watch“.',
    'Surinkite 500 tikrų peržiūrų.',
    'Atlygį gausite po patvirtinimo. Vienam asmeniui skiriamas vienas atlygis.',
    'Filmuokite tik pastatę automobilį.'
  ],
  ka: [
    'ქართული',
    'კამპანიის წინასწარი ნახვა · განაცხადების მიღება ჯერ არ დაწყებულა',
    'ერთი ვიდეო.|Premium 3 თვით.',
    'გადაიღეთ 30–90 წამის ხანგრძლივობის ორიგინალური ვიდეო, რომელშიც აჩვენებთ აპლიკაციას Truck Watch.',
    'დააგროვეთ 500 რეალური ნახვა.',
    'ჯილდოს დამტკიცების შემდეგ მიიღებთ. თითოეულ ადამიანს ჯილდოს მიღება მხოლოდ ერთხელ შეუძლია.',
    'გადაიღეთ მხოლოდ მაშინ, როცა მანქანა გაჩერებული გაქვთ სადგომზე.'
  ],
  az: [
    'Azərbaycanca',
    'Kampaniyaya ilkin baxış · Müraciətlərin qəbulu hələ başlamayıb',
    'Bir video.|3 ay Premium.',
    'Truck Watch tətbiqini göstərən 30–90 saniyəlik orijinal video çəkin.',
    '500 həqiqi baxış toplayın.',
    'Mükafatınızı təsdiqdən sonra alacaqsınız. Hər kəs yalnız bir dəfə mükafat ala bilər.',
    'Yalnız avtomobilinizi park etdikdən sonra çəkiliş aparın.'
  ],
  ar: [
    'العربية',
    'معاينة الحملة · لم يبدأ استقبال الطلبات بعد',
    'فيديو واحد.|٣ أشهر من Premium.',
    'صوّر فيديو أصليًا مدته من ٣٠ إلى ٩٠ ثانية تعرض فيه تطبيق Truck Watch.',
    'احصل على ٥٠٠ مشاهدة حقيقية.',
    'ستحصل على المكافأة بعد الموافقة. مكافأة واحدة لكل شخص.',
    'صوّر فقط عندما تكون مركبتك مركونة.'
  ],
  fa: [
    'فارسی',
    'پیش‌نمایش کمپین · پذیرش درخواست‌ها هنوز شروع نشده است',
    'یک ویدیو.|۳ ماه اشتراک Premium.',
    'یک ویدیوی اصیل ۳۰ تا ۹۰ ثانیه‌ای بسازید و برنامهٔ Truck Watch را در آن نشان دهید.',
    'به ۵۰۰ بازدید واقعی برسید.',
    'پس از تأیید، پاداش خود را دریافت می‌کنید. هر نفر فقط یک بار پاداش می‌گیرد.',
    'فقط وقتی خودرو را پارک کرده‌اید فیلم بگیرید.'
  ],
  uz: [
    'Oʻzbekcha',
    'Aksiya haqida dastlabki maʼlumot · Arizalar qabuli hali boshlanmadi',
    'Bitta video.|3 oylik Premium.',
    'Truck Watch ilovasini koʻrsatadigan 30–90 soniyalik original video oling.',
    '500 ta haqiqiy koʻrish toʻplang.',
    'Mukofotni tasdiqdan soʻng olasiz. Har bir kishi faqat bir marta mukofot olishi mumkin.',
    'Faqat mashinangizni toʻxtash joyiga qoʻyganingizdan keyin video oling.'
  ],
  ky: [
    'Кыргызча',
    'Акция тууралуу алдын ала маалымат · Арыздарды кабыл алуу баштала элек',
    'Бир видео.|3 айга Premium.',
    'Truck Watch колдонмосун көрсөткөн 30–90 секунддук оригиналдуу видео тартыңыз.',
    '500 чыныгы көрүү топтоңуз.',
    'Сыйлыкты жактырылгандан кийин аласыз. Ар бир адам бир гана жолу сыйлык ала алат.',
    'Унааңызды токтотуучу жайга койгондо гана видео тартыңыз.'
  ],
  kk: [
    'Қазақша',
    'Науқан туралы алдын ала ақпарат · Өтінім қабылдау әлі басталған жоқ',
    'Бір видео.|3 айға Premium.',
    'Truck Watch қолданбасын көрсететін 30–90 секундтық түпнұсқа видео түсіріңіз.',
    '500 шынайы қаралым жинаңыз.',
    'Сыйлықты мақұлданғаннан кейін аласыз. Әр адам сыйлықты бір рет қана ала алады.',
    'Видеоны көлігіңізді тұраққа қойған кезде ғана түсіріңіз.'
  ],
  zh: [
    '中文',
    '活动预告 · 暂未开放申请',
    '一条视频，|3 个月 Premium 会员。',
    '拍摄一条展示 Truck Watch 的原创视频，时长为 30 至 90 秒。',
    '获得 500 次真实观看。',
    '通过审核后即可获得奖励。每人限领一次。',
    '请仅在车辆停放妥当后拍摄。'
  ],
  sw: [
    'Kiswahili',
    'Muhtasari wa kampeni · Bado hatupokei maombi',
    'Video moja.|Miezi 3 ya Premium.',
    'Rekodi video yako mwenyewe ya sekunde 30 hadi 90 inayoonyesha programu ya Truck Watch.',
    'Fikisha mara 500 za kutazamwa na watu halisi.',
    'Utapata zawadi baada ya idhini. Kila mtu anaweza kupata zawadi mara moja tu.',
    'Rekodi video wakati gari limeegeshwa tu.'
  ]
};

const query = new URLSearchParams(location.search);
const requested = query.get('lang')?.toLowerCase();
const tags = new URLSearchParams();
for (const [key, value] of query) {
  if (/^utm_(source|medium|campaign|content|term)$/.test(key)) tags.set(key, value);
}
const code = Object.hasOwn(campaigns, requested) ? requested : 'tr';
const [language, preview, headline, video, views, reward, tip] = campaigns[code];
const [lead, premium] = headline.split('|');
const brand = code === 'tr' ? 'Tır Sıra Takip' : 'Truck Watch';

document.documentElement.lang = code;
document.documentElement.dir = ['ar', 'fa'].includes(code) ? 'rtl' : 'ltr';
document.title = brand + ' · ' + preview;
const home = document.querySelector('.brand');
const back = new URL(code === 'tr' ? '/' : '/' + code + '/', location.href);
back.search = tags;
if (code === 'tr') back.searchParams.set('lang', 'tr');
home.href = back.href;
home.querySelector('bdi').textContent = brand;
// The root page also checks the saved language before redirecting.
home.addEventListener('click', () => {
  try { localStorage.setItem('siteLocale', code); } catch {}
});
document.querySelector('.eyebrow').textContent = preview;
document.querySelector('h1 span').textContent = lead;
document.querySelector('h1 em').textContent = premium;
document.querySelector('#video').textContent = video;
document.querySelector('#views').textContent = views;
document.querySelector('#reward').textContent = reward;
document.querySelector('#tip').textContent = tip;

const menu = document.querySelector('.language-menu');
const summary = menu.querySelector('summary');
summary.textContent = language;
for (const [lang, [name]] of Object.entries(campaigns)) {
  const link = document.createElement('a');
  const choice = new URLSearchParams(tags);
  choice.set('lang', lang);
  link.href = '?' + choice;
  link.lang = link.hreflang = lang;
  link.dir = 'auto';
  link.textContent = name;
  if (lang === code) link.setAttribute('aria-current', 'page');
  menu.querySelector('nav').append(link);
}
menu.hidden = false;
menu.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    summary.focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.open = false;
});
