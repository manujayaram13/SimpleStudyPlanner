import { useState } from "react";
import { AddNoteDialog } from "../add-note-dialog";
import { Button } from "@/components/ui/button";

export default function AddNoteDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Add Note Dialog</Button>
      <AddNoteDialog
        open={open}
        onOpenChange={setOpen}
        onSubmit={(note) => {
          console.log("Note submitted:", note);
          setOpen(false);
        }}
      />
    </div>
  );
}
