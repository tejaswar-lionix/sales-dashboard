export function RepLeaderboard({ reps }: { reps: { name: string; territory: string; quota: number; attained: number }[] }) {
  return (
    <div>
      <h3>Rep Leaderboard</h3>
      <table className="w-full">
        <thead><tr><th>Rep</th><th>Territory</th><th>Attainment</th></tr></thead>
        <tbody>
          {reps.sort((a,b)=> b.attained/b.quota - a.attained/a.quota).map(r=>(
            <tr key={r.name}><td>{r.name}</td><td>{r.territory}</td><td>{(r.attained/r.quota*100).toFixed(1)}%</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
