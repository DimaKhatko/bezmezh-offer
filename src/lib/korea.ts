/** Korea 2027 school offer: the one place for trip data (dates, price, group, extras). */

/** Trip dates as shown on the page (one group): Hero tag, About card, Price. */
export const TRIP_DATES = "21–30 березня 2027";

/** Participant age, shown as «Підлітки 10–20 років.» (en dash). */
export const PARTICIPANT_AGE = "10–20 років";

/** Maximum group size: the number only. The About card renders «У групі до 15 учасників.» */
export const MAX_GROUP_SIZE = "15";

/** Trip price in euros. Shown as «3150 €», without «від». */
export const PRICE_EUR = 3150;

/** Amounts paid separately and the payment split, in euros (Price and FAQ read these). */
export const FLIGHT_FROM_EUR = 1200;
export const VISA_EUR = 100;
export const POCKET_MONEY_EUR = 300;
export const DEPARTURE_TRANSFER_EUR = 310;
export const ADVANCE_EUR = 1500;

/**
 * Paid separately (Price «Оплачується окремо»). Every item
 * has the same shape: `text` is the title line, `note` the small grey line with the
 * amount and, after « — », the detail.
 */
export const PRICE_EXTRAS: { text: string; note: string }[] = [
  { text: "Переліт", note: `від ${FLIGHT_FROM_EUR} € — купуємо після отримання віз` },
  { text: "Оформлення візи", note: `${VISA_EUR} €` },
  {
    text: "Кишенькові",
    note: `близько ${POCKET_MONEY_EUR} € — один прийом їжі на день і сувеніри`,
  },
  {
    text: "Дорога до міста вильоту і назад",
    note: `близько ${DEPARTURE_TRANSFER_EUR} € — Київ ↔ Будапешт / Варшава, ночівля в готелі й супровід`,
  },
];

/* ---------- Page copy reused by the page and meta tags (one source each) */

/** Hero <h1>. */
export const TRIP_TITLE = "Весняні канікули в Південній Кореї для підлітків та молоді";

/** Hero lead under the h1. */
export const TRIP_SUMMARY = `10 днів у Кореї: Сеул, Кьонджу і Пусан. Група до ${MAX_GROUP_SIZE} учасників, з нею щонайменше троє дорослих, серед них — наша людина в Кореї.`;

/** <title>, og:title, twitter:title. */
export const PAGE_TITLE = "Весняні канікули в Кореї для підлітків 2027 | PointCamp";

/** Meta description (≤ 160 characters), og/twitter description. */
export const PAGE_DESCRIPTION = `Весняні канікули 2027 у Південній Кореї для підлітків та молоді: 10 днів у Сеулі, Кьонджу й Пусані, група до ${MAX_GROUP_SIZE} учасників, 3150 €. 21–30 березня.`;

/** Address of this page (link previews), not korea.pointcamp.com.ua. */
export const SITE_URL = "https://bezmezh-offer.pointcamp.com.ua/";
