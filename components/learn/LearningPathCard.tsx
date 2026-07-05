import Link from "next/link";
import { Card } from "@/components/common/Card";

export function LearningPathCard({
  title,
  description,
  steps,
  href
}: {
  title: string;
  description: string;
  steps: string[];
  href: string;
}) {
  return (
    <Link href={href}>
      <Card className="h-full">
        <h3 className="text-2xl font-semibold text-ink">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-muted">{description}</p>
        <div className="mt-5 space-y-3">
          {steps.map((step, index) => (
            <div key={step} className="flex items-center gap-3 text-sm text-ink">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-accent/10 text-xs font-semibold text-accent">{index + 1}</span>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </Card>
    </Link>
  );
}
