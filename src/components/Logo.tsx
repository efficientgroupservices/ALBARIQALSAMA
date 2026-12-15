/** Working logo. Swap this component for the company's official artwork when supplied. */
export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={inverse ? "logo logo--inverse" : "logo"}>
      <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true" focusable="false">
        <rect className="logo__plate" width="42" height="42" />
        <path className="logo__mark" d="M8 33 18.200 9h6.200l-4.300 10.200h5.200L12.700 33z" />
        <path className="logo__mark" d="M27.200 15.600 34.600 33h-6l-4.300-10.500z" />
      </svg>
      <span className="logo__text">
        <strong>ALBARIQ ALSAMA</strong>
        <span>TECHNICAL SERVICES CO.</span>
      </span>
    </span>
  );
}
