export function Stack({ value }: { value: string }) {
  return (
    <ul aria-label="Tecnologías del proyecto" className="tech">
      {value.split(" · ").map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
