const BrandLogo = ({ inverse = false, compact = false }) => (
  <span className="inline-flex items-center gap-2.5">
    <span className="gradient-brand relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl shadow-[0_4px_12px_rgba(87,62,49,0.22)]">
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-7">
        <path d="M8 6h7a10 10 0 0 1 0 20H8V6Zm5 4v12h2a6 6 0 0 0 0-12h-2Z" fill="white" fillRule="evenodd" />
        <path d="m23 4 1.4 3.6L28 9l-3.6 1.4L23 14l-1.4-3.6L18 9l3.6-1.4L23 4Z" fill="#f3dcc3" />
      </svg>
    </span>
    {!compact && (
      <span className={`font-bold tracking-tight ${inverse ? "text-white" : "text-[#3d3027]"}`}>
        DigiTools
      </span>
    )}
  </span>
);

export default BrandLogo;
