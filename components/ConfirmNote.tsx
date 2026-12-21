/** Shown on local and preview builds only. Never rendered on the production site. */
export default function ConfirmNote({ items }: { items: string[] }) {
  if (process.env.VERCEL_ENV === "production") return null;
  return (
    <aside className="confirm" role="note">
      <strong>Private preview · to confirm before publishing</strong>
      <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
    </aside>
  );
}
