import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import type { Note } from "@shared/schema";

interface NoteCardProps {
  note: Note;
  onEdit?: (note: Note) => void;
  onDelete?: (id: string) => void;
}

export function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
  return (
    <Card className="p-4 hover-elevate break-inside-avoid">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-lg font-medium text-foreground" data-testid={`text-note-title-${note.id}`}>
          {note.title}
        </h3>
        <div className="flex gap-1">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onEdit?.(note)}
            data-testid={`button-edit-note-${note.id}`}
          >
            <Pencil className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onDelete?.(note.id)}
            data-testid={`button-delete-note-${note.id}`}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <p className="text-sm text-muted-foreground whitespace-pre-wrap" data-testid={`text-note-content-${note.id}`}>
        {note.content}
      </p>
    </Card>
  );
}
