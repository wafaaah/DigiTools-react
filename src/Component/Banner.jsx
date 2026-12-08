import useStorePreferences from "../context/useStorePreferences";

const Banner = () => {
  const { t } = useStorePreferences();
  const workspaceTools = [
    { category: "Writing", icon: "✎", color: "bg-[#f2e2d2]" },
    { category: "Design", icon: "✿", color: "bg-[#e6d7c8]" },
    { category: "Productivity", icon: "↗", color: "bg-[#dce0cf]" },
  ];

  return (
  <section className="px-4 pb-10 pt-6 sm:px-6 sm:pb-14 lg:px-8">
    <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-[#49372d] shadow-[0_28px_75px_rgba(70,49,32,0.17)] lg:min-h-[590px] lg:grid-cols-[0.88fr_1.12fr]">
      <div className="flex flex-col justify-between p-7 text-[#fbf8f4] sm:p-10 lg:p-14">
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-[#eadbcb]">
            <span className="size-1.5 rounded-full bg-[#d8b99a]" />
            {t("A considered digital store")}
          </span>
          <span className="text-xs tracking-[0.18em] text-[#c8b7a5]">VOL. 01</span>
        </div>

        <div className="py-12 lg:py-10">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#d8b99a]">
            {t("Make space for better work")}
          </p>
          <h1 className="max-w-xl font-serif text-5xl font-medium leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            {t("Find your")}
            <br />
            {t("next ")}<span className="italic text-[#d8b99a]">{t("good")}</span>
            <br />
            {t("idea.")}
          </h1>
          <p className="mt-6 max-w-sm text-base leading-7 text-[#e2d5c9]">
            {t("Digital tools and resources for a more thoughtful, productive creative practice.")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#products"
              className="gradient-soft inline-flex items-center rounded-full px-6 py-3.5 text-sm font-semibold text-[#49372d] shadow-md transition hover:brightness-105 focus:outline-none focus:ring-4 focus:ring-white/25"
            >
              {t("Enter the collection")} <span aria-hidden="true" className="ml-2">↗</span>
            </a>
            <a
              href="#benefits"
              className="inline-flex items-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              {t("Our approach")}
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-5 text-xs text-[#c8b7a5]">
          <span>{t("Independent tools for everyday makers")}</span>
          <span>01 — 08</span>
        </div>
      </div>

      <div className="creative-stage relative min-h-[430px] overflow-hidden px-4 py-10 sm:min-h-[520px] sm:px-8 lg:min-h-full">
        <div aria-hidden="true" className="creative-orbit absolute -right-20 top-16 size-72 rounded-full border sm:size-96" />
        <div aria-hidden="true" className="creative-orbit absolute -bottom-36 -left-20 size-72 rounded-full border sm:size-96" />

        <div className="creative-window relative z-10 mx-auto mt-8 w-full max-w-[430px] rotate-[-2deg] rounded-[1.7rem] border border-white/70 bg-white/90 p-4 shadow-[0_28px_70px_rgba(70,49,32,0.2)] backdrop-blur sm:mt-6 sm:p-6">
          <div className="flex items-center justify-between border-b border-[#e9dfd3] pb-3">
            <div className="flex items-center gap-2.5">
              <span className="gradient-brand flex size-8 items-center justify-center rounded-lg text-xs font-bold text-white" aria-hidden="true">D</span>
              <div>
                <p className="text-xs font-bold text-[#49372d]">DigiTools</p>
                <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#9a765c]">{t("The DigiTools edit")}</p>
              </div>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-[#edf0e7] px-2.5 py-1 text-[9px] font-semibold text-[#66704f]">
              <span className="size-1.5 rounded-full bg-[#81906a]" />
              {t("Made for")} {t("you")}
            </span>
          </div>

          <div className="mt-5">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9a765c]">{t("Curated with care")}</p>
            <h2 className="mt-1 font-serif text-2xl leading-tight text-[#49372d] sm:text-3xl">{t("Your creative workspace")}</h2>
          </div>

          <div className="mt-4 grid grid-cols-[1.1fr_0.9fr] gap-3">
            <div className="creative-canvas relative flex min-h-40 flex-col justify-between overflow-hidden rounded-2xl p-3.5 sm:min-h-48 sm:p-4">
              <div className="relative z-10">
                <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#80634e]">{t("A little space for what you’re making.")}</p>
                <p className="mt-2 max-w-[150px] font-serif text-lg leading-tight text-[#49372d] sm:text-xl">{t("Less noise. More making.")}</p>
              </div>
              <div aria-hidden="true" className="creative-art absolute -bottom-7 -right-4 size-32 sm:size-40">
                <span className="absolute inset-4 rotate-12 rounded-[45%_55%_58%_42%] bg-[#d8b99a]" />
                <span className="absolute bottom-3 left-2 size-16 rounded-full border-[10px] border-[#f4ece3]" />
                <span className="absolute right-3 top-2 size-9 rounded-full bg-[#6f5140]" />
                <span className="absolute right-14 top-12 size-4 rounded-full bg-[#9a765c]" />
              </div>
              <div className="relative z-10 flex items-center gap-1.5">
                <span className="h-1 w-8 rounded-full bg-[#6f5140]" />
                <span className="h-1 w-4 rounded-full bg-[#d8b99a]" />
                <span className="h-1 w-4 rounded-full bg-[#dfd2c4]" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {workspaceTools.map((tool) => (
                <div key={tool.category} className="gradient-option flex min-h-11 flex-1 items-center gap-2 rounded-xl border border-[#eee5dc] px-2 py-2 sm:gap-2.5 sm:px-2.5">
                  <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${tool.color} text-base text-[#6f5140]`} aria-hidden="true">{tool.icon}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-[10px] font-semibold text-[#49372d] sm:text-xs">{t(tool.category)}</span>
                    <span className="mt-1 block h-1 w-8 rounded-full bg-[#dfd2c4]" />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#e9dfd3] pt-3">
            <span className="text-[9px] font-medium text-[#817367]">{t("Thoughtful tools for everyday makers")}</span>
            <span className="flex items-center gap-1 text-[9px] font-semibold text-[#6f5140]">
              <span className="size-1.5 rounded-full bg-[#9a765c]" />
              03
            </span>
          </div>
        </div>

        <div className="creative-note absolute bottom-5 left-3 z-20 max-w-[150px] -rotate-3 rounded-2xl border border-white/70 bg-[#fffaf4]/95 p-3 shadow-xl sm:bottom-9 sm:left-5 sm:max-w-[175px] sm:p-4">
          <span className="text-xl" aria-hidden="true">✦</span>
          <p className="mt-1 font-serif text-sm leading-tight text-[#49372d] sm:text-base">{t("Start with one small idea.")}</p>
        </div>

        <div className="creative-sticker absolute right-3 top-3 z-20 flex size-[68px] rotate-6 flex-col items-center justify-center rounded-full border border-white/80 text-center shadow-lg sm:right-7 sm:top-5 sm:size-20">
          <span className="text-[8px] font-semibold uppercase tracking-[0.12em]">{t("Made for")}</span>
          <span className="font-serif text-xl italic">{t("you")}</span>
        </div>

        <p className="absolute bottom-3 right-4 z-10 hidden text-[9px] font-semibold uppercase tracking-[0.18em] text-[#6f5140]/75 sm:block">
          {t("Three tools. One calmer workflow.")}
        </p>
      </div>
    </div>
  </section>
  );
};

export default Banner;
