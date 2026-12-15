/** Line icons drawn on a 24px grid. Decorative: the text beside them carries the meaning. */
const paths = {
  home: "M3.5 11 12 4l8.5 7M5.5 9.5V20h13V9.5M10 20v-6h4v6",
  building: "M5 20.5V4h9v16.5M14 9h5v11.5M3 20.5h18M8 8h3M8 12h3M8 16h3M16.5 13h0M16.5 16.5h0",
  office: "M4 20.5V7.5h16v13M4 12h16M4 16.2h16M9 7.5V4h6v3.5M2.5 20.5h19M9.3 7.5v13M14.7 7.5v13",
  shop: "M4.5 10.5V20h15v-9.5M3.5 9 5.3 4h13.4l1.8 5a2.8 2.8 0 0 1-5.6 0 2.9 2.9 0 0 1-5.8 0 2.8 2.8 0 0 1-5.6 0ZM9.5 20v-5.5h5V20",
  keys: "M8 15.8a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6ZM11.8 12H21v3.2M17 12v2.6M8 12h0",
  crane: "M7 20.5V4M4.5 20.5h5M7 7h13.5M7 4l9 3M3.5 7H7M3.5 7v2.5M18 7v5M16.5 12h3v2.5h-3z",
  clipboard: "M8.5 5H5.5v15.5h13V5h-3M8.5 3.5h7v3h-7zM8.5 11l1.2 1.2 2-2.2M14 11.5h2M8.5 16l1.2 1.2 2-2.2M14 16.5h2",
  factory: "M3.5 20.5V10l5.5 3.5V10l5.5 3.5V4.5h3.2l1.3 16M2.5 20.5h19M7 17h0M11 17h0M15 17h0",
  phone: "M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z",
  mail: "M3.5 5.5h17v13h-17zM3.5 6.5l8.5 7 8.5-7",
  pin: "M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0C5.500 15 12 21 12 21ZM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  chat: "M4 20l1.300-4A8 8 0 1 1 8.200 18.800L4 20ZM9 9.200c0 3 2.800 5.800 5.800 5.800l1-1.600-2-1.100-.900.700a5 5 0 0 1-2-2l.700-.900-1.100-2L9 9.200Z",
  clock: "M12 20.500a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17ZM12 7.500V12l3 2",
  arrow: "M4 12h15M13.500 6.500 19 12l-5.500 5.500",
  chevron: "M6 9.500 12 15.500 18 9.500",
  check: "M5 12.500 9.500 17 19 7",
  cross: "M6.500 6.500l11 11M17.500 6.500l-11 11",
  menu: "M3.500 7h17M3.500 12h17M3.500 17h17",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  );
}
