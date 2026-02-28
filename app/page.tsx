"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Plus,
  Filter,
  ArrowUpDown,
  Bell,
  Calendar as CalendarIcon,
  MessageSquare,
  Paperclip,
  AlertCircle,
  MoreHorizontal
} from "lucide-react";
import { TASKS, COLUMNS, USERS, LABELS } from "@/data/mock-data";
import { Task, ColumnId, Priority } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import TaskModal from "@/components/task-modal";
import { format } from "date-fns";

export default function BoardPage() {
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [filterPriority, setFilterPriority] = useState<Priority | "All">("All");
  const [filterAssignee, setFilterAssignee] = useState<string | "All">("All");
  const [sortBy, setSortBy] = useState<"None" | "DueDate" | "Title">("None");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [highlightHighPriority, setHighlightHighPriority] = useState(true);

  const processedTasks = useMemo(() => {
    let result = [...tasks];

    if (filterPriority !== "All") {
      result = result.filter((t) => t.priority === filterPriority);
    }
    if (filterAssignee !== "All") {
      result = result.filter((t) => t.assigneeId === filterAssignee);
    }
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(lowerQuery) ||
          t.description.toLowerCase().includes(lowerQuery)
      );
    }

    if (sortBy === "DueDate") {
      result.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      });
    } else if (sortBy === "Title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [tasks, filterPriority, filterAssignee, sortBy, searchQuery]);

  const onDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("taskId", id);
    e.dataTransfer.effectAllowed = "move";
  };

  const onDrop = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    if (taskId) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === taskId ? { ...t, columnId: columnId as ColumnId } : t
        )
      );
    }
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <header className="h-16 px-6 border-b border-border flex items-center justify-between bg-card shrink-0">
        <h2 className="text-xl font-semibold text-foreground">Team Kanban</h2>
        <div className="flex items-center gap-4">
          <div className="relative hidden sm:block w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tasks..."
              className="w-full pl-9 pr-4 py-2 bg-muted/50 border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-shadow"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button size="icon" variant="ghost" className="rounded-full">
            <Bell className="w-5 h-5 text-muted-foreground" />
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" /> New Task
          </Button>
        </div>
      </header>

      <div className="px-6 py-4 border-b border-border bg-background flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between shrink-0">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Priority:</span>
            <select
              className="bg-muted/50 border border-border text-sm rounded-md p-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-zinc-400 cursor-pointer"
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value as any)}
            >
              <option value="All">All</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Assignee:</span>
            <select
              className="bg-muted/50 border border-border text-sm rounded-md p-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-zinc-400 cursor-pointer"
              value={filterAssignee}
              onChange={(e) => setFilterAssignee(e.target.value)}
            >
              <option value="All">All Members</option>
              {USERS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant={highlightHighPriority ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setHighlightHighPriority(!highlightHighPriority)}
            className={cn(
              "transition-all",
              highlightHighPriority &&
                "bg-orange-100 text-orange-800 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:hover:bg-orange-900/50"
            )}
          >
            <AlertCircle className="w-4 h-4 mr-2" /> Highlight High Priority
          </Button>
          <div className="h-6 w-px bg-border"></div>
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Sort By:</span>
            <select
              className="bg-muted/50 border border-border text-sm rounded-md p-1.5 px-3 focus:outline-none focus:ring-2 focus:ring-zinc-400 cursor-pointer"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="None">None</option>
              <option value="DueDate">Due Date</option>
              <option value="Title">Title</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto p-6 bg-zinc-50/50 dark:bg-black/10">
        <div className="flex gap-6 h-full items-start">
          {COLUMNS.map((col) => (
            <div
              key={col.id}
              className="w-[340px] shrink-0 flex flex-col max-h-full rounded-xl bg-muted/40 border border-border/60 shadow-sm"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => onDrop(e, col.id)}
            >
              <div className="p-4 flex items-center justify-between border-b border-border/50 bg-card/50 rounded-t-xl">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                  {col.title}
                  <Badge variant="secondary" className="px-2 py-0.5 text-xs">
                    {processedTasks.filter((t) => t.columnId === col.id).length}
                  </Badge>
                </h3>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
              <div className="p-3 flex-1 overflow-y-auto space-y-3 custom-scrollbar">
                {processedTasks
                  .filter((t) => t.columnId === col.id)
                  .map((task) => {
                    const assignee = USERS.find((u) => u.id === task.assigneeId);
                    const labels = task.labelIds
                      .map((id) => LABELS.find((l) => l.id === id))
                      .filter(Boolean);
                    const isDimmed =
                      highlightHighPriority && task.priority !== "High";

                    return (
                      <div
                        key={task.id}
                        draggable
                        onDragStart={(e) => onDragStart(e, task.id)}
                        onClick={() => setSelectedTask(task)}
                        className={cn(
                          "bg-card p-4 rounded-lg border border-border shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing group",
                          isDimmed && "opacity-40 hover:opacity-100 grayscale-[0.5] hover:grayscale-0"
                        )}
                      >
                        <div className="flex flex-wrap gap-1.5 mb-2.5">
                          {labels.map(
                            (l) =>
                              l && (
                                <span
                                  key={l.id}
                                  className={cn(
                                    "text-[10px] px-2 py-0.5 rounded-full font-medium",
                                    l.colorHex
                                  )}
                                >
                                  {l.name}
                                </span>
                              )
                          )}
                        </div>
                        <h4 className="text-sm font-medium mb-3 leading-snug text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {task.title}
                        </h4>
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-3 text-xs text-muted-foreground font-medium">
                            {task.dueDate && (
                              <div className="flex items-center gap-1.5">
                                <CalendarIcon className="w-3.5 h-3.5" />{" "}
                                {format(new Date(task.dueDate), "MMM d")}
                              </div>
                            )}
                            <div className="flex items-center gap-1.5">
                              <MessageSquare className="w-3.5 h-3.5" />{" "}
                              {task.comments.length}
                            </div>
                            {task.attachmentsCount > 0 && (
                              <div className="flex items-center gap-1.5">
                                <Paperclip className="w-3.5 h-3.5" />{" "}
                                {task.attachmentsCount}
                              </div>
                            )}
                          </div>
                          {assignee && (
                            <Avatar
                              src={assignee.avatarUrl}
                              fallback={assignee.name.charAt(0)}
                              size="sm"
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedTask && (
        <TaskModal task={selectedTask} onClose={() => setSelectedTask(null)} />
      )}
    </div>
  );
}
