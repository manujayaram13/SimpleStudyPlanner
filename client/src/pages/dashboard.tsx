import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { TaskCard } from "@/components/task-card";
import { NoteCard } from "@/components/note-card";
import { AddTaskDialog } from "@/components/add-task-dialog";
import { AddNoteDialog } from "@/components/add-note-dialog";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Task, Note } from "@shared/schema";

export default function Dashboard() {
  const { toast } = useToast();
  const [taskDialogOpen, setTaskDialogOpen] = useState(false);
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [editingNote, setEditingNote] = useState<Note | undefined>();

  const { data: tasks = [], isLoading: tasksLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const { data: notes = [], isLoading: notesLoading } = useQuery<Note[]>({
    queryKey: ["/api/notes"],
  });

  const updateTaskMutation = useMutation({
    mutationFn: (data: { id: string; updates: Partial<Task> }) =>
      apiRequest("PATCH", `/api/tasks/${data.id}`, data.updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/tasks/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({ title: "Task deleted successfully" });
    },
  });

  const createTaskMutation = useMutation({
    mutationFn: (task: Partial<Task>) => apiRequest("POST", "/api/tasks", task),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({ title: "Task created successfully" });
    },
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

  const handleToggleTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      updateTaskMutation.mutate({ id, updates: { completed: !task.completed } });
    }
  };

  const handleDeleteTask = (id: string) => {
    deleteTaskMutation.mutate(id);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setTaskDialogOpen(true);
  };

  const handleSubmitTask = (taskData: Partial<Task>) => {
    if (editingTask) {
      updateTaskMutation.mutate(
        { id: editingTask.id, updates: taskData },
        {
          onSuccess: () => {
            setTaskDialogOpen(false);
            setEditingTask(undefined);
            toast({ title: "Task updated successfully" });
          },
        }
      );
    } else {
      createTaskMutation.mutate(taskData, {
        onSuccess: () => {
          setTaskDialogOpen(false);
        },
      });
    }
  };

  const handleDeleteNote = (id: string) => {
    deleteNoteMutation.mutate(id);
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setNoteDialogOpen(true);
  };

  const handleSubmitNote = (noteData: Partial<Note>) => {
    if (editingNote) {
      updateNoteMutation.mutate(
        { id: editingNote.id, updates: noteData },
        {
          onSuccess: () => {
            setNoteDialogOpen(false);
            setEditingNote(undefined);
          },
        }
      );
    } else {
      createNoteMutation.mutate(noteData, {
        onSuccess: () => {
          setNoteDialogOpen(false);
        },
      });
    }
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const upcomingTasks = tasks.filter(t => !t.completed).slice(0, 5);
  const recentNotes = notes.slice(0, 3);

  if (tasksLoading || notesLoading) {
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
          <h1 className="text-3xl font-semibold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Overview of your study progress</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setTaskDialogOpen(true)} data-testid="button-add-task">
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
          <Button variant="outline" onClick={() => setNoteDialogOpen(true)} data-testid="button-add-note">
            <Plus className="w-4 h-4 mr-2" />
            Add Note
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold" data-testid="text-total-tasks">{tasks.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {completedCount} completed
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Due Today</CardTitle>
            <Clock className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold" data-testid="text-due-today">
              {tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate).toDateString() === new Date().toDateString()).length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Tasks to complete
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <AlertCircle className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold text-destructive" data-testid="text-overdue">
              {tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Need attention
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Upcoming Tasks</h2>
          </div>
          {upcomingTasks.length === 0 ? (
            <Card className="p-8 text-center">
              <CheckCircle2 className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">No pending tasks. Great job!</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {upcomingTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleComplete={handleToggleTask}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Quick Notes</h2>
          </div>
          {recentNotes.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">No notes yet</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {recentNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={handleEditNote}
                  onDelete={handleDeleteNote}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <AddTaskDialog
        open={taskDialogOpen}
        onOpenChange={(open) => {
          setTaskDialogOpen(open);
          if (!open) setEditingTask(undefined);
        }}
        onSubmit={handleSubmitTask}
        task={editingTask}
      />

      <AddNoteDialog
        open={noteDialogOpen}
        onOpenChange={(open) => {
          setNoteDialogOpen(open);
          if (!open) setEditingNote(undefined);
        }}
        onSubmit={handleSubmitNote}
        note={editingNote}
      />
    </div>
  );
}
