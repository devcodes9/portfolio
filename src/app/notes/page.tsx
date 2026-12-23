import { getContentList } from "@/lib/content";
import { SectionHeader } from "@/components/section-header";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Notes",
  description: "Short-form field notes on AI engineering, tools, and building.",
};

export default async function NotesPage() {
  const notes = await getContentList("notes");

  return (
    <div className="mx-auto max-w-[1100px] px-6 pt-10 pb-20 sm:px-10">
      <SectionHeader label="Notes" />

      {notes.length === 0 ? (
        <p className="t-body text-muted-foreground">
          No notes yet. Stay tuned.
        </p>
      ) : (
        <ul className="max-w-3xl">
          {notes.map((note) => (
            <li key={note.slug} className="border-b border-border">
              <Link href={`/notes/${note.slug}`} className="block py-5 group">
                <span className="t-title block mb-2 text-foreground link-quiet">
                  {note.title}
                </span>
                <span className="t-mono text-muted-foreground block mb-1.5">
                  {note.date}
                </span>
                <span className="t-mono text-muted-foreground block">
                  {note.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
