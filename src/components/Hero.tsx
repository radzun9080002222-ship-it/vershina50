import { isNewYearTheme } from "../siteTheme";
import NewYearHero from "./NewYearHero";
import { Phone } from "lucide-react";
import { PHONE_HREF } from "../data";
import Messengers from "./Messengers";
import MonthlyCleaningBadge from "./MonthlyCleaningBadge";

export default function Hero() {
  if (isNewYearTheme) return <NewYearHero />;
  return (
    <section id="top" data-site-theme="standard-v1" className="relative overflow-hidden bg-white pt-[72px]">
      <div className="container-x grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-emerald/40" />
            <span className="text-base font-bold uppercase tracking-widest2 text-emerald">Вершина</span>
            <span className="h-px w-8 bg-emerald/40" />
          </div>
          <div className="text-[17vw] font-bold leading-[0.95] tracking-tight text-graphite md:text-[120px]">
            Чисто<span className="text-emerald">.</span>
          </div>
          <span
            className="mt-1 block leading-[0.8] text-emerald text-[13vw] md:text-[66px]"
            style={{ fontFamily: "'Caveat', cursive" }}
          >
            в Балашихе
          </span>
          <h1 className="mt-6 max-w-md text-lg font-semibold leading-relaxed text-graphite md:text-xl">
            Уборка квартир и домов в Балашихе
          </h1>
          <p className="max-w-md text-lg leading-relaxed text-ink/70 md:text-xl">
            Точная цена за 2 минуты — до приезда, а не после.
          </p>
          <div className="mt-9">
            <a href={PHONE_HREF} className="btn-primary">
              Позвонить <Phone size={16} />
            </a>
          </div>
          <Messengers className="mt-5" />
          <dl className="mt-12 flex gap-10 border-t border-black/5 pt-7">
            <div>
              <dt className="text-2xl font-bold text-graphite">47</dt>
              <dd className="mt-1 text-xs text-ink/55">пунктов чек-листа приёмки</dd>
            </div>
            <div>
              <dt className="text-2xl font-bold text-graphite">48 ч</dt>
              <dd className="mt-1 text-xs text-ink/55">гарантии после уборки</dd>
            </div>
            <div>
              <dt className="text-2xl font-bold text-graphite">0 ₽</dt>
              <dd className="mt-1 text-xs text-ink/55">доплат на месте</dd>
            </div>
          </dl>
        </div>
        <div className="relative">
          <img src="/images/hero-balashikha.webp" alt="Светлая квартира с видом на Преображенский собор в Балашихе" className="aspect-[4/5] w-full rounded-3xl object-cover" fetchPriority="high" />
          <MonthlyCleaningBadge />
        </div>
      </div>
    </section>
  );
}
