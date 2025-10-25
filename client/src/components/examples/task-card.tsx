import { TaskCard } from "../task-card";

export default function TaskCardExample() {
  const task = {
    id: "1",
    title: "Review JavaScript Fundamentals",
    description: "Go through ES6+ features and practice async/await patterns",
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    completed: false,
    priority: "high",
    category: "Programming",
  };

  return (
    <div className="p-6 max-w-2xl">
      <TaskCard
        task={task}
        onToggleComplete={(id) => console.log("Toggle complete:", id)}
        onEdit={(task) => console.log("Edit task:", task)}
        onDelete={(id) => console.log("Delete task:", id)}
      />
    </div>
  );
}
