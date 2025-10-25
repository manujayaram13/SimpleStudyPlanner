import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus, Filter } from "lucide-react";
import { TaskCard } from "@/components/task-card";
import { AddTaskDialog } from "@/components/add-task-dialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Task } from "@shared/schema";

export default function TasksPage() {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const { data: tasks = [], isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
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
    setDialogOpen(true);
  };

  const handleSubmitTask = (taskData: Partial<Task>) => {
    if (editingTask) {
      updateTaskMutation.mutate(
        { id: editingTask.id, updates: taskData },
        {
          onSuccess: () => {
            setDialogOpen(false);
            setEditingTask(undefined);
            toast({ title: "Task updated successfully" });
          },
        }
      );
    } else {
      createTaskMutation.mutate(taskData, {
        onSuccess: () => {
          setDialogOpen(false);
        },
      });
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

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
          <h1 className="text-3xl font-semibold text-foreground">All Tasks</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your study tasks</p>
        </div>
        <Button onClick={() => setDialogOpen(true)} data-testid="button-add-task">
          <Plus className="w-4 h-4 mr-2" />
          Add Task
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Filter:</span>
        </div>
        <div className="flex gap-2">
          <Badge
            className={`cursor-pointer ${filter === "all" ? "" : "no-default-hover-elevate bg-secondary/50"}`}
            onClick={() => setFilter("all")}
            data-testid="filter-all"
          >
            All ({tasks.length})
          </Badge>
          <Badge
            className={`cursor-pointer ${filter === "active" ? "" : "no-default-hover-elevate bg-secondary/50"}`}
            onClick={() => setFilter("active")}
            data-testid="filter-active"
          >
            Active ({tasks.filter(t => !t.completed).length})
          </Badge>
          <Badge
            className={`cursor-pointer ${filter === "completed" ? "" : "no-default-hover-elevate bg-secondary/50"}`}
            onClick={() => setFilter("completed")}
            data-testid="filter-completed"
          >
            Completed ({tasks.filter(t => t.completed).length})
          </Badge>
        </div>
      </div>

      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No tasks found</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={handleToggleTask}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          ))
        )}
      </div>

      <AddTaskDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) setEditingTask(undefined);
        }}
        onSubmit={handleSubmitTask}
        task={editingTask}
      />
    </div>
  );
}
