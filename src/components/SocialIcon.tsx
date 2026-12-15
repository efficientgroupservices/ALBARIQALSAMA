/** Brand marks for the social profiles in company.social, matched by name. Unknown names get a link icon. */
const filled: Record<string, string> = {
  facebook:
    "M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.4V21h3.1Z",
};
const stroked: Record<string, string> = {
  instagram:
    "M8 3.5h8A4.5 4.5 0 0 1 20.5 8v8a4.5 4.5 0 0 1-4.5 4.5H8A4.5 4.5 0 0 1 3.5 16V8A4.5 4.5 0 0 1 8 3.5ZM12 15.8a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6ZM17 7h0",
  linkedin: "M6.5 10v8.5M6.5 6.2h0M10.5 18.5V10M10.5 13.5c0-2.2 1.3-3.6 3.2-3.6s3 1.3 3 3.6v5",
  youtube:
    "M3.5 8.2c.1-1.5 1.2-2.6 2.7-2.7a90 90 0 0 1 11.6 0c1.5.1 2.6 1.2 2.7 2.7a40 40 0 0 1 0 7.6c-.1 1.5-1.2 2.6-2.7 2.7a90 90 0 0 1-11.6 0c-1.5-.1-2.6-1.2-2.7-2.7a40 40 0 0 1 0-7.6ZM10.3 9.3v5.4l4.6-2.7-4.6-2.7Z",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
};

export function SocialIcon({ name, size = 20 }: { name: string; size?: number }) {
  const key = name.toLowerCase();
  const fill = filled[key];
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      {...(fill
        ? { fill: "currentColor" }
        : { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" })}
    >
      <path d={fill ?? stroked[key] ?? stroked.link} />
    </svg>
  );
}
