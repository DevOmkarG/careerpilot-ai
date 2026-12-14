import { Card } from "./ui";

export default function InfoCard({ title, children }) {
  return (
    <Card padding="lg">
      <h2 className="mb-5 font-serif text-[30px] leading-tight text-ink">{title}</h2>
      {children}
    </Card>
  );
}
