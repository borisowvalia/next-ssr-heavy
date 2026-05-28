import { ChartView } from './ChartView';

export const dynamic = 'force-dynamic';

async function generateData() {
  await new Promise((r) => setTimeout(r, 50));
  return Array.from({ length: 100 }, (_, i) => ({
    name: `T${i}`,
    sales: Math.floor(Math.random() * 10000),
    visits: Math.floor(Math.random() * 50000),
    conversion: Math.random() * 100,
  }));
}

export default async function ChartPage() {
  const data = await generateData();
  return <ChartView data={data} />;
}
