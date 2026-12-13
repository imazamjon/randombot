const fs = require("node:fs");
const path = require("node:path");


function loadEnvFile() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;

  const allowedKeys = new Set([
    "TELEGRAM_BOT_TOKEN",
    "BOT_TOKEN",
    "TOKEN",
    "TELEGRAM_CHANNEL_ID",
    "CHANNEL_ID",
    "CHAT_ID",
    "CHANNEL_LINK",
  ]);

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separator = trimmed.indexOf("=");
    if (separator < 1) continue;

    const key = trimmed.slice(0, separator).trim();
    if (!allowedKeys.has(key)) continue;
    let value = trimmed.slice(separator + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

loadEnvFile();

function channelFromLink(value) {
  const link = value && value.trim();
  if (!link) return undefined;
  if (link.startsWith("@")) return link;

  let url;
  try {
    url = new URL(link.includes("://") ? link : `https://${link}`);
  } catch {
    throw new Error("CHANNEL_LINK must be a public t.me channel link or @username.");
  }

  if (!["t.me", "www.t.me"].includes(url.hostname.toLowerCase())) {
    throw new Error("CHANNEL_LINK must be a public t.me channel link or @username.");
  }

  const username = url.pathname.split("/").filter(Boolean)[0];
  if (!username || !/^[A-Za-z0-9_]{5,32}$/.test(username)) {
    throw new Error("Private invite links are not supported; set CHANNEL_ID to the channel ID.");
  }
  return `@${username}`;
}

const token =
  process.env.TELEGRAM_BOT_TOKEN ||
  process.env.BOT_TOKEN ||
  process.env.TOKEN;
const channelId =
  process.env.TELEGRAM_CHANNEL_ID ||
  process.env.CHANNEL_ID ||
  process.env.CHAT_ID ||
  channelFromLink(process.env.CHANNEL_LINK);
const imagePath = path.join(__dirname, "image.png");
const intervalMs = 30 * 1000;

if (!token || !channelId) {
  throw new Error(
    "Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHANNEL_ID in .env before starting the bot.",
  );
}

if (!fs.existsSync(imagePath)) {
  throw new Error(`Image file not found: ${imagePath}`);
}

const amounts = [100000,105000,110000,115000,120000,125000,130000,135000,140000,145000,150000,155000,160000,165000,170000,175000,180000,185000,190000,195000,200000,205000,210000,215000,220000,225000,230000,235000,240000,245000,250000];
const names = [
  "Alisher", "Dilshod", "Jasur", "Nodir", "Sardor", "Umid", "Zafar", "Shahzod",
  "Aziz", "Bekzod", "Diyor", "Javlon", "Kamol", "Murod", "Rustam", "Sardorbek",
  "Temur", "Yodgor", "Zokir", "Abdulla", "Bahodir", "Davron", "Eldor", "Farrux",
  "G‘ayrat", "Husanboy", "Ibrohim", "Jahongir", "Komil", "Lazizbek", "Mansur", "Nodirbek",
  "Otabek", "Po‘latbek", "Qahramon", "Ravshanbek", "Sirojiddin", "Toshmatbek", "Umidjon", "Vohidjon",
  "Xushnudbek", "Yodgorbek", "Zafarbek", "Abbos", "Bahrom", "Davronbek", "Eshmat", "Farruxbek",
  "G‘ulomjon", "Husan", "Ibrohimjon", "Jahongirbek", "Komiljon", "Mansurbek", "Ravshan", "Toshmat",
  "Vohid", "Xushnud", "G‘ulom", "Muhammad", "Muhammadali", "Muhammadamin", "Muhammadjon", "Muhammadyusuf",
  "Muhammadumar", "Muhammadabdulloh", "Muhammadyosin", "Muhammadsolih", "Muhammadmustafa", "Muhammadimron", "Muhammadrasul", "Muhammadsodiq",
  "Muhammadsaid", "Muhammadhasan", "Muhammadhusayn", "Muhammadbilol", "Muhammadhamza", "Muhammadibrohim", "Abdulloh", "Abdulaziz",
  "Abdurahmon", "Abdurahim", "Abduvali", "Abduqodir", "Abdurazzoq", "Abdukarim", "Abdusamad", "Abdusalom",
  "Abdurasul", "Abror", "Akmal", "Akbar", "Akrom", "Anvar", "Asad", "Asadbek",
  "Asror", "Asqar", "Azamat", "Azim", "A’zam", "Azamjon", "A’zamjon", "A’zambek",
  "Azizbek", "Azizjon", "Bobur", "Botir", "Baxtiyor", "Behruz", "Bilol", "Doston",
  "Doniyor", "Daniyor", "Dovud", "Elyor", "Elbek", "Elmurod", "Elshod", "Elzod",
  "Erkin", "Farhod", "Firdavs", "Feruz", "Firuz", "Fozil", "Furqat", "G‘olib",
  "G‘iyosiddin", "Habib", "Hakim", "Hamid", "Hamza", "Hasan", "Husayn", "Humoyun",
  "Hikmat", "Ilhom", "Ilyos", "Islom", "Ismoil", "Iskandar", "Imron", "Ikrom",
  "Ixtiyor", "Jaloliddin", "Jamshid", "Javohir", "Jahonbek", "Jo‘rabek", "Kamron", "Komron",
  "Kenjabek", "Karim", "Laziz", "Latif", "Luqmon", "Mahmud", "Mardon", "Ma’ruf",
  "Maqsud", "Mirjalol", "Mirjalil", "Mirzo", "Mirzobek", "Mirzohid", "Mirzohir", "Mirsulton",
  "Mirtemir", "Mirshod", "Mirsaid", "Muzaffar", "Muslim", "Mustafo", "Muso", "Muxtor",
  "Muhiddin", "Muhsin", "Najmiddin", "Narimon", "Nasriddin", "Ne’mat", "Nizom", "Nosir",
  "Nurbek", "Nuriddin", "Nurmuhammad", "Olim", "Odil", "Obid", "O‘tkir", "O‘ktam",
  "Oybek", "Omon", "Orif", "Parviz", "Po‘lat", "Qobil", "Qodir", "Qosim",
  "Qudrat", "Qurbon", "Rahim", "Rahmatullo", "Rahmon", "Ramazon", "Rasul", "Rauf",
  "Rashid", "Rizvon", "Ruslan", "Said", "Saidbek", "Saidumar", "Saidyusuf", "Salim",
  "Samandar", "Sanjar", "Sarvar", "Sobir", "Sodiq", "Sohib", "Solih", "Sulton",
  "Sulaymon", "Sunnat", "Suhrob", "Sayfiddin", "Shavkat", "Shamsiddin", "Sharif", "Sharof",
  "Sherali", "Sherzod", "Sherbek", "Shohjahon", "Shohruh", "Shohrux", "Shohzod", "Shodiyor",
  "Shodmon", "Shokir", "Shukur", "Shuhrat", "Shukrullo", "Tohir", "Tolib", "Tursun",
  "To‘lqin", "To‘rabek", "To‘xtasin", "Ulug‘bek", "Umar", "Usmon", "Ubaydullo", "Uchqun",
  "Vali", "Xayrulla", "Xalil", "Xolmurod", "Xudoyberdi", "Xudoyor", "Xurshid", "Xushyor",
  "Yahyo", "Yoqub", "Yo‘ldosh", "Yorqin", "Yigitbek", "Yunus", "Yusuf", "Zakariyo",
  "Zayd", "Zayniddin", "Ziyod", "Zohid", "Zohir", "Zoir", "Zubayr", "Zufar",
  "Zulfiqor", "Is’hoq", "Ya’qub", "Abdukarimbek", "Abdunur", "Abdurahimjon", "Abdurasulbek", "Abdurazzoqjon",
  "Abrorbek", "Abrorjon", "Adhambek", "Adib", "Adil", "Ahad", "Ahadbek", "Ahadjon",
  "Ahmadjon", "Ahrorjon", "Akbarbek", "Akbarjon", "Akmalbek", "Akmaljon", "Akromjon", "Ali",
  "Alibek", "Aliboy", "Alijon", "Alim", "Alimbek", "Alimjon", "Alinur", "Alirizo",
  "Alisherjon", "Aliyor", "Aminbek", "Aminjon", "Aminullo", "Amir", "Amirbek", "Amirjon",
  "Amirkul", "Amirqul", "Amirxon", "Anas", "Anasbek", "Anasjon", "Anorbek", "Anorboy",
  "Anorjon", "Anorqul", "Anvarbek", "Anvarjon", "Anzor", "Asadali", "Asadjon", "Asadxon",
  "Asilbek", "Asiljon", "Asqarbek", "Asrorbek", "Asrorjon", "Atabek", "Avazali", "Avazbek",
  "Avazboy", "Avazjon", "Avazqul", "Avazxon", "Azamatbek", "Azamatjon", "Azhar", "Azharbek",
  "Azimbek", "Azimiddin", "Azimjon", "Azimqul", "Azimxon", "Azizali", "Aziziddin", "Azizxon",
  "Bahodirbek", "Bahromjon", "Baxtibek", "Baxtiyorjon", "Behruzbek", "Behruzjon", "Bek", "Bekboy",
  "Bekjon", "Bekmurodbek", "Bekqul", "Bektosh", "Bekxon", "Bekzodjon", "Berdaq", "Bilolbek",
  "Biloljon", "Bobobek", "Bobojon", "Boboqul", "Bobosh", "Boburbek", "Boburjon", "Boqibek",
  "Boqijon", "Boqixon", "Bositjon", "Botirbek", "Botirjon", "Burhon", "Burhonjon", "Daler",
  "Dalerbek", "Dalerjon", "Damin", "Daminbek", "Damir", "Daniyorbek", "Davlat", "Davr",
  "Davronjon", "Dilbek", "Dilmurodjon", "Dilnur", "Dilovar", "Dilovarjon", "Diyorbek", "Diyorjon",
  "Donish", "Donishjon", "Doniyorbek", "Doniyorjon", "Dostonbek", "Dostonjon", "Dovudbek", "Dovudjon",
  "Do‘stjon", "Durdi", "Elboy", "Elchibek", "Elchin", "Elchinbek", "Eldorbek", "Eldorjon",
  "Eljon", "Elmir", "Elmirbek", "Elmirza", "Elmurodjon", "Elnurbek", "Elomonjon", "Elqodir",
  "Elqul", "Elshodbek", "Elshodjon", "Elshoh", "Elto‘ra", "Elyorbek", "Elyorjon", "Elzodjon",
  "Emin", "Eminbek", "Eminjon", "Erali", "Eralibek", "Erbek", "Erkinbek", "Erkinjon",
  "Ermatbek", "Ermatjon", "Ermurod", "Ernazar", "Erqul", "Ertosh", "Erto‘ra", "Eshbek",
  "Eshboy", "Eshjon", "Eshqul", "Farhodbek", "Farhodjon", "Faridbek", "Fariddin", "Faridjon",
  "Farmon", "Fattohbek", "Fatxulla", "Fayoz", "Fayzali", "Fayzbek", "Fayzboy", "Fayzjon",
  "Fayzqul", "Fayzulla", "Fayzullajon", "Feruzbek", "Firdavsbek", "Firdavsjon", "Firuzbek", "Firuzjon",
  "Fozilbek", "Foziljon", "Fozilxo‘ja", "Furqatbek", "G‘afforjon", "G‘afur", "G‘afurjon", "G‘ayratbek",
  "G‘ayratjon", "G‘iyos", "G‘iyosbek", "G‘ofir", "G‘olibbek", "G‘olibjon", "G‘ulombek", "Habibbek",
  "Hadi", "Hadibek", "Hadijon", "Hafiz", "Hafizbek", "Hafizjon", "Hafizullo", "Hakimjon",
  "Halimjon", "Hamidbek", "Hamzabek", "Hamzajon", "Hasanbek", "Hasanjon", "Haydar", "Hayitjon",
  "Hayot", "Hikmatbek", "Hikmatiddin", "Hilolbek", "Himmat", "Himmatjon", "Hojakbarjon", "Hojiali",
  "Hojibek", "Hojiboy", "Hojimat", "Hojiqul", "Hojixon", "Hoshimjon", "Humoyunbek", "Humoyunjon",
  "Hurram", "Hurrambek", "Husanbek", "Husanjon", "Husaynbek", "Idris", "Idrisjon", "Ihson",
  "Ihsonbek", "Ihsonjon", "Ikram", "Ikromjon", "Ikromullo", "Ilhomjon", "Ilyosbek", "Ilyosjon",
  "Imom", "Imomali", "Imombek", "Imomjon", "Imomqul", "Imronbek", "Imronjon", "Inom",
  "Inombek", "Inomiddin", "Inomjon", "Inomullo", "Inoyatulla", "Iqbol", "Iqboljon", "Irgash",
  "Iskandarbek", "Iskandarjon", "Islombek", "Islomjon", "Ismat", "Ismoilbek", "Ismoiljon", "Iso",
  "Isobek", "Isojon", "Isoqul", "Isrofil", "Isroiljon", "Istam", "Istamjon", "Ixtiyorbek",
  "Izzatiddin", "Jabbor", "Jabborjon", "Jahongirjon", "Jalil", "Jalilbek", "Jalol", "Jamilbek",
  "Jamiljon", "Jamshidbek", "Jamshidjon", "Jasurbek", "Jasurjon", "Javdatbek", "Javod", "Javohirbek",
  "Javohirjon", "Jovid", "Jovidbek", "Jovidjon", "Jo‘ra", "Jo‘rash", "Jumaali", "Jumabek",
  "Jumaboy", "Jumajon", "Jumamat", "Juman", "Jumash", "Jumaxon", "Kamronbek", "Kamronjon",
  "Karimbek", "Karimjon", "Keldibek", "Kenja", "Komilbek", "Komiliddin", "Komilullo", "Komronbek",
  "Komronjon", "Kozim", "Latifbek", "Latifjon", "Lazizjon", "Luqmonjon", "Mahdi", "Mahdijon",
  "Mahkambek", "Mahmudjon", "Mahsum", "Mahsumjon", "Malikbek", "Mansurjon", "Maqsudjon", "Mardonjon",
  "Matali", "Matamin", "Matbek", "Matboy", "Matjon", "Mavlon", "Mavloniddin", "Ma’rufbek",
  "Ma’rufjon", "Mirali", "Miralim", "Miramin", "Miramir", "Mirbek", "Mirfayz", "Mirobid",
  "Mirodil", "Mirqul", "Mirshodbek", "Mirshoh", "Mirsoat", "Mirvali", "Mirxon", "Mirzabek",
  "Mirzohidjon", "Misbah", "Muhammadbek", "Muhsinbek", "Muinbek", "Muinjon", "Mujib", "Mujibjon",
  "Muqimbek", "Murodjon", "Muslimbek", "Musobek", "Musojon", "Musoqul", "Mustafobek", "Mustafojon",
  "Mutalib", "Mutalibbek", "Muxtorbek", "Muxtorjon", "Muzaffarbek", "Muzaffarjon", "Nabibek", "Nabijon",
  "Naim", "Naimbek", "Naimjon", "Narimonjon", "Nasimjon", "Nazar", "Nazarbek", "Ne’matbek",
  "Ne’matjon", "Nizombek", "Nizomjon", "Norali", "Norbek", "Norboy", "Norjon", "Normatbek",
  "Nosirbek", "Nurali", "Nuralijon", "Nurbobo", "Nurboy", "Nuriddinbek", "Nuriddinjon", "Nurjon",
  "Nurqul", "Nursaid", "Nurshod", "Nurshoh", "Nurulla", "Nurullo", "Nusrat", "Obidbek",
  "Obidjon", "Obidqul", "Odilali", "Odilbek", "Odiljon", "Odilqul", "Olimbek", "Olimjon",
  "Olimqul", "Olmos", "Olmosbek", "Omonbek", "Omonboy", "Omonjon", "Omonqul", "Orifbek",
  "Orifjon", "Ortiqbek", "Ortiqjon", "Orzibek", "Orziboy", "Orzijon", "Orziqul", "Otaboy",
  "Otajon", "Otaqul", "Otaxon", "Otayor", "Oxunbek", "Oxunjon", "Oybekjon", "O‘ktambek",
  "O‘ktamjon", "O‘lmasbek", "O‘raz", "O‘razjon", "O‘rinbek", "O‘rinjon", "O‘roljon", "O‘roz",
  "O‘sar", "O‘sarjon", "O‘tkirbek", "Pahlavonbek", "Parvizbek", "Parvizjon", "Pirmat", "Pirqul",
  "Qahhor", "Qahhorbek", "Qahramonbek", "Qahramonjon", "Qayum", "Qayumbek", "Qayyum", "Qobilbek",
  "Qobiljon", "Qodirbek", "Qodirjon", "Qosimjon", "Qudratbek", "Qudratiddin", "Qudratjon", "Qulbek",
  "Qulboy", "Qulmat", "Qurbonbek", "Qutlijon", "Rahimbek", "Rahimjon", "Rahimulla", "Rahmat",
  "Rahmatulla", "Rahmonjon", "Ramazonbek", "Rashidjon", "Rasuljon", "Rasulullo", "Raufbek", "Raufjon",
  "Ravshanjon", "Razzoq", "Rizo", "Rizobek", "Rizojon", "Rizqul", "Rizvonbek", "Rizvonjon",
  "Ro‘zali", "Ro‘zi", "Ro‘zibek", "Ruslanbek", "Ruslanjon", "Rustambek", "Rustamjon", "Saidali",
  "Saidboy", "Saidjon", "Saidqul", "Salimbek", "Samadbek", "Samadjon", "Samandarbek", "Sami",
  "Samibek", "Samijon", "Sanjarbek", "Sardorjon", "Sarvarjon", "Sattorjon", "Sayyid", "Sayyidbek",
  "Sayyor", "Sayyorbek", "Shahriyorjon", "Shahzodjon", "Shamsibek", "Sharifjon", "Sharofjon", "Shavkatbek",
  "Shavkatjon", "Sheralibek", "Sheralijon", "Sherdil", "Sherjon", "Shermat", "Shermatbek", "Shermatjon",
  "Sherqul", "Sherxon", "Sherzodjon", "Shodali", "Shodbek", "Shodboy", "Shodjon", "Shodmonjon",
  "Shohbek", "Shohboz", "Shohbozjon", "Shohjahonbek", "Shohjahonjon", "Shohruhbek", "Shohruhjon", "Shohruxbek",
  "Shohruxjon", "Shohzodbek", "Shohzodjon", "Shonazarbek", "Shoyim", "Shuhratbek", "Shuhratjon", "Shukrullobek",
  "Shukrullojon", "Shukurbek", "Siroj", "Sirojbek", "Sobirbek", "Sobirjon", "Sobitbek", "Sodiqbek",
  "Sodiqjon", "Sodiqxo‘ja", "Sohibjon", "Solibek", "Solihbek", "Solihjon", "Solijon", "Suhrobbek",
  "Sulaymonbek", "Sulaymonjon", "Sultonbek", "Sultonjon", "Sunnatbek", "Sunnatjon", "Suvon", "Suvonbek",
  "Suvonjon", "Suyunbek", "Temurjon", "Tohirbek", "Tohirjon", "Tolibbek", "Tolibjon", "Toshali",
  "Toshbek", "Toshboy", "Toshjon", "Toshmatjon", "To‘lqinbek", "To‘lqinjon", "To‘xtajon", "Turdi",
  "Tursunbek", "Tursunjon", "Ubayd", "Ubaydbek", "Ubaydullobek", "Uchqunbek", "Uchqunjon", "Umarali",
  "Umarbek", "Umarboy", "Umarjon", "Umarqul", "Umidali", "Umidbek", "Umidulla", "Umrzoqjon",
  "Umurzoq", "Umurzoqbek", "Usmonbek", "Usmonjon", "Uyg‘un", "Uzoq", "Uzoqbek", "Uzoqjon",
  "Uzoqqul", "Valiali", "Valibek", "Valiboy", "Valijon", "Valixon", "Vohidbek", "Vosid",
  "Vosidbek", "Vosidjon", "Vosil", "Xalilbek", "Xaliljon", "Xayrali", "Xayrullojon", "Xolbek",
  "Xoljon", "Xolmat", "Xolmatbek", "Xolmurodbek", "Xudoqul", "Xudoyberdibek", "Xudoyorbek", "Xudoyorjon",
  "Xurshidbek", "Xurshidjon", "Xushbek", "Xushboy", "Xushqul", "Xushvaqtbek", "Xushyorjon", "Yahyobek",
  "Yahyojon", "Ya’qubjon", "Yodgorjon", "Yoqubbek", "Yorbek", "Yorboy", "Yorjon", "Yorqinbek",
  "Yorqul", "Yo‘lchi", "Yo‘ldoshbek", "Yo‘ldoshjon", "Yo‘lmas", "Yunusbek", "Yunusjon", "Yusufbek",
  "Yusupbek", "Yusupjon", "Zafarjon", "Zakariyobek", "Zakariyojon", "Zaydbek", "Zaydjon", "Ziyobek",
  "Ziyodjon", "Ziyojon", "Zohirjon", "Zoirbek", "Zoirjon", "Zokirbek", "Zokirullo", "Zubayrbek",
  "Zubayrjon", "Zufarbek", "Zufarjon", "Zulfiqorbek", "Zulfiqorjon", "Zunnun", "Zunnunbek", "Zunnunjon"
];
function createDemoPost() {
  const amount = amounts[Math.floor(Math.random() * amounts.length)];
  const name = names[Math.floor(Math.random() * names.length)];

  const timestamp = new Intl.DateTimeFormat("uz-UZ", {
    timeZone: "Asia/Tashkent",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date());

  const kartaBoshi = [9860, 5614, 8600, 4413, 5440, 6262];

  const kartaOhiri = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0");

  const kartaRandom =
    kartaBoshi[Math.floor(Math.random() * kartaBoshi.length)];

  const kartaNumber = `${kartaRandom}********${kartaOhiri}`;

  return [
    "🎁 Yangi yil sovg'asi BOT @yangi_yil_sovga_bot",
    "",
    `👤 ${name} Foydalanuvchi`,
    `💸 <b>${amount.toLocaleString("uz-UZ")} so‘m</b> yutib oldi!`,
    `💳 Karta: ${kartaNumber}`,
    `⏳ ${timestamp}`,
  ].join("\n");
}

async function sendDemoPost() {
  const form = new FormData();

  form.append("chat_id", channelId);
  form.append("caption", createDemoPost());
  form.append("parse_mode", "HTML");

  form.append(
    "photo",
    new Blob([fs.readFileSync(imagePath)], {
      type: "image/png",
    }),
    "image.png"
  );

  const response = await fetch(
    `https://api.telegram.org/bot${token}/sendPhoto`,
    {
      method: "POST",
      body: form,
    }
  );

  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error(
      `Telegram API error: ${result.description || response.status}`
    );
  }

  console.log("Demo post sent.");
}

async function scheduleNextPost() {
  const now = new Date();

  const [hour, minute, second] = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tashkent",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(now).split(":").map(Number);

  if (hour >= 8 && hour < 23) {
    try {
      await sendDemoPost();
    } catch (error) {
      console.error("Could not send demo post:", error.message);
    }

    setTimeout(scheduleNextPost, 450000);
  } else {
    const currentSeconds = hour * 3600 + minute * 60 + second;
    const morningSeconds = 8 * 3600;

    const delay = (
      hour < 8
        ? morningSeconds - currentSeconds
        : 86400 - currentSeconds + morningSeconds
    ) * 1000 - now.getMilliseconds();

    console.log("Bot ertalab soat 08:00 gacha kutmoqda");

    setTimeout(scheduleNextPost, delay);
  }
}

scheduleNextPost();

console.log("Demo bot started. Interval: 30 seconds.");

if (process.argv.includes("--once")) {
  sendDemoPost().catch((error) => {
    console.error("Could not send demo post:", error.message);
    process.exitCode = 1;
  });
} else {
  scheduleNextPost();
}