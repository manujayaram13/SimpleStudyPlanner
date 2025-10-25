import { Calendar as CalendarIcon } from "lucide-react";

export default function CalendarPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-foreground">Calendar</h1>
        <p className="text-sm text-muted-foreground mt-1">View your tasks in calendar format</p>
      </div>
      
      <div className="flex flex-col items-center justify-center py-20">
        <CalendarIcon className="w-16 h-16 text-muted-foreground mb-4" />
        <h2 className="text-xl font-medium text-foreground mb-2">Calendar View Coming Soon</h2>
        <p className="text-sm text-muted-foreground text-center max-w-md">
          Visualize your tasks and deadlines in a calendar view
        </p>
      </div>
    </div>
  );
}
