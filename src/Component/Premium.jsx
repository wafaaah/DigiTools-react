import useStorePreferences from "../context/useStorePreferences";

const Premium = () => {
    const { t } = useStorePreferences();

    return (
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 pb-7 pt-20 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
            <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a765c]">{t("The collection / 2026")}</p>
                <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#3d3027] sm:text-5xl">{t("Tools for your kind of work.")}</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-[#817367] md:text-right">
                {t("Thoughtfully selected digital goods to make the everyday feel a little more considered.")}
            </p>
        </div>
    );
};

export default Premium;