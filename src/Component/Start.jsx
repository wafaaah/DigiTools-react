import users from "../asssets/users.png";
import rocket from "../asssets/rocket.png";
import packages from "../asssets/packages.png";
import useStorePreferences from "../context/useStorePreferences";

const steps = [
  {
    image: users,
    title: "Create your account",
    description: "Sign in to unlock purchase options and keep your cart together.",
  },
  {
    image: packages,
    title: "Choose your tools",
    description: "Explore a considered collection and add the products you need.",
  },
  {
    image: rocket,
    title: "Get to work",
    description: "Digital products are designed to fit smoothly into your workflow.",
  },
];

const Start = () => {
  const { t } = useStorePreferences();

  return (
  <section className="bg-[#f4ece3] py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#9a765c]">{t("Simple by design")}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#3d3027] sm:text-4xl">{t("A better way to get started")}</h2>
        <p className="mt-4 leading-7 text-[#74665a]">{t("From finding the right resource to making it part of your everyday work.")}</p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {steps.map((step, index) => (
          <article key={step.title} className="gradient-option rounded-2xl border border-[#e5d8ca] bg-[#fbf8f4] p-7 shadow-[0_8px_24px_rgba(70,49,32,0.04)] transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-center justify-between">
              <span className="gradient-brand flex size-11 items-center justify-center rounded-full text-sm font-bold text-white">0{index + 1}</span>
              <img src={step.image} alt="" className="size-10 object-contain" />
            </div>
            <h3 className="mt-8 text-lg font-semibold text-[#3d3027]">{t(step.title)}</h3>
            <p className="mt-2 text-sm leading-6 text-[#817367]">{t(step.description)}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
  );
};

export default Start;
