import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import { SectionCards } from "@/components/section-cards";
import data from "./_lib/data.json"

export default function Home() {
  return (
    <>
      <SectionCards />
        <ChartAreaInteractive />
      <DataTable data={data} />
    </>
  );
}
