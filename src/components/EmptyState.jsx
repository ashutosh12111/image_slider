import { ImageOff } from "lucide-react";

export default function EmptyState({ title, text, action }) {
  return (
    <section className="rounded-md border border-dashed border-zinc-300 bg-white px-6 py-10 text-center shadow-soft">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-zinc-100 text-zinc-600">
        <ImageOff size={24} />
      </div>
      <h2 className="text-lg font-bold text-zinc-950">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-zinc-500">{text}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </section>
  );
}
