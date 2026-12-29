import { Typography } from "@/components/ui/typography"; // adjust to your Typography path

type LabeledDividerProps = {
  label: string;
};

export function LabeledDivider({ label }: LabeledDividerProps) {
  return (
    <section className="w-full flex items-center gap-3">
      <div className="flex-1 h-px bg-outline-variant" />
      <Typography variant="label-sm" className="text-muted-foreground">
        {label}
      </Typography>
      <div className="flex-1 h-px bg-outline-variant" />
    </section>
  );
}
