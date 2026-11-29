import type { CSSProperties } from "react";
import { responsive } from "@/lib/responsive";
import sakuraSticker from "@/assets/korea/sticker-sakura.webp";
import markerArrow from "@/assets/korea/marker-arrow-red.svg";

const photoSignRooftop = responsive("photo-seoul-sign-rooftop");

const PHONE = { href: "tel:+380662217373", text: "+38 066 221 73 73" };
const TELEGRAM_URL = "https://t.me/point_camp";

const tilt = (deg: number) => ({ "--tilt": `${deg}deg` }) as CSSProperties;

/**
 * Closing section (#contact) from 10-form, without the lead form: the offer page only
 * describes the trip. The form card is replaced by a card with direct contacts.
 * Below lg (md–lg centred at 640 px): text, collage (350 × 370 px box), contacts.
 * From lg: two columns, text + collage (400 px box) left, contacts right.
 * Collage: top row spray + SEOUL polaroid side by side, bottom row note + arrow towards the contacts. The lime spray carries the page's only
 * «KOREA '27». The section clips its overflow, as in the reference.
 */
export function FinalCTA() {
  return (
    <section id="contact" className="pk-paper overflow-hidden border-t border-line">
      <div className="mx-auto flex flex-col gap-[18px] px-5 py-16 md:max-w-[680px] lg:grid lg:max-w-[1280px] lg:grid-cols-2 lg:items-start lg:gap-16 lg:px-10 lg:py-24">
        <div className="flex flex-col gap-[18px] lg:gap-5">
          <p className="m-0 flex items-baseline gap-2.5 text-[14px] font-black tracking-[0.06em] text-ink-soft uppercase">
            <span lang="ko" className="font-kr text-[18px] font-normal tracking-normal text-ink">
              감사합니다
            </span>
            <span>Дякуємо</span>
          </p>
          <h2 className="m-0 text-[30px] leading-[1.05] font-black tracking-[-0.01em] lg:text-[40px]">
            Дякуємо, що дочитали. Поїхали з нами!
          </h2>

          <div className="relative my-1 h-[370px] md:w-[350px] lg:mt-4 lg:mb-0 lg:h-[400px] lg:w-auto">
            <div className="pk-spray absolute top-[6px] left-[-10px] box-border h-[190px] w-[250px] px-7 py-[26px] lg:top-0 lg:left-[-20px] lg:h-[250px] lg:w-[360px] lg:px-12 lg:py-10">
              <p className="pk-slogan text-center text-[54px] lg:text-[80px]">
                KOREA
                <br />
                &apos;27
              </p>
            </div>

            <figure
              className="pk-photo absolute top-[112px] right-[-4px] m-0 w-[200px] lg:top-[24px] lg:right-auto lg:left-[330px] lg:w-[250px]"
              style={tilt(4)}
            >
              <span className="pk-photo__tape" />
              <span className="pk-photo__paper">
                <img
                  src={photoSignRooftop.src}
                  srcSet={photoSignRooftop.srcSet}
                  sizes="(min-width: 1024px) 239px, 186px"
                  alt="Напис SEOUL на даху на тлі хмарочосів"
                  width={photoSignRooftop.width}
                  height={photoSignRooftop.height}
                  loading="lazy"
                  decoding="async"
                  className="block w-full"
                />
              </span>
            </figure>

            <img
              className="pk-sticker absolute top-[88px] right-[-6px] w-[54px] lg:top-[4px] lg:right-auto lg:left-[540px] lg:w-[72px]"
              src={sakuraSticker}
              alt=""
              width={226}
              height={226}
              loading="lazy"
              decoding="async"
              style={tilt(-10)}
            />

            <span
              className="pk-note absolute top-[296px] left-2 lg:top-[300px] lg:left-[60px] lg:text-[44px] lg:leading-[1.05]"
              style={tilt(-5)}
            >
              до зустрічі!
            </span>

            <img
              className="pk-mark top-[300px] left-[176px] w-[64px] rotate-[20deg] lg:top-[262px] lg:left-[300px] lg:w-[100px] lg:-rotate-[8deg]"
              src={markerArrow}
              alt=""
              width={240}
              height={180}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        <div className="pk-card grid gap-4 px-6 py-7">
          <h3 className="m-0 text-[22px] leading-[1.25] font-black">Звʼязатися з нами напряму</h3>
          <a
            className="pk-btn pk-btn--ink box-border min-h-14 w-full px-4 text-center"
            href={PHONE.href}
          >
            <span className="whitespace-nowrap">{PHONE.text}</span>
          </a>
          <a
            className="pk-btn pk-btn--ghost box-border min-h-14 w-full px-4 text-center"
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Написати в Telegram
          </a>
        </div>
      </div>
    </section>
  );
}
