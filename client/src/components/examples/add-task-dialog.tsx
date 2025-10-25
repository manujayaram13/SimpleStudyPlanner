import { useState } from "react";
import { AddTaskDialog } from "../add-task-dialog";
import { Button } from "@/components/ui/button";

export default function AddTaskDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Add Task Dialog</Button>
      <AddTaskDialog
        open={open}
        onOpenChange={setOpen}
        onSubmit={(task) => {
          console.log("Task submitted:", task);
          setOpen(false);
        }}
      />
    </div>
  );
}
