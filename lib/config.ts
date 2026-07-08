/* ═══════════════════════════════════════════════════════════════
   AROME BAKERY — CONFIG (template şeması, gerçek veri)
   Çayyolu / Alacaatlı butik fırın. Menü ayrı: lib/menu.ts
   Yorumlar Google'dan gerçek (isim+metin doğru eşli, 68 adet).
═══════════════════════════════════════════════════════════════ */
const CONFIG = {

  /* ─── Global ─── */
  marka:    "Arome",
  slogan:   "El yapımı · günlük taze fırın",
  sehir:    "Çayyolu, Ankara",
  telefon:  "0554 511 18 98",
  whatsapp: "905545111898",
  adres:    "Turyapı Villaları, Çayyolu, Alacaatlı Cd. No:37, 06810 Çankaya / Ankara",
  saat:     "Salı–Cuma 10:30–17:00 · Cmt–Paz 10:30–21:00 · Pazartesi Kapalı",
  instagram: "https://instagram.com/aromeankara",
  googleMapsUrl:   "https://maps.app.goo.gl/i3zZWAmoNyHowALn6",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3062.5895495573586!2d32.681033299999996!3d39.861030400000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d33f00280ee3bf%3A0x9c13c3dc31b2966a!2sArome!5e0!3m2!1str!2str!4v1783430175383!5m2!1str!2str",
  email:    "",
  ctaLink:  "https://maps.app.goo.gl/i3zZWAmoNyHowALn6",
  ctaMetin: "Yol Tarifi",

  navLinks: [
    { label: "Anasayfa",   href: "/" },
    { label: "Menü",       href: "/menu" },
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "İletişim",   href: "/iletisim" },
  ],

  siparisLinkleri: {
    yemeksepeti: "https://www.yemeksepeti.com/restaurant/mvi4/arome-bakery?srsltid=AfmBOorH7qShTgo6MBO9sVCCopUTPNGc7kBo-3E4RYHMcf8xwIudaKIn",
    getir: "https://getir.com/yemek/restoran/arome-bakery-cankaya-alacaatli-1-bolge-mah-cankaya-ankara/",
    trendyol: "https://tgoyemek.com/restoranlar/445366?utm_source=google_food_ordering&utm_medium=organic&utm_campaign=CM2826747-search-free-nonbrand-google-pas_e-tygo_ios-and-web_acq_Global&utm_term=pickup"
  },

  /* ─── Hero ─── (gorseller dolu → gerçek slaytlar) */
  hero: {
    baslik:  "emeğin değdiği\ngerçek lezzet.",
    altMetin: "Çayyolu · El Yapımı Fırın",
    buton:   "Menüyü Keşfet",
    gorseller: ["/hero/bahce-teras.jpg", "/hero/cephe-gunduz.jpg", "/hero/teras-yesil.jpg"] as string[],
    placeholderRenkler: ["#3E2A1B", "#4C6B4A", "#251C13"],
  },

  /* ─── Karşılama ─── */
  karsilama: {
    etiket:  "Her Şey El Yapımı",
    baslik:  "Her lokmada tazelik,\nher üründe imzamız.",
    vurgu:   "imzamız.",
    metin:   "Arome’de her şey el yapımı; hamurundan kremasına, sosundan son dokunuşuna kadar her ürün tek tek, özenle hazırlanıyor. Çünkü gerçek lezzet, emeğin ve kaliteli malzemenin birleştiği yerde ortaya çıkar. Her lokmada tazeliği, her üründe imzamızı hissedeceksiniz — kendinize ayırdığınız en güzel molada.",
    // Logo döngü renkleri (cream zeminde okunur, sıcak + tek sage vurgu)
    donguRenkler: [
      "#C4863A", "#B5622E", "#567F4C", "#2A2119", "#C9922E",
    ],
  },

  /* ─── Müşteri Yorumları — gerçek Google verisi ─── */
  musteriYorumlari: {
    googleOrtalaması: 4.5,
    yorumSayisi: 151,
    googleYorumUrl: "https://maps.app.goo.gl/i3zZWAmoNyHowALn6",
    yorumlar: [
      {"isim": "Serdar Y.", "sure": "", "puan": 5, "yorum": "Tuzlu yiyecekler harikaydı. Tatlıları iyiydi. Her şey çok lezzetli görünüyor. Çalışanlar çok iyi. Küçük bir yer. Bence masaya gönderilen ve sesli uyarı yapan sisteme hiç gerek yok. Zaten 10 tane masa var. Bahçesi de küçük ama sevimli. Bir mama sandalyesi olsa iyi olur."},
      {"isim": "Gulen O.", "sure": "", "puan": 5, "yorum": "Uzun zamandır yedigimiz en lezzetli ürünler çok kaliteli . Çalışanlar çok güleryüzlü başarıllar diliyoruz."},
      {"isim": "ö. E.", "sure": "", "puan": 5, "yorum": "Mutlaka gidip görülmesi gereken bir işletme, biz aşırı memnun kaldık, dubai roll , lotuslu roll harıkaydı. Kruvasan NewYorkroll de çok başarılı içi full çikolata"},
      {"isim": "Gülnur T.", "sure": "", "puan": 5, "yorum": "Kruvasan ve cinnamon roll deneme fırsatı buldum, çok beğendim Mekan da çok güzel, keyifle oturulabilen bir yer"},
      {"isim": "Beyza U.", "sure": "", "puan": 5, "yorum": "yedigim her sey cok lezzetli ve taptazeydi gunluk yapildigi belliydi tatlilarin seker orani falan cok iyi ayarlanmisti hic baymiyordu calisan hanimefendilerde gayet guler yuzluydu kesin tekrar gelecegim"},
      {"isim": "Zeynep G.", "sure": "", "puan": 5, "yorum": "Birçok ülke gezmiş olmama rağmen hayatımda daha iyi bir tatlı yemedim, dünyada bir numara. Kesinlikle gidin asla pişman olmazsınız. Tatlılar da çok hafif bu arada insanın yedikçe yiyesi geliyor 😋 …"},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Great service, delicious desserts make it perfect place to spend your evening"},
      {"isim": "Canan B.", "sure": "", "puan": 5, "yorum": "Roll kruvasan için Ankara’da çok yer baktık buraya denk geldik. Dün akşam saatlerinde gittiğimizde kalmamıştı bugün 1 gibi gittiğimizde alabildik. Hazır olmamasına rağmen bizi kırmayıp hazırladılar. Hem kruvasan hem de tiramisu aldık özellikle kruvazema bayıldık çikolatasından hamurun çıtır çıtırlığına kadar herşey çok güzeldi. Tiramisu da güzeldi fakat o daha soğuk havaların tatlısı gibi. Ama genel olarak çok beğendik. İçi keşke daha büyük olsa."},
      {"isim": "Reyhan E.", "sure": "", "puan": 5, "yorum": "Güler yüzlü çalışanlarıyla eksiksiz hizmet veren kaliteli mekan . Leziz tatlar durağı…"},
      {"isim": "Bengü A.", "sure": "", "puan": 5, "yorum": "Instagramda karşımıza çıktıktan sonra bu hafta sonu gittik ve Ankaradaki favori mekanlarımızdan oldu. Biz iki kişi orman meyveli ve peynirli füme etli cinnamon roll ve ıspanaklı kiş tercih ettik hepsi çok güzel ve gayet doyurucuydu, çalışanlar da çok ilgili ve güler yüzlü. Tek kötü yanı sadece hafta sonu açık olmalarıydı onu da sanırım değiştiriyorlar. Herkese öneririm"},
      {"isim": "Melih D.", "sure": "", "puan": 5, "yorum": "Kruvasanları harikaydı, görseldeki haliyle dolu dolu bir kruvasan yiyebildim. Tatlı ve tuzlu alternatifleri çok iyi. Çeşitleriyle mest olduk 🌺 …"},
      {"isim": "ibrahim D.", "sure": "", "puan": 5, "yorum": "Tatlılar harika. Hiç bir şekilde kesmiyor. Orman meyveli rolle bayıldım. Bir öğle arasında veya aksam iş çıkışı arkadaşlarla gelinip hos sohbet ve güzel bir muzik eşliğinde eşsiz tatları sizde denemelisiniz. Ek olarak menüne bir tadım tabağı olmasını istiyoruz. Emeğinize sağlık. Güler yüzlü personeli ile damak tadiniza uygun lezzetleri sizde denemelisiniz"},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Kafe gerçekten çok özenle dizayn edilmiş, insanın içini açan bir ortamı var. Çalışanlar da oldukça güler yüzlü ve ilgiliydi. Ürünlerin günlük ve taze hazırlanıyor olması ayrıca güzel bir detay, tezgâh da resmen göz kamaştırıyor. Biz orman meyveli tart denedik, üzerinde İtalyan kreması vardı, gerçekten çok farklı ve özel bir lezzetti. Bir de füme sandviç aldık, içindeki sosu inanılmaz yakışmıştı. Kısacası hem lezzet hem atmosfer olarak çok keyif aldık. Gönül rahatlığıyla herkese tavsiye ederim :)"},
      {"isim": "Ömer G.", "sure": "", "puan": 5, "yorum": "Bir çok tatlıyı deneme şansım oldu, hepsi inanılmaz lezzetliydi. Çalışanlar çok kibar ve güleryüzlü. Kendinizi evinizin arka bahçesinde hissetmek istiyorsanız muhakkak ziyaret edin."},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Çok samimi bir ortamı var 🌸 Ürünler çok lezzetli, sahipleri ise inanılmaz güler yüzlü. Kendinizi evinizde gibi hissediyorsunuz 😍 Sandviçleri ve browni favorim 😉 …"},
      {"isim": "köksal", "sure": "", "puan": 5, "yorum": "Yeni Dostlarınızla veya ailenizle gelip kaliteli ve sessiz sakin vakit geçirebileceğiniz bir yer. Hem tatlıları hem tuzluları çok beğendik. Sandviçleri çok güzeldi."},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Cok lezzetli, kullanilan urun cok kaliteli, calisanlar cok guler yuzlu. Urunler taze ve paketlemesi de cok guzel. Tatlilarin sekeri cok yerinde hic fazla degil tebrikler"},
      {"isim": "Eda N.", "sure": "", "puan": 5, "yorum": "Gerçekten harika bir yer! Mekanın hijyeni, tatlıların tadı ve ilgileri gayet güzeldi. kesinlikle tavsiyedir bu yüzden beş yıldızzzzz"},
      {"isim": "KUDRET", "sure": "", "puan": 5, "yorum": "Yeni Beklentimin çok üstünde şık bir butik olmuş. Yediğimiz her şey parasına değdi çünkü porsiyonlar çok büyük"},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Konsepti olsun lezzetleri olsun çok farklı ve keyifli bir yer. Bir de espresso bazlı kahveleri olsa süper olur. Tam kahvaltı mekanı"},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Çalışanlar çok güler yüzlü. Ürünler gerçekten çok güzel görünüyor. Özellikle kruvasan çok lezzetliydi. Diğer ürünleri de denemek için sabırsızlanıyorum."},
      {"isim": "sueda E.", "sure": "", "puan": 5, "yorum": "Ürünler inanılmaz lezzetliydi. Taze ve kaliteliydi bir çok ürünü denedik ve bayıldık. Bundan sonra favori mekanımız burasıdır😋🤍 …"},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "I recently visited a local bakery and had such a great experience that I had to share. From the moment I walked in, the warm, inviting aroma of freshly baked bread and pastries made the place feel cozy and welcoming. The display cases were beautifully arranged, filled with everything from flaky croissants to decadent cakes, all looking incredibly fresh and tempting. I decided to try a classic croissant and a slice of chocolate cake. The croissant was perfectly golden and crisp on the outside, while soft and buttery on the inside—exactly what you’d hope for. The chocolate cake was rich without being overly sweet, with a smooth, creamy frosting that balanced it perfectly. Overall, this bakery is a hidden gem. Whether you’re stopping by for a quick treat or picking up something special for an occasion, it’s definitely worth a visit. I’ll be coming back for sure!"},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Bol peynirli Roll ve Lotuslu Cinnamon roll denedim. İkiside harikaydı. Filtre kahveleride lezzetli. Yemyeşil bahçeli hoş bir kafe."},
      {"isim": "emine K.", "sure": "", "puan": 5, "yorum": "Nereden başlasam bilmiyorum EFSANEEE🎉 tazecik sandviçleri tertemiz mekan,nezih ve güleryüzlü samimi bir ortam hele tiramisuuu bayıldım mutlaka gidip görülesi bir yer 10 üzerinden 10 diyorum🤗 …"},
      {"isim": "Pelin S.", "sure": "", "puan": 5, "yorum": "harika bir lezzet. özellikle tatli ve tuzlu uyumuna bayildik. haftasonu vaktiniz varsa kesinlikle denemenizi öneriyorum. ayrıca iki kadin kurucusu olmasi mükemmel 🙏🏻🙏🏻 …"},
      {"isim": "bayram K.", "sure": "", "puan": 5, "yorum": "Pazar kahvaltısı için gitmiştik, vaktimiz çok keyifli geçti. Bölgenin burası gibi naif işletmelere ihtiyacı vardı. Browniesi çok iyi!!!"},
      {"isim": "Yusuf Ş.", "sure": "", "puan": 5, "yorum": "Füme etli sandvicleri harikaydı Ankara'da böyle bir mekan başka bir yerde yok lakin mağazaları küçük"},
      {"isim": "bektasberkay E.", "sure": "", "puan": 5, "yorum": "Haftasonu kız arkadaşım ile gittik , çalışanlar güler yüzlüydü lezzetler ise harikaydı"},
      {"isim": "Omer K.", "sure": "", "puan": 5, "yorum": "Humuslu tart ve tiramisulu roll yedim. Hem kahveleri hem ürünler çok lezzetliydi. Butik ve samimi güzel bir mekandı."},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Ürünler tam bir görsel şölen , hangisini deneyecegımızı sasırdık , orman meyveli ve lotuslu cinnamon roll mükemmellll"},
      {"isim": "Damla T.", "sure": "", "puan": 5, "yorum": "Füme etli roll deneyimledim. Ankara’da yediğim en iyi ürünlerden birisi. Yemyeşil ve güzel oturma alanı vardı. Tavsiye edilir"},
      {"isim": "gökhan T.", "sure": "", "puan": 5, "yorum": "Füme etli Sandviç harikaydı. Üstüne birde Orman meyveli cinnamon roll yedim. Ellerinize sağlık"},
      {"isim": "kevser B.", "sure": "", "puan": 5, "yorum": "Henüz gitme imkanım olmadı arkadaşlarım hepsi çok metettiler bende en kısa zamanda gidip bu güzel tatları kuzişlerimle tatmak istiyorum."},
      {"isim": "Hasan H.", "sure": "", "puan": 5, "yorum": "Eşimle Instagram’da görüp geldik. Ankara’da bu kadar kaliteli mekanların olması gerçekten sevindirici. Yurt dışındaki kafelerin birebir atmosferi yakalanmış; insanın enerjisi değişiyor. Orman meyveli cinnamon roll ve kruvasan denedik, ikisi de oldukça başarılıydı. Personel de son derece güler yüzlüydü. Kesinlikle tavsiye ederim, bizim favori mekanlarımızdan biri oldu."},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Aşırı lezzetli kaliteli hizmet leziz ürünler kesinlikle tavsiye ederim"},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Ürünler çok iyi , lezzetli , kesinlikle deneyin tart ve cinnmon roll fazla güzel"},
      {"isim": "Ayse A.", "sure": "", "puan": 5, "yorum": "Kızlarla geldik ,Personeller güler yüzlüydü tarçınlı kek, orman meyveli tart ve browniye bayıldık"},
      {"isim": "Byftek B.", "sure": "", "puan": 5, "yorum": "Müthiş lezzet rahat ortam Kaliteli ürün tavsiyedir...."},
      {"isim": "Mustafa D.", "sure": "", "puan": 5, "yorum": "Kütahya'dan bu lezzetler için geldim.Geldigimize değdi. Füme etli Sandwich ve tiramisulu roll harikaydi"},
      {"isim": "Tülay D.", "sure": "", "puan": 5, "yorum": "Oğlum kuruvasan ı çok beğendi. İçi okadar dolgun ve lezzetliydiki bayıldım."},
      {"isim": "mine C.", "sure": "", "puan": 5, "yorum": "Sıcak, samimi ve çok zarif bir mekan. Seri üretim yapan yerlerden sonra buradaki butik dokunuşlar çok leziz geldi. Hem sunumlar çok şık hem de içerideki o taze pişmiş hamur işi kokusu sizi mest ediyor... Özellikle browni inanılmaz leziz !!!!! Favori tatlıcı listemde ilk sıraya yerleşti. Herkese tavsiye ederim!"},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Orman meyveli tartı çok taze idi mekan dekorasyon düzeni çok tatlıydı"},
      {"isim": "Alper D.", "sure": "", "puan": 5, "yorum": "Herşeyiyle mükemmel, taptaze ve çok lezzetli tatlıları, kesinlikle tavsiye ederim."},
      {"isim": "Deniz A.", "sure": "", "puan": 5, "yorum": "Tiramisulu cinnamon roll çok lezzetliydi, harikaydı çok memnun kaldım kesinlikle tavsiye ederim."},
      {"isim": "Ege G.", "sure": "", "puan": 5, "yorum": "Dubai çikolatalı cinnamon roll ve brownie ye bayıldım. Küçğk tatlı bir işletme."},
      {"isim": "furkan A.", "sure": "", "puan": 5, "yorum": "Tereyağlı ve tarçınlı hamuruyla lezzetli tatlıları var"},
      {"isim": "Samet U.", "sure": "", "puan": 5, "yorum": "New York roll kruvasan yedim çok iyiydi. İçi bu kadar nutella dolu olan başka kruvasan yememiştim."},
      {"isim": "Zümray K.", "sure": "", "puan": 5, "yorum": "Tiramisulu cinnamon rolle bayıldım. Personel çok ilgili ve güler yüzlüydü."},
      {"isim": "Gökberk", "sure": "", "puan": 5, "yorum": "Cozy place with smiling faces, incredible pastry and baked goods, all are home made with care :))"},
      {"isim": "Ercin T.", "sure": "", "puan": 5, "yorum": "Hic beklemedigim kadar guzel, tesekkuler bu lezzet icin :)"},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Orman meyveli cinnamon roll efsaneydi. Çocuklarımda çok sevdi."},
      {"isim": "Boğaç H.", "sure": "", "puan": 5, "yorum": "Fındık kremalı ve çikolatalı kek favorimdir, cidden herhangi almalısınız , hafta sonu bize yetmiyor"},
      {"isim": "Ömer K.", "sure": "", "puan": 5, "yorum": "Kedibatmaz’dan sonra ömrümde yediğim en harika tatlılar. Bir gurme olarak Kedibatmazı da menünüze eklemeniz tavsiyemdir."},
      {"isim": "Selim Y.", "sure": "", "puan": 5, "yorum": "Bir kez ziyaret ettim işletme sahiplerinin güleryüzü, ürünlerin lezzeti ve kalitesi mükemmel 🙂 bu haftasonunu sabırsızlıkla bekliyorum 🥐 …"},
      {"isim": "aslan K.", "sure": "", "puan": 5, "yorum": "Vişneli brownie ve limonlu cinnamon roll yedim. Güzeldi."},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Turkiye de yediğim en iyi tatlilardan biriydi burasi, çok güzel"},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Kruvasan çok hafifti.Ankara'da yediklerim arasında en iyisi.En güzel yanı ise evime çok yakın"},
      {"isim": "Furkan Y.", "sure": "", "puan": 5, "yorum": "Meyveli ve kremalı kruvasan bambaşka seviye."},
      {"isim": "Emin Ö.", "sure": "", "puan": 5, "yorum": "Paket aldık çok güzeldi. Yanar"},
      {"isim": "Davut Y.", "sure": "", "puan": 5, "yorum": "Sandiviçler ne öyle yaa mükemmel"},
      {"isim": "Google Kullanıcısı", "sure": "", "puan": 5, "yorum": "Teşekkürler tattığımız herşey dahiyaneydi."},
      {"isim": "Ege V.", "sure": "", "puan": 5, "yorum": "Sandviçleri, çay güzeldi."},
      {"isim": "Fatih H.", "sure": "", "puan": 5, "yorum": "Lezzetli ve çok kaliteli"},
      {"isim": "Oguzhan K.", "sure": "", "puan": 5, "yorum": "Best or nothing 😋 🤌 …"},
      {"isim": "buğra E.", "sure": "", "puan": 5, "yorum": "Kuruvasan çok güzeldi"},
      {"isim": "GÜLEN D.", "sure": "", "puan": 5, "yorum": "Yeni Başarılı bir işletme"},
      {"isim": "Ayşe O.", "sure": "", "puan": 5, "yorum": "Yeni Sarımsaklı ekmek, fümeli roll, yaban mersinli kek ve dubai roll denedik. Her birinin lezzeti , tazeliği harikaydı. İşleten hanımefendiler, çok ilgililer, güler yüzlüler. Şirin bir mekan."},
    ],
  },

  /* ─── Sosyal Medya ─── */
  sosyalMedya: {
    instagramHandle: "@aromeankara",
    instagramUrl: "https://instagram.com/aromeankara",
    yazılar: ["Şöyle tezgahlara bayılıyoru...", "Arome’de her sey el yapimi,...", "Arome’de her şey el yapımı", "Arome’de her sey el yapimi", "Arome Tezgahı 🤎", "@aromeankara ‘da tezgâhın ö...", "Müjde! 🎉", "Arome’da her şey el yapımı,...", "Açıldık 🩶", "Cumartesi planı belli:", "#keşfet", "🥕Havuç, ceviz ve tarçının e..."],
    gorseller: ["/sosyal/reel_1.jpg", "/sosyal/reel_2.jpg", "/sosyal/reel_3.jpg", "/sosyal/reel_4.jpg", "/sosyal/reel_5.jpg", "/sosyal/reel_6.jpg", "/sosyal/reel_7.jpg", "/sosyal/reel_8.jpg", "/sosyal/reel_9.jpg", "/sosyal/reel_10.jpg", "/sosyal/reel_11.jpg", "/sosyal/reel_12.jpg"] as string[],
    videolar: ["/sosyal/reel_1.mp4", "/sosyal/reel_2.mp4", "/sosyal/reel_3.mp4", "/sosyal/reel_4.mp4", "/sosyal/reel_5.mp4", "/sosyal/reel_6.mp4", "/sosyal/reel_7.mp4", "/sosyal/reel_8.mp4", "/sosyal/reel_9.mp4", "/sosyal/reel_10.mp4", "/sosyal/reel_11.mp4", "/sosyal/reel_12.mp4"] as string[],
    placeholderRenkler: [
      "#1C1B19", "#2B5540", "#4A3527", "#C7A17A",
      "#3A2E24", "#2B3A2E", "#8A6D4A", "#241E16",
    ],
  },

} as const;

export default CONFIG;
