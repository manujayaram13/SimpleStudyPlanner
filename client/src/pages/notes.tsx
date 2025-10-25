import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { NoteCard } from "@/components/note-card";
import { AddNoteDialog } from "@/components/add-note-dialog";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Note } from "@shared/schema";

export default function NotesPage() {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | undefined>();

  const { data: notes = [], isLoading } = useQuery<Note[]>({
    queryKey: ["/api/notes"],
  });

  const deleteNoteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/notes/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });
      toast({ title: "Note deleted successfully" });
    },
  });

  const createNoteMutation = useMutation({
    mutationFn: (note: Partial<Note>) => apiRequest("POST", "/api/notes", note),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });
      toast({ title: "Note created successfully" });
    },
  });

  const updateNoteMutation = useMutation({
    mutationFn: (data: { id: string; updates: Partial<Note> }) =>
      apiRequest("PATCH", `/api/notes/${data.id}`, data.updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notes"] });
      toast({ title: "Note updated successfully" });
    },
  });

  const handleDeleteNote = (id: string) => {
    deleteNoteMutation.mutate(id);
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setDialogOpen(true);
  };

  const handleSubmitNote = (noteData: Partial<Note>) => {
    if (editingNote) {
      updateNoteMutation.mutate(
        { id: editingNote.id, updates: noteData },
        {
          onSuccess: () => {
            setDialogOpen(false);
            setEditingNote(undefined);
          },
        }
      );
    } else {
      createNoteMutation.mutate(noteData, {
        onSuccess: () => {
          setDialogOpen(false);
        },
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-foreground">Notes</h1>
          <p className="text-sm text-muted-foreground mt-1">Your personal study notes</p>
        </div>
        <Button onClick={() => setDialogOpen(true)} data-testid="button-add-note">
          <Plus className="w-4 h-4 mr-2" />
          Add Note
        </Button>
      </div>

      {notes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No notes yet. Create your first note!</p>
        </div>
      ) : (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={handleEditNote}
              onDelete={handleDeleteNote}
            />
          ))}
        </div>
      )}

      <AddNoteDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setEditingNote(undefined);
        }}
        onSubmit={handleSubmitNote}
        note={editingNote}
      />
    </div>
  );
}
