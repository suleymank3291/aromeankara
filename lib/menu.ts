// AUTO: menü verisi (scrape → dedup → slug). Elle düzenleme yerine menu-scrap/ akışını kullan.

export type Urun = {
  ad: string; slug: string; fiyat: string; aciklama: string; gorsel: string; yeni: boolean;
};
export type Kategori = { ad: string; urunler: Urun[] };

export const MENU: Kategori[] = [
  { ad: "Kruvasanlar", urunler: [
    { ad: "Sade Kruvasan", slug: "sade-kruvasan", fiyat: "260 TL", aciklama: "Adet olarak servis edilir.", gorsel: "/menu/sade-kruvasan.jpg", yeni: false },
    { ad: "Füme Etli & Cheddarlı Kruvasan", slug: "fume-etli-cheddarli-kruvasan", fiyat: "590 TL", aciklama: "Füme dana eti, kaşar peyniri, cheddar peyniri", gorsel: "/menu/fume-etli-cheddarli-kruvasan.jpg", yeni: false },
    { ad: "Kremalı Meyveli Kruvasan", slug: "kremali-meyveli-kruvasan", fiyat: "590 TL", aciklama: "Çilek, muz, çikolata sosu", gorsel: "/menu/kremali-meyveli-kruvasan.jpg", yeni: false },
    { ad: "Kremalı Kruvasan", slug: "kremali-kruvasan", fiyat: "590 TL", aciklama: "", gorsel: "", yeni: true },
    { ad: "NewYork Roll Kruvasan", slug: "newyork-roll-kruvasan", fiyat: "580 TL", aciklama: "İçi nutella dolu, taze fıstıklı veya bademli new york roll kruvasan", gorsel: "/menu/newyork-roll-kruvasan.jpg", yeni: true },
  ]},
  { ad: "Tuzlu Rolls", urunler: [
    { ad: "Bol Peynirli Roll", slug: "bol-peynirli-roll", fiyat: "580 TL", aciklama: "Peynir", gorsel: "/menu/bol-peynirli-roll.jpg", yeni: false },
    { ad: "Füme Etli Roll", slug: "fume-etli-roll", fiyat: "590 TL", aciklama: "Tütsülenmiş füme et, krem peynir, özel sos", gorsel: "/menu/fume-etli-roll.jpg", yeni: false },
  ]},
  { ad: "Tatlı Rolls", urunler: [
    { ad: "Orman Meyveli Cinnamon Roll", slug: "orman-meyveli-cinnamon-roll", fiyat: "590 TL", aciklama: "Orman meyveleri, tarçın, şeker", gorsel: "/menu/orman-meyveli-cinnamon-roll.jpg", yeni: false },
    { ad: "Dubai Çikolatalı Cinnamon Roll", slug: "dubai-cikolatali-cinnamon-roll", fiyat: "620 TL", aciklama: "Adet olarak servis edilir.", gorsel: "/menu/dubai-cikolatali-cinnamon-roll.jpg", yeni: false },
    { ad: "Lotus'lu Cinnamon Roll", slug: "lotus-lu-cinnamon-roll", fiyat: "590 TL", aciklama: "Lotus bisküvi, krema", gorsel: "/menu/lotus-lu-cinnamon-roll.jpg", yeni: false },
    { ad: "Tiramisulu Cinnamon Roll", slug: "tiramisulu-cinnamon-roll", fiyat: "570 TL", aciklama: "Krema, tarçın, kakao", gorsel: "/menu/tiramisulu-cinnamon-roll.jpg", yeni: false },
    { ad: "Limonlu Roll", slug: "limonlu-roll", fiyat: "570 TL", aciklama: "Adet olarak servis edilir.", gorsel: "/menu/limonlu-roll.jpg", yeni: false },
    { ad: "Antep Fıstıklı Rulo", slug: "antep-fistikli-rulo", fiyat: "620 TL", aciklama: "", gorsel: "", yeni: true },
    { ad: "Ferrerolu Rulo", slug: "ferrerolu-rulo", fiyat: "590 TL", aciklama: "", gorsel: "", yeni: true },
  ]},
  { ad: "Tuzlu Lezzetler", urunler: [
    { ad: "Ispanaklı Kiş", slug: "ispanakli-kis", fiyat: "550 TL", aciklama: "Dilim olarak servis edilir.", gorsel: "/menu/ispanakli-kis.jpg", yeni: false },
  ]},
  { ad: "Sandviçler", urunler: [
    { ad: "Füme Etli Sandviç", slug: "fume-etli-sandvic", fiyat: "590 TL", aciklama: "Taze baget ekmek, füme et, kaşar peynir, domates, özel sos", gorsel: "/menu/fume-etli-sandvic.jpg", yeni: true },
    { ad: "Peynirli Sandviç", slug: "peynirli-sandvic", fiyat: "570 TL", aciklama: "Taze baget ekmek, kaşar peynir, cheddar peyniri, domates, salatalık, özel sos", gorsel: "/menu/peynirli-sandvic.jpg", yeni: true },
  ]},
  { ad: "Tatlılar", urunler: [
    { ad: "Çikolatalı Frambuazlı Brownie", slug: "cikolatali-frambuazli-brownie", fiyat: "560 TL", aciklama: "Bitter çikolata", gorsel: "/menu/cikolatali-frambuazli-brownie.jpg", yeni: false },
    { ad: "Meyveli Tart", slug: "meyveli-tart", fiyat: "550 TL", aciklama: "Orman meyveleri, pastacı kreması", gorsel: "/menu/meyveli-tart.jpg", yeni: false },
  ]},
  { ad: "Kekler", urunler: [
    { ad: "Yaban Mersinli Kremalı Kek", slug: "yaban-mersinli-kremali-kek", fiyat: "380 TL", aciklama: "Yaban mersini", gorsel: "/menu/yaban-mersinli-kremali-kek.jpg", yeni: false },
    { ad: "Fındık Kremalı Bol Fındıklı Kek", slug: "findik-kremali-bol-findikli-kek", fiyat: "380 TL", aciklama: "Dilim olarak servis edilir.", gorsel: "/menu/findik-kremali-bol-findikli-kek.jpg", yeni: false },
    { ad: "Brownie Frambuazlı Kek", slug: "brownie-frambuazli-kek", fiyat: "550 TL", aciklama: "Dilim olarak servis edilir.", gorsel: "/menu/brownie-frambuazli-kek.jpg", yeni: false },
    { ad: "Havuçlu Kremalı Kek", slug: "havuclu-kremali-kek", fiyat: "380 TL", aciklama: "Bol cevizli ve bol kremalı kek", gorsel: "/menu/havuclu-kremali-kek.jpg", yeni: true },
  ]},
  { ad: "İçecekler", urunler: [
    { ad: "Filtre Kahve", slug: "filtre-kahve", fiyat: "230 TL", aciklama: "Sıcak servis edilir.", gorsel: "/menu/filtre-kahve.jpg", yeni: false },
    { ad: "Çay", slug: "cay", fiyat: "160 TL", aciklama: "Sıcak servis edilir.", gorsel: "/menu/cay.jpg", yeni: false },
    { ad: "Portakal Suyu", slug: "portakal-suyu", fiyat: "280 TL", aciklama: "Soğuk servis edilir.", gorsel: "/menu/portakal-suyu.jpg", yeni: false },
    { ad: "Uludağ Premium Soda", slug: "uludag-premium-soda", fiyat: "90 TL", aciklama: "Cam şişe", gorsel: "/menu/uludag-premium-soda.jpg", yeni: false },
    { ad: "Uludağ Premium Su", slug: "uludag-premium-su", fiyat: "70 TL", aciklama: "Cam şişe", gorsel: "/menu/uludag-premium-su.jpg", yeni: false },
  ]},
];

export const MENU_DUZ: Urun[] = MENU.flatMap((k) => k.urunler);