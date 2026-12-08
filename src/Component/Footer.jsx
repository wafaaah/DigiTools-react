import SocialLinks from "../asssets/SocialLinks.png";
import BrandLogo from "./BrandLogo";
import useStorePreferences from "../context/useStorePreferences";

const Footer = () => {
  const { t } = useStorePreferences();

  return (
  <footer className="bg-[#3d3027] text-[#eadbcb]">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-8">
      <div>
        <a href="#/" aria-label={t("DigiTools home")} className="inline-flex text-xl">
          <BrandLogo inverse />
        </a>
        <p className="mt-4 max-w-sm text-sm leading-6 text-[#c8b7a5]">
          {t("Thoughtful digital resources for creators, professionals, and small teams.")}
        </p>
        <img className="mt-5 h-8 w-auto" src={SocialLinks} alt={t("Social media links")} />
      </div>

      <div>
        <h2 className="text-sm font-semibold text-white">{t("Explore")}</h2>
        <ul className="mt-4 space-y-3 text-sm text-[#c8b7a5]">
          <li><a className="transition hover:text-white" href="#products">{t("Shop all tools")}</a></li>
          <li><a className="transition hover:text-white" href="#benefits">{t("How it works")}</a></li>
          <li><a className="transition hover:text-white" href="#plans">{t("Plans")}</a></li>
        </ul>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-white">{t("Your account")}</h2>
        <ul className="mt-4 space-y-3 text-sm text-[#c8b7a5]">
          <li><a className="transition hover:text-white" href="#/login">{t("Log in")}</a></li>
          <li><a className="transition hover:text-white" href="#products">{t("Browse products")}</a></li>
        </ul>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-white">{t("Need help?")}</h2>
        <p className="mt-4 text-sm leading-6 text-[#c8b7a5]">
          {t("This storefront is a demo. Account authentication and payment processing need a connected service.")}
        </p>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-[#b49f8b] sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <span>{t("© 2026 DigiTools. All rights reserved.")}</span>
        <span>{t("Made for people who like their work to work better.")}</span>
      </div>
    </div>
  </footer>
  );
};

export default Footer;
