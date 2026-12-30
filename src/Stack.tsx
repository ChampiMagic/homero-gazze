import { useEnglish } from "./idioma";
export function Stack({ value }: { value: string }) {
  const en = useEnglish();
  return (
    <ul
      aria-label={en ? "Project technologies" : "Tecnologías del proyecto"}
      className="tech"
    >
      {value.split(" · ").map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
