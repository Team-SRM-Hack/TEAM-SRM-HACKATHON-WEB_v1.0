export function GroupHeading({ id, children, note }) {
  return (
    <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 id={id} className="text-xl font-semibold tracking-tight sm:text-2xl">
        {children}
      </h3>
      {note && <p className="text-sm text-[#9fb0cf]">{note}</p>}
    </div>
  );
}

export function Pill({ children }) {
  return (
    <span className="inline-block rounded-full border border-[#aacdfc55] bg-[#a1ccff14] px-2.5 py-0.5 text-xs font-medium text-[#cfe6ff]">
      {children}
    </span>
  );
}

export function Empty({ query }) {
  return (
    <p className="rounded-2xl border border-dashed border-[#aacdfc44] p-6 text-center text-[#9fb0cf]">
      No matches for “{query}”.
    </p>
  );
}
