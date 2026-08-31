export function RevenueWaterfallV2({ data }: { data: { month: string; mrr: number; churn: number }[] }) {
  return (
    <div className="p-4">
      <h3 className="font-semibold">Revenue Waterfall v2</h3>
      <div className="h-64 flex items-end gap-1">
        {data.map(d => (
          <div key={d.month} className="flex-1 bg-blue-500" style={{ height: `${d.mrr/100}px` }} title={`${d.month}: $${d.mrr} churn ${d.churn}%`} />
        ))}
      </div>
    </div>
  );
}
