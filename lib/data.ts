export const brand = {
  name: "Baku Smile Hostel",
  logo: "/images/logo.jpg",
};

export const contact = {
  address: "Yusif Vəzir Çəmənzəminli 40, mənzil 7, Bakı",
  phones: ["+994 55 807 30 40", "+994 99 807 30 40"],
  checkoutTime: "12:00 (giriş saatından asılı olmayaraq)",
  reception: "24 saat / 7 gün",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039!2d49.8366417!3d40.4024573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40304987e1a31333%3A0xfb6661730300f40f!2s40%20Yusif%20V%C9%99zir%20%C3%87%C9%99m%C9%99nz%C9%99minli%2C%20Bak%C4%B1!5e0!3m2!1saz!2saz!4v1",
};

export const heroStats = [
  { n: "4.8 ★", l: "Reytinq" },
  { n: "24/7", l: "Resepşn" },
  { n: "10₼", l: "-dən başlayır" },
];

export type RoomId = "room-12" | "room-4" | "room-private";

export interface Room {
  id: RoomId;
  name: string;
  desc: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  price: string;
  priceSuffix: string;
}

export const rooms: Room[] = [
  {
    id: "room-12",
    name: "12 nəfərlik otaq",
    desc: "Paylaşımlı böyük otaq. Kilit qutusu mövcuddur. Ən sərfəli seçim.",
    image: "/images/room-12.jpg",
    imageWidth: 1537,
    imageHeight: 1023,
    price: "10₼",
    priceSuffix: "/ gecə",
  },
  {
    id: "room-4",
    name: "4 nəfərlik otaq",
    desc: "Daha sakit, kiçik paylaşımlı otaq. Rahatlığı sevənlər üçün.",
    image: "/images/room-4.jpg",
    imageWidth: 1537,
    imageHeight: 1023,
    price: "12₼",
    priceSuffix: "/ gecə",
  },
  {
    id: "room-private",
    name: "Private otaq",
    desc: "Tam özəl otaq. 1, 2 və 3 nəfər üçün ayrı qiymətlər mövcuddur.",
    image: "/images/room-private.jpg",
    imageWidth: 1300,
    imageHeight: 979,
    price: "20₼",
    priceSuffix: "/ gecə (1 nəf.)",
  },
];

export interface CarouselSlide {
  image: string;
  imageWidth: number;
  imageHeight: number;
  label: string;
}

export const carouselSlides: CarouselSlide[] = [
  { image: rooms[0].image, imageWidth: rooms[0].imageWidth, imageHeight: rooms[0].imageHeight, label: "12 nəfərlik otaq" },
  { image: rooms[1].image, imageWidth: rooms[1].imageWidth, imageHeight: rooms[1].imageHeight, label: "4 nəfərlik otaq" },
  { image: rooms[2].image, imageWidth: rooms[2].imageWidth, imageHeight: rooms[2].imageHeight, label: "Private otaq" },
  { image: "/images/lounge.jpg", imageWidth: 1537, imageHeight: 1023, label: "Ümumi salon" },
  { image: "/images/kitchen.jpg", imageWidth: 1212, imageHeight: 1297, label: "Mətbəx" },
];

export const amenities = [
  { icon: "📶", name: "Pulsuz WiFi", desc: "Sürətli internet bütün sahələrdə" },
  { icon: "🔒", name: "Kilit qutusu", desc: "Əşyalarınız üçün şəxsi kilit qutusu" },
  { icon: "👕", name: "Paltaryuyan", desc: "1₼/saat, öz yuyucu vasitənizlə" },
  { icon: "🕛", name: "24/7 Resepşn", desc: "İstənilən vaxt kömək hazırdır" },
];

export interface PricingRow {
  duration: string;
  total: string;
  daily?: string;
  best?: boolean;
}

export interface PricingTab {
  id: string;
  label: string;
  hasDaily: boolean;
  rows: PricingRow[];
}

export const pricingTabs: PricingTab[] = [
  {
    id: "t12",
    label: "12 nəfərlik",
    hasDaily: true,
    rows: [
      { duration: "1 gün", total: "10₼", daily: "10₼/gün" },
      { duration: "3 gün", total: "27₼", daily: "9₼/gün" },
      { duration: "7 gün", total: "49₼", daily: "7₼/gün" },
      { duration: "15 gün", total: "90₼", daily: "6₼/gün" },
      { duration: "30 gün", total: "165₼", daily: "5.5₼/gün", best: true },
    ],
  },
  {
    id: "t4",
    label: "4 nəfərlik",
    hasDaily: true,
    rows: [
      { duration: "1 gün", total: "12₼", daily: "12₼/gün" },
      { duration: "3 gün", total: "30₼", daily: "10₼/gün" },
      { duration: "7 gün", total: "63₼", daily: "9₼/gün" },
      { duration: "15 gün", total: "120₼", daily: "8₼/gün" },
      { duration: "30 gün", total: "210₼", daily: "7₼/gün", best: true },
    ],
  },
  {
    id: "tp1",
    label: "Private — 1 nəf.",
    hasDaily: false,
    rows: [
      { duration: "1 gün", total: "20₼" },
      { duration: "3 gün", total: "54₼" },
      { duration: "7 gün", total: "112₼" },
      { duration: "15 gün", total: "210₼" },
      { duration: "30 gün", total: "360₼", best: true },
    ],
  },
  {
    id: "tp2",
    label: "Private — 2 nəf.",
    hasDaily: false,
    rows: [
      { duration: "1 gün", total: "25₼" },
      { duration: "3 gün", total: "68₼" },
      { duration: "7 gün", total: "140₼" },
      { duration: "15 gün", total: "263₼" },
      { duration: "30 gün", total: "450₼", best: true },
    ],
  },
  {
    id: "tp3",
    label: "Private — 3 nəf.",
    hasDaily: false,
    rows: [
      { duration: "1 gün", total: "30₼" },
      { duration: "3 gün", total: "81₼" },
      { duration: "7 gün", total: "168₼" },
      { duration: "15 gün", total: "315₼" },
      { duration: "30 gün", total: "540₼", best: true },
    ],
  },
];

export const reservationRoomOptions = [
  "12 nəfərlik otaq",
  "4 nəfərlik otaq",
  "Private — 1 nəfər",
  "Private — 2 nəfər",
  "Private — 3 nəfər",
];
