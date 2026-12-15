const paths = {
  pin: "M19 9a7 7 0 1 0-14 0c0 5 7 13 7 13s7-8 7-13 M14 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  calendar: "M2 5h20v17H2z M2 10h20 M7 2v5 M17 2v5",
  scissors: "M9 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M21 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M8 17 20 2 M16 17 4 2",
  search: "M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M16 16l6 6",
};

export default function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} fillRule="evenodd" />
    </svg>
  );
}
