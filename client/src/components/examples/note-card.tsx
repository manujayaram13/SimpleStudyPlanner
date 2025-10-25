import { NoteCard } from "../note-card";

export default function NoteCardExample() {
  const note = {
    id: "1",
    title: "JavaScript Tips",
    content: "Remember to use const by default, let when reassignment is needed. Arrow functions don't have their own 'this' context.",
  };

  return (
    <div className="p-6 max-w-md">
      <NoteCard
        note={note}
        onEdit={(note) => console.log("Edit note:", note)}
        onDelete={(id) => console.log("Delete note:", id)}
      />
    </div>
  );
}
