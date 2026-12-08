import { isNewYearTheme } from "../siteTheme";
import { PHONE, PHONE_HREF, MAX_LINK } from "../data";
import Messengers from "./Messengers";

export default function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-mist py-24 md:py-32">
      <img
        src="/images/mountain-relief.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-full opacity-80"
        style={{ maskImage: "linear-gradient(to left, black 35%, transparent)", WebkitMaskImage: "linear-gradient(to left, black 35%, transparent)" }}
        loading="lazy"
        decoding="async"
      />
      <div className="container-x relative text-center">
        {isNewYearTheme ? (
          <>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest2 text-emerald">Вершина · {"Балашиха"}</p>
            <h2 className="winter-closing-title mx-auto max-w-3xl text-4xl leading-tight text-graphite md:text-6xl">
              Пусть дома пахнет <em>хвоей.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-ink/70">Выберите день уборки — остальное мы возьмём на себя.</p>
          </>
        ) : (
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold leading-snug text-graphite md:text-5xl">
            Чистота, в которую
            <br />приятно возвращаться.
          </h2>
        )}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a href={MAX_LINK} target="_blank" rel="noreferrer" className="btn-primary">Написать в MAX</a>
          <a href={PHONE_HREF} className="rounded-full border border-graphite/25 px-7 py-3.5 text-sm font-semibold text-graphite transition hover:border-emerald hover:text-emerald">Позвонить</a>
        </div>
        <Messengers className="mt-6 justify-center" items={["tg", "wa"]} />
        <a href={PHONE_HREF} className="mt-6 block text-sm font-semibold text-ink/60 hover:text-emerald">или по телефону: {PHONE}</a>
      </div>
    </section>
  );
}
