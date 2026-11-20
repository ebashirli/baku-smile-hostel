# BSH sayt (bakusmilehostel.com.az) — vəziyyət, 2026-11-20 (v5)

Sayt `index.html` + `images/gallery/` qovluğudur (bsh-site.zip). Hero şəkilləri, otaq kartı şəkilləri, loqo və qaleriya miniatürləri index.html-in içindədir; böyük qaleriya şəkilləri `images/gallery/g01.jpg ... g28.jpg` fayllarındadır (g08 silinib, nömrələmə dəyişdirilməyib). `images/` qovluğu yüklənməsə də qaleriya işləyir, sadəcə böyüdəndə şəkil aşağı keyfiyyətli (miniatür) görünür.

## v1 (ilk 5 tapşırıq)
- "Rezervasiya et" düyməsi formanı yoxlayıb WhatsApp-da hazır mesaj açır (`https://wa.me/<nömrə>?text=...`). Nömrə scriptdə `WA_NUMBER` dəyişənindədir; hazırda 994558073040 (+994 55 807 30 40) — istifadəçidən təsdiq gözlənilir.
- Əlaqə hissəsinə bakusmilehostel@gmail.com (mailto) əlavə olundu; telefonlar `tel:` linkdir.
- Responsive: mobil hamburger menyu, planşet/mobil düzülüş, forma, qiymət cədvəli, karusel swipe. 320/375/768/1280/1900 px-də yoxlanıb, üfüqi daşma yoxdur.
- "Qaleriya" bölməsi (nav-da da var): kateqoriya filtri + böyütmə pəncərəsi (lightbox, ox düymələri/swipe/ESC).
- Qiymətlər `Qiymət cədvəli` (07.11.2026) faylına görə: "30 gün" = 30 × gündəlik tarif; əvvəlki 165/210/360/450/540 aslında aylıq abunə qiymətidir və ayrıca "Aylıq abunə" sətri kimi əlavə olundu (Ən sərfəli), altında "Rezerv depoziti" (aylıq məbləğin yarısı) və "İlk ödəniş (cəmi)".

## v3
- Hero statistikası: "5.5₼ / gün — -dən başlayır" (əvvəl 10₼).
- Qaleriyadan "Private otaq" şəkli g08 silindi (27 yeni + 5 köhnə = 32 şəkil).
- **İki dil: AZ və EN.** Nav-da AZ | EN düyməsi; seçim localStorage-da saxlanır, `?lang=en` linki ilə ingiliscə açılır. Susmaya görə AZ. WhatsApp mesajı və xəta mətnləri aktiv dildə yazılır. Bütün mətnlər HTML-də `data-en="..."` atributundadır; AZ mətn elementin içindədir.
- Qiymət bölməsində sarı qeyd: "Bayram və tədbir sezonlarında qiymətlər fərqli ola bilər." (EN: "Prices may differ during holiday and event seasons.")
- Qiymətlər xlsx-ə qarşı proqramla yoxlanıb: hamısı uyğundur.

## v4
- **Otaqlar 6 kart:** 12 nəfərlik (10₼), 4 nəfərlik (12₼), Private 1 nəfər (20₼), Private 2 nəfər **Double** (25₼), Private 2 nəfər **Twin** (25₼), Private 3 nəfər (30₼). Double və Twin eyni qiymətlə hesablanır; ikisinin "Qiymətlər" düyməsi də eyni `tp2` tabını açır. Qiymət tabları 5-dir; 2 nəfərlik tabın adı "Private — 2 nəf. (Double / Twin)". Rezervasiya formasında otaq seçimi 6 variantdır (Double/Twin ayrıca, WhatsApp mesajında görünür).
- **Hero boşluğu ləğv edildi:** mətn sütunu `clamp(460px,36vw,820px)`, karusel qalan bütün eni tutur və hündürlüyü ekrana görə böyüyür (`clamp(500px,34vw,760px)`). 1900px-də karusel 1216×646. ≤1024px-də alt-alta.
- **Giriş saatı 14:00** əlavə olundu: Əlaqə bölməsində ayrıca "Giriş saatı" (Çıxış saatından əvvəl) və qiymət bölməsinin altındakı qeyddə. Çıxış saatı 12:00 qaldı.

## v5 (bu raund) — loqo
- Saytdakı qara fonlu loqo köhnə JPEG idi (şəffaflıq itmişdi, `mix-blend-mode` ilə gizlədilirdi). İstifadəçinin şəffaf `Logo-CIRC-sm.png` faylı ilə əvəz olundu (256px PNG, ~42 KB, şəffaflıq saxlanır); `mix-blend-mode` silindi. Mənbə: `bsh-work/img/logo.png`.
- Loqo böyüdüldü: nav 60px (≤1024px 54px, ≤640px 48px, ≤360px 44px), footer 46px; footerdə tünd fon üzərində ağ dairə arxa fon var. Loqo mətni 19px. Nav hündürlüyü 85px olduğu üçün bölmələrə keçid ofseti (`scroll-margin-top`) 86/78/72px-dir.
- Ən dar ekranda (320px) AZ nav-ı sıxışdığı üçün ≤360px-də düymələr kiçildildi. 320–1900px arası nav-da daşma yoxdur.

## Fotoların otaqlara uyğunluğu
Arxiv bsh_photos.rar (136 şəkil): qonaq/işçi üzləri tanınan və Milad bəzəkli kadrlar seçilmədi. Kartlarda: Private 1 nəfər = R08 (tək çarpayı), Private 2 Double = R04 (böyük çarpayı), Private 2 Twin = R07 (iki ayrı çarpayı, pəncərə kadrı), Private 3 nəfər = köhnə "priv" şəkli (R09, 3 çarpayı). R05 və R06 da 3 çarpayılı otaqlardır. Qaleriyada başlıqlar ümumi "Private otaq"-dır; qaleriyada hazırda R07 (Twin) şəkli yoxdur (g08 silinmişdi).

## Cari qiymətlər (AZN, cəmi)
| Müddət | 12 nəf. | 4 nəf. | Private 1 | Private 2 (Double/Twin) | Private 3 |
|---|---|---|---|---|---|
| 1 gün | 10 | 12 | 20 | 25 | 30 |
| 3 gün | 27 | 30 | 54 | 68 | 81 |
| 7 gün | 49 | 63 | 112 | 140 | 168 |
| 15 gün | 90 | 120 | 210 | 263 | 315 |
| 30 gün | 180 | 240 | 420 | 526 | 630 |
| Aylıq abunə | 165 | 210 | 360 | 450 | 540 |
| Rezerv depoziti | 82.5 | 105 | 180 | 225 | 270 |
| İlk ödəniş | 247.5 | 315 | 540 | 675 | 810 |

## Sayt məzmunu
Bölmələr: hero + karusel, Otaqlar (6 kart), Qaleriya, Qiymətlər (5 tab + sezon qeydi), Xidmətlər, Əlaqə (xəritə + forma; giriş 14:00, çıxış 12:00), footer. Rənglər: navy #2B2D7A, sarı #F5C800. Şriftlər: Playfair Display, DM Sans.

## Gözləyən
- WhatsApp nömrəsinin təsdiqi (55 yoxsa 99).
