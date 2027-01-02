const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const icon = (children) => function Icon(props) { return <svg {...base} {...props}>{children}</svg>; };

export const User = icon(<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></>);
export const Stethoscope = icon(<><path d="M5 3v6a5 5 0 0 0 10 0V3M10 14v2a5 5 0 0 0 10 0v-2" /><circle cx="20" cy="11" r="2.5" /></>);
export const Mail = icon(<><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></>);
export const Lock = icon(<><rect x="5" y="11" width="14" height="10" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>);
export const Phone = icon(<path d="M7 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-2.5l-4.5-2-2 2.5a13 13 0 0 1-5.5-5.500l2.5-2z" />);
export const Calendar = icon(<><rect x="4" y="5" width="16" height="16" rx="2.5" /><path d="M4 10h16M9 3v4M15 3v4" /></>);
export const People = icon(<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c0-3.800 3-6 6.500-6s6.500 2.200 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.500M18 14.500c2.200.8 3.500 2.700 3.500 5.500" /></>);
export const Briefcase = icon(<><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>);
export const MapPin = icon(<><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>);
export const Eye = ({ off }) => <svg {...base}><path d="M2 12s3.6-6.500 10-6.500S22 12 22 12s-3.6 6.500-10 6.500S2 12 2 12z" /><circle cx="12" cy="12" r="3" />{off && <path d="M4 20 20 4" />}</svg>;
export const ArrowRight = icon(<path d="M4 12h15M13 6l6 6-6 6" />);
export const ArrowLeft = icon(<path d="M20 12H5M11 6l-6 6 6 6" />);
export const ChevronDown = icon(<path d="m6 9 6 6 6-6" />);
export const ChevronUp = icon(<path d="m6 15 6-6 6 6" />);
export const ChevronRight = icon(<path d="m9 6 6 6-6 6" />);
