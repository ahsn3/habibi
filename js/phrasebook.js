// Habibi phrasebook — extra Egyptian Arabic (Masri) phrases and words for the translator demo.
// Same shape as PHRASES in data.js: keys = Turkish ways to say it; gender "listener" | "speaker" | null.

export const CATEGORIES = [
  { id: "Selamlaşma", icon: "smile" },
  { id: "Tanışma", icon: "users" },
  { id: "Temel", icon: "sparkles" },
  { id: "Sohbet", icon: "message" },
  { id: "Duygular", icon: "heart" },
  { id: "Yemek", icon: "gift" },
  { id: "Alışveriş", icon: "zap" },
  { id: "Ulaşım", icon: "map" },
  { id: "Otel", icon: "home" },
  { id: "Acil", icon: "info" }
];

// Category for the original 42 phrases in data.js, by their first key.
export const BASE_CATS = {
  "merhaba": "Selamlaşma", "hoş geldin": "Selamlaşma", "günaydın": "Selamlaşma", "iyi akşamlar": "Selamlaşma", "iyi geceler": "Selamlaşma",
  "nasılsın": "Selamlaşma", "iyiyim": "Selamlaşma", "hoşça kal": "Selamlaşma", "yarın görüşürüz": "Selamlaşma",
  "adın ne": "Tanışma", "memnun oldum": "Tanışma", "türkiyeliyim": "Tanışma", "nerelisin": "Tanışma",
  "teşekkür ederim": "Temel", "rica ederim": "Temel", "lütfen": "Temel", "kusura bakma": "Temel", "tamam": "Temel", "hadi": "Temel",
  "inşallah": "Temel", "cidden mi": "Sohbet", "evet": "Temel", "hayır": "Temel", "anlamıyorum": "Temel", "tekrar eder misin": "Temel", "canım": "Duygular",
  "kahve istiyorum": "Yemek", "çay istiyorum": "Yemek", "su istiyorum": "Yemek", "hesap lütfen": "Yemek", "afiyet olsun": "Yemek", "açım": "Yemek",
  "bu kaç para": "Alışveriş", "çok pahalı": "Alışveriş", "metro nerede": "Ulaşım", "tuvalet nerede": "Ulaşım",
  "yorgunum": "Duygular", "mutluyum": "Duygular", "seni seviyorum": "Duygular", "çok güzel": "Duygular", "geçmiş olsun": "Duygular", "doğum günün kutlu olsun": "Duygular"
};

const L = (m, f) => ({ m: { ar: m[0], tl: m[1] }, f: { ar: f[0], tl: f[1] } });

export const MORE_PHRASES = [
  // ---------- Selamlaşma ----------
  { cat: "Selamlaşma", keys: ["nasıl gidiyor", "ne var ne yok", "naber nasıl gidiyor"], ar: "إيه الأخبار؟", tl: "eh el-akhbar?", exp: "'Haberler ne?' Samimi bir hal hatır sorusu." },
  { cat: "Selamlaşma", keys: ["iyi günler"], gender: "listener", ...L(["نهارك سعيد", "naharak sa'id"], ["نهارك سعيد", "naharik sa'id"]), exp: "'Günün mutlu olsun.' Yazılış aynı, okunuş farklı." },
  { cat: "Selamlaşma", keys: ["iyi yolculuklar", "yolun açık olsun"], gender: "listener", ...L(["توصل بالسلامة", "tewsal bes-salama"], ["توصلي بالسلامة", "tewsali bes-salama"]), exp: "'Selametle var.' Yola çıkana söylenir." },
  { cat: "Selamlaşma", keys: ["selamünaleyküm", "selamun aleykum", "selam aleyküm"], ar: "السلام عليكم", tl: "es-salamu 'aleikum", exp: "Cevabı: 'we 'aleikum es-salam'. Mısır'da çok yaygın." },
  { cat: "Selamlaşma", keys: ["aleykümselam", "aleyküm selam"], ar: "وعليكم السلام", tl: "we 'aleikum es-salam", exp: "'Es-salamu 'aleikum'a verilen cevap." },
  { cat: "Selamlaşma", keys: ["görüşmek üzere", "sonra görüşürüz"], ar: "نتقابل بعدين", tl: "net'abel ba'dein", exp: "'Ba'dein' = sonra." },

  // ---------- Tanışma ----------
  { cat: "Tanışma", keys: ["kaç yaşındasın", "yaşın kaç"], gender: "listener", ...L(["عندك كام سنة؟", "'andak kam sana?"], ["عندك كام سنة؟", "'andik kam sana?"]), exp: "Kelimesi kelimesine 'kaç yılın var?'" },
  { cat: "Tanışma", keys: ["ne iş yapıyorsun", "mesleğin ne", "ne işle uğraşıyorsun"], gender: "listener", ...L(["بتشتغل إيه؟", "beteshtaghal eh?"], ["بتشتغلي إيه؟", "beteshtaghali eh?"]), exp: "'Ne çalışıyorsun?' Kadına sorarken sona -i eklenir." },
  { cat: "Tanışma", keys: ["öğrenciyim", "ben öğrenciyim"], gender: "speaker", ...L(["أنا طالب", "ana taleb"], ["أنا طالبة", "ana talba"]), exp: "Meslekler de konuşana göre değişir." },
  { cat: "Tanışma", keys: ["evli misin"], gender: "listener", ...L(["إنت متجوز؟", "enta metgawwez?"], ["إنتي متجوزة؟", "enti metgawweza?"]), exp: "Cevap: 'aywa, metgawwez' ya da 'la', lessa' (hayır, henüz değil)." },
  { cat: "Tanışma", keys: ["arapça öğreniyorum", "mısırca öğreniyorum", "mısır arapçası öğreniyorum"], ar: "بتعلم مصري", tl: "bat'allem masri", exp: "'Masri' hem Mısırlı hem Mısır lehçesi demek. Mısırlılar buna çok sevinir!" },
  { cat: "Tanışma", keys: ["biraz arapça konuşuyorum", "biraz arapça biliyorum"], ar: "بتكلم عربي شوية", tl: "batkallem 'arabi shwayya", exp: "'Shwayya' = biraz. Çok kullanışlı bir kelime." },
  { cat: "Tanışma", keys: ["türkçe biliyor musun", "türkçe konuşuyor musun"], gender: "listener", ...L(["بتتكلم تركي؟", "betetkallem torki?"], ["بتتكلمي تركي؟", "betetkallemi torki?"]), exp: "'Torki' = Türkçe / Türk." },
  { cat: "Tanışma", keys: ["ingilizce biliyor musun", "ingilizce konuşuyor musun"], gender: "listener", ...L(["بتتكلم إنجليزي؟", "betetkallem engelizi?"], ["بتتكلمي إنجليزي؟", "betetkallemi engelizi?"]), exp: "Turistik yerlerde çoğu kişi biraz İngilizce bilir." },
  { cat: "Tanışma", keys: ["mısırı seviyorum", "mısırı çok seviyorum"], ar: "بحب مصر أوي", tl: "bahebb Masr awi", exp: "'Masr' hem Mısır hem de Kahire için kullanılır!" },
  { cat: "Tanışma", keys: ["istanbulluyum", "istanbul'danım"], ar: "أنا من إسطنبول", tl: "ana men Istanbul", exp: "'Men' = -den. Her şehir için: ana men Ankara, ana men Izmir..." },

  // ---------- Temel ----------
  { cat: "Temel", keys: ["bilmiyorum"], ar: "معرفش", tl: "ma'rafsh", exp: "Olumsuzluk ma-...-sh kalıbıyla yapılır: 'a'raf (bilirim) → ma'rafsh." },
  { cat: "Temel", keys: ["biliyorum", "anladım biliyorum"], gender: "speaker", ...L(["عارف", "'aref"], ["عارفة", "'arfa"]), exp: "Konuşan kadınsa 'arfa olur." },
  { cat: "Temel", keys: ["sorun yok", "problem yok", "önemli değil"], ar: "مفيش مشكلة", tl: "mafish moshkela", exp: "'Mafish' = yok. Mısır'da her şeyin çaresi vardır." },
  { cat: "Temel", keys: ["tabii ki", "elbette", "tabii"], ar: "طبعاً", tl: "tab'an", exp: "Türkçedeki 'tabii' ile aynı kökten!" },
  { cat: "Temel", keys: ["belki"], ar: "يمكن", tl: "yemken", exp: "'Belki' ya da 'olabilir'." },
  { cat: "Temel", keys: ["maşallah"], ar: "ما شاء الله", tl: "ma sha' Allah", exp: "Türkçedeki gibi: bir şeyi beğenince ve nazardan korumak için." },
  { cat: "Temel", keys: ["bu ne demek", "ne demek bu"], ar: "يعني إيه ده؟", tl: "ya'ni eh da?", exp: "'Ya'ni' Türkçedeki 'yani' ile aynı kelime!" },
  { cat: "Temel", keys: ["arapçada nasıl denir", "mısırcada nasıl denir", "nasıl söylenir"], ar: "إزاي أقول ده بالمصري؟", tl: "ezzay a'oul da bel-masri?", exp: "'Ezzay' = nasıl. Öğrenirken en çok soracağın soru!" },
  { cat: "Temel", keys: ["yavaş konuşur musun", "daha yavaş", "yavaş söyler misin"], gender: "listener", ...L(["ممكن تتكلم بالراحة؟", "momken tetkallem bel-raha?"], ["ممكن تتكلمي بالراحة؟", "momken tetkallemi bel-raha?"]), exp: "'Bel-raha' = yavaşça, rahatça." },
  { cat: "Temel", keys: ["bir dakika", "bekle", "biraz bekle"], gender: "listener", ...L(["استنى شوية", "estanna shwayya"], ["استني شوية", "estanni shwayya"]), exp: "Kısa hali: 'sanya wahda' (bir saniye)." },
  { cat: "Temel", keys: ["acele et", "çabuk", "hızlı ol"], ar: "بسرعة!", tl: "be-sor'a!", exp: "'Sor'a' = hız." },
  { cat: "Temel", keys: ["geç kaldım", "geciktim"], ar: "اتأخرت", tl: "et'akhkhart", exp: "Özürle birlikte: 'ma'lesh, et'akhkhart'." },
  { cat: "Temel", keys: ["saat kaç"], ar: "الساعة كام؟", tl: "es-sa'a kam?", exp: "Cevap: 'es-sa'a talata' (saat üç). 'Kam' = kaç." },
  { cat: "Temel", keys: ["yemin ederim", "vallahi", "valla"], ar: "والله", tl: "wallahi", exp: "Mısırlılar cümlelerini 'wallahi' ile güçlendirmeyi sever." },
  { cat: "Temel", keys: ["aynen", "kesinlikle", "tam olarak"], ar: "بالظبط", tl: "bezzabt", exp: "'Tam olarak, aynen öyle.'" },
  { cat: "Temel", keys: ["gel", "buraya gel"], gender: "listener", ...L(["تعالى", "ta'ala"], ["تعالي", "ta'ali"]), exp: "Emir kipi dinleyene göre değişir: kadına sona -i gelir." },
  { cat: "Temel", keys: ["dikkat et", "kendine dikkat et"], gender: "listener", ...L(["خلي بالك", "khalli balak"], ["خلي بالك", "khalli balek"]), exp: "'Aklını tut.' Yazılış aynı, okunuş farklı." },

  // ---------- Sohbet ----------
  { cat: "Sohbet", keys: ["ne yapıyorsun", "napıyorsun", "ne yapıyorsun şu an"], gender: "listener", ...L(["بتعمل إيه؟", "bete'mel eh?"], ["بتعملي إيه؟", "bete'mili eh?"]), exp: "'Şu an ne yapıyorsun?' Hal hatır için de kullanılır." },
  { cat: "Sohbet", keys: ["nereye gidiyorsun"], gender: "listener", ...L(["رايح فين؟", "rayeh fein?"], ["رايحة فين؟", "rayha fein?"]), exp: "'Rayeh' = gidiyor. Kadına 'rayha'." },
  { cat: "Sohbet", keys: ["eve gidiyorum"], gender: "speaker", ...L(["أنا مروّح", "ana mrawwah"], ["أنا مروّحة", "ana mrawwaha"]), exp: "'Mrawwah' tek kelimeyle 'eve dönüyorum' demek." },
  { cat: "Sohbet", keys: ["hava nasıl"], ar: "الجو عامل إيه؟", tl: "eg-gaww 'amel eh?", exp: "'Hava nasıl yapıyor?' — tıpkı insana sorar gibi!" },
  { cat: "Sohbet", keys: ["hava çok sıcak", "bugün hava çok sıcak", "çok sıcak"], ar: "الجو حر أوي", tl: "eg-gaww harr awi", exp: "Kahire yazında en çok duyacağın cümle." },
  { cat: "Sohbet", keys: ["hava soğuk", "çok soğuk", "üşüyorum"], ar: "الجو برد", tl: "eg-gaww bard", exp: "'Bard' = soğuk (hava). Soğuk içecek için 'sa'e''." },
  { cat: "Sohbet", keys: ["şaka yapıyorum", "şaka şaka"], ar: "بهزر", tl: "bahazzar", exp: "'Hazar' = şaka. 'Enta bethazzar?' = Şaka mı yapıyorsun?" },
  { cat: "Sohbet", keys: ["çok komik", "çok güldüm"], ar: "ده بيضحك أوي", tl: "da beyeddahhak awi", exp: "Mısırlılar Arap dünyasının en esprili halkı olarak bilinir." },
  { cat: "Sohbet", keys: ["yok artık", "hadi ya", "olamaz"], ar: "لا يا شيخ!", tl: "la ya sheikh!", exp: "Şaşkınlık ya da inanmama. Kelimesi kelimesine 'yok ya şeyh!'" },
  { cat: "Sohbet", keys: ["tebrikler", "tebrik ederim"], ar: "مبروك!", tl: "mabrouk!", exp: "Cevabı: 'allah yebarek fik' (Allah seni de kutsasın)." },
  { cat: "Sohbet", keys: ["iyi şanslar", "bol şans", "başarılar"], ar: "بالتوفيق", tl: "bet-tawfi'", exp: "Sınavdan, işten önce söylenir." },
  { cat: "Sohbet", keys: ["kolay gelsin"], gender: "listener", ...L(["ربنا معاك", "rabbena ma'ak"], ["ربنا معاكي", "rabbena ma'aki"]), exp: "'Allah seninle olsun.' Çalışan birine söylenir." },
  { cat: "Sohbet", keys: ["başın sağolsun"], gender: "listener", ...L(["البقية في حياتك", "el-ba'eyya f-hayatak"], ["البقية في حياتك", "el-ba'eyya f-hayatik"]), exp: "Taziye sözü. Cevabı: 'hayatak el-ba'eyya'." },
  { cat: "Sohbet", keys: ["endişelenme", "merak etme", "korkma"], gender: "listener", ...L(["متقلقش", "mate'la'sh"], ["متقلقيش", "mate'la'eesh"]), exp: "Olumsuz emir: ma-...-sh. Kadına sona -i eklenir." },
  { cat: "Sohbet", keys: ["sakin ol"], gender: "listener", ...L(["اهدى", "ehda"], ["اهدي", "ehdi"]), exp: "Tartışma uzarsa: 'ehda shwayya' (biraz sakin ol)." },

  // ---------- Duygular ----------
  { cat: "Duygular", keys: ["seni özledim", "özledim"], gender: "listener", ...L(["وحشتني", "wahashtani"], ["وحشتيني", "wahashtini"]), exp: "Kelimesi kelimesine 'bana yabani geldin' — yani yokluğun zor geldi." },
  { cat: "Duygular", keys: ["çok güzelsin", "çok yakışıklısın"], gender: "listener", ...L(["إنت حلو أوي", "enta helw awi"], ["إنتي حلوة أوي", "enti helwa awi"]), exp: "'Helw' hem güzel hem tatlı demek." },
  { cat: "Duygular", keys: ["üzgünüm", "üzüldüm", "moralim bozuk"], gender: "speaker", ...L(["أنا زعلان", "ana za'lan"], ["أنا زعلانة", "ana za'lana"]), exp: "'Za'lan' hem üzgün hem kırgın anlamında." },
  { cat: "Duygular", keys: ["sıkıldım", "canım sıkılıyor"], gender: "speaker", ...L(["أنا زهقان", "ana zah'an"], ["أنا زهقانة", "ana zah'ana"]), exp: "Çok sıkıldıysan: 'zah'an awi'." },
  { cat: "Duygular", keys: ["hastayım", "kendimi iyi hissetmiyorum"], gender: "speaker", ...L(["أنا عيان", "ana 'ayyan"], ["أنا عيانة", "ana 'ayyana"]), exp: "Karşılık olarak 'salamtak/salamtik' (geçmiş olsun) duyarsın." },
  { cat: "Duygular", keys: ["korkuyorum", "korktum"], gender: "speaker", ...L(["أنا خايف", "ana khayef"], ["أنا خايفة", "ana khayfa"]), exp: "'Khayef men...' = ...den korkuyorum." },
  { cat: "Duygular", keys: ["heyecanlıyım"], gender: "speaker", ...L(["أنا متحمس", "ana metHammes"], ["أنا متحمسة", "ana metHammesa"]), exp: "Bir şeyi dört gözle bekliyorsan." },
  { cat: "Duygular", keys: ["benimle evlenir misin"], gender: "listener", ...L(["تتجوزني؟", "tetgawwezni?"], ["تتجوزيني؟", "tetgawwezini?"]), exp: "Dikkatli kullan habibi! 😄" },
  { cat: "Duygular", keys: ["seni seviyorum çok", "seni çok seviyorum"], gender: "listener", ...L(["بحبك أوي", "bahebbak awi"], ["بحبك أوي", "bahebbik awi"]), exp: "'Awi' = çok. Okunuş dinleyene göre değişir." },

  // ---------- Yemek ----------
  { cat: "Yemek", keys: ["menü lütfen", "menüyü alabilir miyim", "menü"], gender: "listener", ...L(["المنيو لو سمحت", "el-menu law samaht"], ["المنيو لو سمحتي", "el-menu law samahti"]), exp: "'Menu' Mısır'da da menü!" },
  { cat: "Yemek", keys: ["ne tavsiye edersin", "ne önerirsin"], gender: "listener", ...L(["تنصحني بإيه؟", "tensahni b-eh?"], ["تنصحيني بإيه؟", "tensahini b-eh?"]), exp: "Garsona ya da arkadaşına sorabilirsin." },
  { cat: "Yemek", keys: ["çok lezzetli", "çok güzel olmuş", "harika olmuş"], ar: "الأكل تحفة!", tl: "el-akl tohfa!", exp: "'Tohfa' = şaheser. Türkçedeki 'tuhfe' ile aynı kökten!" },
  { cat: "Yemek", keys: ["şekersiz", "şekersiz olsun"], ar: "من غير سكر", tl: "men gheir sokkar", exp: "'Men gheir' = -siz. Mısır çayı varsayılan olarak çok şekerlidir!" },
  { cat: "Yemek", keys: ["az şekerli", "az şeker"], ar: "سكر خفيف", tl: "sokkar khafif", exp: "Kahvede orta şekerli için: 'mazbout'." },
  { cat: "Yemek", keys: ["orta şekerli"], ar: "مظبوط", tl: "mazbout", exp: "Kahvede 'tam kıvamında' anlamında." },
  { cat: "Yemek", keys: ["vejetaryenim", "et yemiyorum"], gender: "speaker", ...L(["أنا نباتي", "ana nabati"], ["أنا نباتية", "ana nabateyya"]), exp: "Koşari ve ful tam sana göre!" },
  { cat: "Yemek", keys: ["acısız", "acı olmasın", "acı istemiyorum"], ar: "من غير شطة", tl: "men gheir shatta", exp: "'Shatta' = acı sos / acı biber." },
  { cat: "Yemek", keys: ["paket lütfen", "paket olsun", "götürmek için"], ar: "تيك أواي لو سمحت", tl: "take away law samaht", exp: "Evet, Mısır'da da İngilizcesi kullanılır." },
  { cat: "Yemek", keys: ["masa var mı", "iki kişilik masa", "iki kişiyiz"], ar: "فيه ترابيزة لاتنين؟", tl: "fih tarabeiza l-etnein?", exp: "'Tarabeiza' İtalyanca 'tavola'dan değil, Yunanca 'trapeza'dan gelir — Türkçede de 'trapez'!" },
  { cat: "Yemek", keys: ["doydum", "tokum"], ar: "شبعت", tl: "shbe't", exp: "Ev sahibi yine de ısrar edecektir: Mısır misafirperverliği!" },
  { cat: "Yemek", keys: ["ellerine sağlık", "eline sağlık"], gender: "listener", ...L(["تسلم إيدك", "teslam eidak"], ["تسلم إيدك", "teslam eidik"]), exp: "Yemeği yapana söylenir. Cevabı: 'w eidak' (senin de ellerin)." },
  { cat: "Yemek", keys: ["koşari istiyorum", "koşari"], gender: "speaker", ...L(["عايز كشري", "'ayez koshari"], ["عايزة كشري", "'ayza koshari"]), exp: "Koşari: pirinç, mercimek, makarna, nohut ve domates sosu. Mısır'ın milli yemeği!" },

  // ---------- Alışveriş ----------
  { cat: "Alışveriş", keys: ["indirim yapar mısın", "biraz indirim", "indirim"], gender: "listener", ...L(["ممكن تنزل شوية؟", "momken tenazzel shwayya?"], ["ممكن تنزلي شوية؟", "momken tenazzeli shwayya?"]), exp: "Han el-Halili'de pazarlık şarttır!" },
  { cat: "Alışveriş", keys: ["son fiyat ne", "son fiyat", "en son ne olur"], ar: "آخر كلام كام؟", tl: "akher kalam kam?", exp: "Kelimesi kelimesine 'son söz kaç?'" },
  { cat: "Alışveriş", keys: ["kartla ödeyebilir miyim", "kredi kartı geçiyor mu", "kart geçer mi"], ar: "ينفع أدفع بالفيزا؟", tl: "yenfa' adfa' bel-viza?", exp: "Mısır'da kredi kartına genel olarak 'viza' denir." },
  { cat: "Alışveriş", keys: ["sadece bakıyorum", "bakıyorum sadece"], ar: "بتفرج بس", tl: "batfarrag bas", exp: "Satıcılar ısrarcıysa çok işe yarar!" },
  { cat: "Alışveriş", keys: ["bunu alıyorum", "bunu alacağım", "bunu istiyorum"], ar: "هاخد ده", tl: "hakhod da", exp: "'Ha-' gelecek zaman ekidir: hakhod = alacağım." },
  { cat: "Alışveriş", keys: ["başka renk var mı", "farklı renk var mı"], ar: "فيه لون تاني؟", tl: "fih loun tani?", exp: "'Fih' = var. 'Tani' = başka/tekrar." },
  { cat: "Alışveriş", keys: ["daha büyük var mı", "büyük beden var mı"], ar: "فيه أكبر؟", tl: "fih akbar?", exp: "'Akbar' = daha büyük." },
  { cat: "Alışveriş", keys: ["daha küçük var mı", "küçük beden var mı"], ar: "فيه أصغر؟", tl: "fih asghar?", exp: "'Asghar' = daha küçük." },
  { cat: "Alışveriş", keys: ["fiş alabilir miyim", "fatura lütfen", "fiş"], ar: "ممكن الفاتورة؟", tl: "momken el-fatoura?", exp: "'Fatoura' Türkçedeki 'fatura' ile aynı!" },
  { cat: "Alışveriş", keys: ["üstü kalsın", "para üstü kalsın"], ar: "خلي الباقي", tl: "khalli el-ba'i", exp: "'Ba'i' = kalan, para üstü. Bahşiş ('ba'shish') Mısır'da çok yaygın." },

  // ---------- Ulaşım ----------
  { cat: "Ulaşım", keys: ["taksi çağırır mısın", "taksi lazım"], gender: "listener", ...L(["ممكن تطلبلي تاكسي؟", "momken totlobli taksi?"], ["ممكن تطلبيلي تاكسي؟", "momken totlobili taksi?"]), exp: "Kahire'de taksi pazarlığı binmeden önce yapılır." },
  { cat: "Ulaşım", keys: ["burada dur", "burada inebilirim", "kenarda dur"], ar: "على جنب هنا يا أسطى", tl: "'ala ganb hena ya osta", exp: "'Osta' = usta! Şoförlere böyle seslenilir — Türkçeden geçmiş bir kelime." },
  { cat: "Ulaşım", keys: ["ne kadar sürer", "kaç dakika sürer"], ar: "هياخد قد إيه؟", tl: "hayakhod 'add eh?", exp: "'Add eh' = ne kadar (süre/miktar)." },
  { cat: "Ulaşım", keys: ["uzak mı"], ar: "بعيد؟", tl: "be'id?", exp: "Cevap 'la', 'orayyeb' (hayır, yakın) çıkabilir — ama dikkat, Kahire trafiği!" },
  { cat: "Ulaşım", keys: ["yakın mı"], ar: "قريب؟", tl: "'orayyeb?", exp: "'Orayyeb' = yakın." },
  { cat: "Ulaşım", keys: ["sağa dön", "sağa"], ar: "يمين", tl: "yemin", exp: "Taksiciye: 'khosh yemin' (sağa gir)." },
  { cat: "Ulaşım", keys: ["sola dön", "sola"], ar: "شمال", tl: "shemal", exp: "'Shemal' hem sol hem kuzey demek." },
  { cat: "Ulaşım", keys: ["düz git", "dümdüz", "direkt"], ar: "على طول", tl: "'ala tool", exp: "Hem 'dümdüz' hem 'hemen, doğrudan' anlamında." },
  { cat: "Ulaşım", keys: ["otobüs durağı nerede", "durak nerede"], ar: "فين محطة الأتوبيس؟", tl: "fein mahattet el-otobis?", exp: "'Mahatta' = durak/istasyon." },
  { cat: "Ulaşım", keys: ["bir bilet lütfen", "bilet lütfen"], ar: "تذكرة واحدة لو سمحت", tl: "tazkara wahda law samaht", exp: "'Tazkara' dişil olduğu için 'wahda' (bir) kullanılır." },
  { cat: "Ulaşım", keys: ["kayboldum", "yolumu kaybettim"], gender: "speaker", ...L(["أنا تايه", "ana tayeh"], ["أنا تايهة", "ana tayha"]), exp: "Yardım isterken: 'ana tayeh, momken tesa'edni?'" },
  { cat: "Ulaşım", keys: ["piramitlere gitmek istiyorum", "piramitler nerede"], gender: "speaker", ...L(["عايز أروح الأهرامات", "'ayez arouh el-ahramat"], ["عايزة أروح الأهرامات", "'ayza arouh el-ahramat"]), exp: "Piramitler Giza'dadır, Kahire merkezine yaklaşık bir saat." },

  // ---------- Otel ----------
  { cat: "Otel", keys: ["rezervasyonum var", "rezervasyon yaptım"], ar: "عندي حجز", tl: "'andi hagz", exp: "'Andi' = bende var. 'Hagz' = rezervasyon." },
  { cat: "Otel", keys: ["boş oda var mı", "oda var mı"], ar: "فيه أوضة فاضية؟", tl: "fih oda fadya?", exp: "'Oda' Türkçeden geçmiştir! 'Fadya' = boş." },
  { cat: "Otel", keys: ["wifi şifresi ne", "internet şifresi", "wifi şifresi"], ar: "باسورد الواي فاي إيه؟", tl: "password el-wifi eh?", exp: "Teknoloji kelimeleri genelde İngilizcedir." },
  { cat: "Otel", keys: ["klima çalışmıyor", "klima bozuk"], ar: "التكييف مش شغال", tl: "et-takyif mesh shaghal", exp: "'Mesh shaghal' = çalışmıyor. Her bozuk şey için kullanılır." },
  { cat: "Otel", keys: ["sıcak su yok", "sıcak su akmıyor"], ar: "مفيش مية سخنة", tl: "mafish mayya sokhna", exp: "'Mafish' = yok." },
  { cat: "Otel", keys: ["kahvaltı saat kaçta", "kahvaltı ne zaman"], ar: "الفطار الساعة كام؟", tl: "el-fetar es-sa'a kam?", exp: "'Fetar' = kahvaltı (ve Ramazan'da iftar!)." },

  // ---------- Acil ----------
  { cat: "Acil", keys: ["imdat", "yardım edin"], ar: "الحقوني!", tl: "el-ha'ouni!", exp: "Acil durumda çağrı. Mısır'da acil numara: 122 (polis), 123 (ambulans)." },
  { cat: "Acil", keys: ["yardım eder misin", "bana yardım et"], gender: "listener", ...L(["ممكن تساعدني؟", "momken tesa'edni?"], ["ممكن تساعديني؟", "momken tesa'edini?"]), exp: "'Momken' = mümkün mü, kibar ricaların anahtarı." },
  { cat: "Acil", keys: ["doktor lazım", "doktora ihtiyacım var"], gender: "speaker", ...L(["محتاج دكتور", "mehtag doktor"], ["محتاجة دكتور", "mehtaga doktor"]), exp: "'Mehtag' = ihtiyacım var. Muhtaç ile aynı kök!" },
  { cat: "Acil", keys: ["polisi arayın", "polis çağırın"], ar: "اطلبوا البوليس!", tl: "otlobu el-bolis!", exp: "Polis numarası: 122." },
  { cat: "Acil", keys: ["eczane nerede"], ar: "فين الأجزخانة؟", tl: "fein el-agzakhana?", exp: "'Agzakhana' Osmanlıcadan geçmiştir — 'eczahane'!" },
  { cat: "Acil", keys: ["pasaportumu kaybettim", "pasaportum kayboldu"], ar: "ضيعت الباسبور", tl: "dayya't el-basbor", exp: "Türk Büyükelçiliği Kahire'de Zamalek'tedir." },
  { cat: "Acil", keys: ["başım ağrıyor"], ar: "راسي بتوجعني", tl: "rasi betewga'ni", exp: "'... betewga'ni' = ...m ağrıyor: batni (karnım), dahri (sırtım)." },
  { cat: "Acil", keys: ["hastane nerede"], ar: "فين المستشفى؟", tl: "fein el-mostashfa?", exp: "Ambulans: 123." }
];

// Extra single words (Turkish → Egyptian). Merged with WORDS_TR in data.js.
export const MORE_WORDS = {
  // days
  "pazartesi": ["الاتنين", "el-etnein"], "salı": ["التلات", "et-talat"], "çarşamba": ["الأربع", "el-arba'"], "perşembe": ["الخميس", "el-khamis"],
  "cuma": ["الجمعة", "eg-gom'a"], "cumartesi": ["السبت", "es-sabt"], "pazar": ["الحد", "el-hadd"],
  // time
  "sabah": ["الصبح", "es-sobh"], "akşam": ["المسا", "el-masa"], "gece": ["بالليل", "bel-leil"], "hafta": ["أسبوع", "osbou'"], "ay": ["شهر", "shahr"],
  "yıl": ["سنة", "sana"], "saat": ["ساعة", "sa'a"], "dakika": ["دقيقة", "de'ii'a"], "sonra": ["بعدين", "ba'dein"], "önce": ["قبل", "abl"],
  "her zaman": ["دايماً", "dayman"], "asla": ["أبداً", "abadan"], "hemen": ["حالاً", "halan"],
  // colors
  "kırmızı": ["أحمر", "ahmar"], "mavi": ["أزرق", "azra'"], "yeşil": ["أخضر", "akhdar"], "sarı": ["أصفر", "asfar"], "siyah": ["إسود", "eswed"], "beyaz": ["أبيض", "abyad"],
  // family & people
  "anne": ["ماما", "mama"], "baba": ["بابا", "baba"], "erkek kardeş": ["أخ", "akh"], "kardeş": ["أخ", "akh"], "kız kardeş": ["أخت", "okht"], "aile": ["عيلة", "'eila"],
  "çocuk": ["عيل", "'ayyel"], "kadın": ["ست", "sett"], "erkek": ["راجل", "ragel"], "kız": ["بنت", "bent"], "oğlan": ["ولد", "walad"], "insanlar": ["الناس", "en-nas"],
  "koca": ["جوز", "gouz"], "karı": ["مراة", "merat"], "eş": ["جوز / مراة", "gouz / merat"],
  // food & drink
  "et": ["لحمة", "lahma"], "tavuk": ["فراخ", "frakh"], "balık": ["سمك", "samak"], "pirinç": ["رز", "rozz"], "meyve": ["فاكهة", "fakha"], "sebze": ["خضار", "khodar"],
  "süt": ["لبن", "laban"], "şeker": ["سكر", "sokkar"], "tuz": ["ملح", "malh"], "yumurta": ["بيض", "beid"], "peynir": ["جبنة", "gebna"], "meyve suyu": ["عصير", "'asir"],
  "portakal": ["برتقان", "borto'an"], "elma": ["تفاح", "toffah"], "muz": ["موز", "mouz"], "mango": ["مانجة", "manga"], "kahvaltı": ["فطار", "fetar"], "öğle yemeği": ["غدا", "ghada"],
  "akşam yemeği": ["عشا", "'asha"], "tatlı": ["حلويات", "halawiyyat"], "dondurma": ["آيس كريم", "ice cream"], "koşari": ["كشري", "koshari"], "ful": ["فول", "foul"],
  "falafel": ["طعمية", "ta'meyya"], "nane": ["نعناع", "ne'na'"], "limon": ["لمون", "lamoun"], "bira": ["بيرة", "bira"], "ekmek arası": ["سندوتش", "sandawitsh"], "salata": ["سلطة", "salata"],
  "çorba": ["شوربة", "shorba"], "patates": ["بطاطس", "batates"], "domates": ["طماطم", "tamatem"], "soğan": ["بصل", "basal"], "sarımsak": ["توم", "toum"],
  // places
  "okul": ["مدرسة", "madrasa"], "üniversite": ["جامعة", "gam'a"], "hastane": ["مستشفى", "mostashfa"], "otel": ["فندق", "fondo'"], "restoran": ["مطعم", "mat'am"],
  "cami": ["جامع", "game'"], "kilise": ["كنيسة", "kenisa"], "çarşı": ["سوق", "souq"], "pazar yeri": ["سوق", "souq"], "eczane": ["أجزخانة", "agzakhana"], "banka": ["بنك", "bank"],
  "havalimanı": ["مطار", "matar"], "plaj": ["شط", "shatt"], "deniz": ["بحر", "bahr"], "nil": ["النيل", "en-nil"], "piramitler": ["الأهرامات", "el-ahramat"], "piramit": ["هرم", "haram"],
  "oda": ["أوضة", "oda"], "tuvalet": ["حمام", "hammam"], "mutfak": ["مطبخ", "matbakh"], "kapı": ["باب", "bab"], "pencere": ["شباك", "shebbak"], "şehir": ["مدينة", "madina"],
  "köprü": ["كوبري", "kobri"], "müze": ["متحف", "mathaf"], "istasyon": ["محطة", "mahatta"], "durak": ["محطة", "mahatta"], "taksi": ["تاكسي", "taksi"], "tren": ["قطر", "atr"],
  "uçak": ["طيارة", "tayyara"], "bilet": ["تذكرة", "tazkara"], "anahtar": ["مفتاح", "moftah"], "pasaport": ["باسبور", "basbor"], "kahvehane": ["قهوة", "ahwa"],
  "iskenderiye": ["إسكندرية", "Eskendereyya"], "giza": ["الجيزة", "eg-Giza"], "luksor": ["الأقصر", "el-O'sor"], "asvan": ["أسوان", "Aswan"],
  // adjectives
  "sıcak": ["سخن", "sokhn"], "soğuk": ["ساقع", "sa'e'"], "çirkin": ["وحش", "wehesh"], "iyi": ["كويس", "kwayyis"], "kötü": ["وحش", "wehesh"], "ucuz": ["رخيص", "rkhis"],
  "pahalı": ["غالي", "ghali"], "yeni": ["جديد", "gedid"], "eski": ["قديم", "'adim"], "kolay": ["سهل", "sahl"], "zor": ["صعب", "sa'b"], "hızlı": ["سريع", "sari'"],
  "yavaş": ["بالراحة", "bel-raha"], "uzak": ["بعيد", "be'id"], "yakın": ["قريب", "'orayyeb"], "açık": ["مفتوح", "maftouh"], "kapalı": ["مقفول", "ma'foul"],
  "temiz": ["نضيف", "nedif"], "kirli": ["وسخ", "wesekh"], "mutlu": ["مبسوط", "mabsout"], "üzgün": ["زعلان", "za'lan"], "lezzetli": ["طعمه حلو", "ta'mo helw"],
  "tamam": ["تمام", "tamam"], "boş": ["فاضي", "fadi"], "dolu": ["مليان", "malyan"], "hazır": ["جاهز", "gahez"],
  // pronouns & small words
  "sen": ["إنت / إنتي", "enta / enti"], "o": ["هو / هي", "howwa / heyya"], "siz": ["إنتو", "entu"], "nasıl": ["إزاي", "ezzay"], "kaç": ["كام", "kam"], "hangi": ["أنهي", "anhi"],
  "var": ["فيه", "fih"], "yok": ["مفيش", "mafish"], "değil": ["مش", "mesh"], "ve": ["و", "w"], "ile": ["مع", "ma'a"], "için": ["عشان", "'ashan"], "ama": ["بس", "bas"],
  "biraz": ["شوية", "shwayya"], "her şey": ["كل حاجة", "koll haga"], "hiçbir şey": ["ولا حاجة", "wala haga"], "burada": ["هنا", "hena"], "orada": ["هناك", "henak"],
  "bu": ["ده / دي", "da / di"], "şey": ["حاجة", "haga"], "lazım": ["محتاج", "mehtag"],
  // misc
  "telefon": ["موبايل", "mobile"], "internet": ["نت", "net"], "iş": ["شغل", "shoghl"], "aşk": ["حب", "hobb"], "kedi": ["قطة", "otta"], "köpek": ["كلب", "kalb"],
  "güneş": ["شمس", "shams"], "hava": ["الجو", "eg-gaww"], "dünya": ["الدنيا", "ed-donya"], "müzik": ["مزيكا", "mazzika"], "film": ["فيلم", "film"], "şarkı": ["أغنية", "oghneyya"],
  "dil": ["لغة", "logha"], "arapça": ["عربي", "'arabi"], "türkçe": ["تركي", "torki"], "ingilizce": ["إنجليزي", "engelizi"], "mısırlı": ["مصري", "masri"], "türk": ["تركي", "torki"],
  "doktor": ["دكتور", "doktor"], "polis": ["بوليس", "bolis"], "şoför": ["سواق", "sawwa'"], "usta": ["أسطى", "osta"], "öğretmen": ["مدرس", "modarres"], "öğrenci": ["طالب", "taleb"],
  "hediye": ["هدية", "hedeyya"], "fotoğraf": ["صورة", "soura"], "kitap": ["كتاب", "ketab"], "çanta": ["شنطة", "shanta"], "elbise": ["فستان", "fostan"], "ayakkabı": ["جزمة", "gazma"]
};
