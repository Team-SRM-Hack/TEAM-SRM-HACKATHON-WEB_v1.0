import Avatar from "./Avatar";
import { Empty, GroupHeading } from "./shared";
import { matches } from "./search";

export default function LeaderboardTab({ announced, query }) {
  const board = announced.filter((p) => matches(query, p.name, "leaderboard"));

  return (
    <section aria-labelledby="teams-leaderboard">
      <GroupHeading id="teams-leaderboard">Leaderboard</GroupHeading>
      {board.length === 0 && <Empty query={query} />}
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {board.map((p) => (
          <li key={p.id} data-tilt data-glow className="flex flex-col items-center gap-3 rounded-2xl border border-[#aacdfc29] bg-[#0a1230cc] p-4 text-center">
            <Avatar name={p.name} src={p.photo} className="h-28 w-28 text-lg" />
            <p className="text-base font-bold">{p.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
