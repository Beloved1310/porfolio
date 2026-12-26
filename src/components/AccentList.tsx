// The site's one list style: short lines beside an amber rule.
const AccentList = ({ items, className = "" }: { items: string[]; className?: string }) => (
  <ul className={`space-y-2.5 border-l-2 border-amber-500 pl-5 ${className}`}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export default AccentList;
