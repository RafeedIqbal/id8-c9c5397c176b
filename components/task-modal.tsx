"use client";

import { useEffect, useState } from "react";
import {
  X,
  Clock,
  Link as LinkIcon,
  Archive,
  Trash2,
  Send,
  AlignLeft,
  MessageSquare,
  Paperclip,
  Activity,
} from "lucide-react";
import { Task } from "@/types";
import { USERS, LABELS, COLUMNS } from "@/data/mock-data";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TaskModalProps {
  task: Task;
  onClose: () => void;
}

export default function TaskModal({ task, onClose }: TaskModalProps) {
  const [isTyping, setIsTyping] = useState(false);
  const [newComment, setNewComment] = useState("");

  const assignee = USERS.find((u) => u.id === task.assigneeId);
  const column = COLUMNS.find((c) => c.id === task.columnId);
  const labels = task.labelIds
    .map((id) => LABELS.find((l) => l.id === id))
    .filter(Boolean);

  useEffect(() => {
    // Simulated typing indicator effect
    const timeout1 = setTimeout(() => setIsTyping(true), 1500);
    const timeout2 = setTimeout(() => setIsTyping(false), 5000);
    const interval = setInterval(() => {
      setIsTyping(true);
      setTimeout(() => setIsTyping(false), 3000);
    }, 12000);

    return () => {
      clearTimeout(timeout1);
      clearTimeout(timeout2);
      clearInterval(interval);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-card w-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar">
          <div className="flex items-center gap-3 mb-6">
            <Badge variant="outline" className="text-xs uppercase tracking-wider font-semibold">
              {task.id}
            </Badge>
            {column && (
              <Badge variant="secondary" className="text-xs">
                {column.title}
              </Badge>
            )}
            <div className="ml-auto flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="md:hidden"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-foreground mb-6 leading-tight">
            {task.title}
          </h2>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                Assignee
              </h4>
              <div className="flex items-center gap-3">
                <Avatar
                  src={assignee?.avatarUrl}
                  fallback={assignee?.name?.charAt(0) || "U"}
                  size="md"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {assignee?.name || "Unassigned"}
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                Due Date
              </h4>
              <div className="flex items-center gap-2 text-sm font-medium bg-muted/50 w-fit px-3 py-1.5 rounded-md text-foreground">
                <Clock className="w-4 h-4 text-muted-foreground" />
                {task.dueDate
                  ? format(new Date(task.dueDate), "MMM d, yyyy")
                  : "No due date"}
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h4 className="text-sm font-semibold text-muted-foreground mb-3">
              Labels
            </h4>
            <div className="flex flex-wrap gap-2">
              {labels.map(
                (l) =>
                  l && (
                    <span
                      key={l.id}
                      className={cn(
                        "px-3 py-1 rounded-full text-xs font-semibold shadow-sm",
                        l.colorHex
                      )}
                    >
                      {l.name}
                    </span>
                  )
              )}
            </div>
          </div>

          <div className="mb-10">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
              <AlignLeft className="w-4 h-4 text-muted-foreground" /> Description
            </h4>
            <div className="bg-muted/30 p-4 rounded-xl border border-border/50 text-sm text-foreground/90 leading-relaxed">
              {task.description}
            </div>
          </div>

          {/* Comments Section */}
          <div>
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-6">
              <MessageSquare className="w-4 h-4 text-muted-foreground" /> Activity
            </h4>

            <div className="space-y-6 mb-6">
              {task.comments.map((comment) => {
                const user = USERS.find((u) => u.id === comment.userId);
                return (
                  <div key={comment.id} className="flex gap-4">
                    <Avatar
                      src={user?.avatarUrl}
                      fallback={user?.name?.charAt(0) || "U"}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold">
                          {user?.name}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(comment.timestamp), "MMM d, h:mm a")}
                        </span>
                      </div>
                      <div className="text-sm text-foreground/90 bg-muted/40 p-3 rounded-xl rounded-tl-none border border-border/50">
                        {comment.content}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Simulated Typing Indicator */}
              {isTyping && (
                <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-2">
                  <Avatar
                    src={USERS[2]?.avatarUrl}
                    fallback="CD"
                  />
                  <div className="bg-muted/40 px-4 py-3 rounded-2xl rounded-tl-none border border-border/50 w-fit">
                    <div className="flex gap-1.5 items-center h-4">
                      <span
                        className="w-1.5 h-1.5 bg-muted-foreground/60 rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-muted-foreground/60 rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 bg-muted-foreground/60 rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-4 mt-8">
              <Avatar
                src={USERS[0]?.avatarUrl}
                fallback="AC"
              />
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="flex-1 bg-background border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-400"
                />
                <Button size="icon" disabled={!newComment.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar / Quick Actions */}
        <div className="w-full md:w-72 bg-muted/20 border-t md:border-t-0 md:border-l border-border p-6 md:p-8 flex flex-col">
          <div className="hidden md:flex justify-end mb-8">
            <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-muted">
              <X className="w-5 h-5 text-muted-foreground" />
            </Button>
          </div>

          <div className="space-y-8">
            <div>
              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">
                Quick Actions
              </h4>
              <div className="space-y-2.5">
                <Button
                  variant="outline"
                  className="w-full justify-start text-sm h-10 bg-background/50"
                >
                  <LinkIcon className="w-4 h-4 mr-3 text-muted-foreground" /> Copy Link
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start text-sm h-10 bg-background/50"
                >
                  <Paperclip className="w-4 h-4 mr-3 text-muted-foreground" /> Add Attachment
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start text-sm h-10 bg-background/50"
                >
                  <Archive className="w-4 h-4 mr-3 text-muted-foreground" /> Archive Task
                </Button>
                <Button
                  variant="danger"
                  className="w-full justify-start text-sm h-10 mt-4 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 border border-red-100 dark:bg-red-950/30 dark:border-red-900/40 dark:text-red-400 dark:hover:bg-red-900/50"
                >
                  <Trash2 className="w-4 h-4 mr-3" /> Delete Task
                </Button>
              </div>
            </div>
            
            <div>
              <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">
                Task Details
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Priority</span>
                  <Badge variant={task.priority === "High" ? "default" : "secondary"}>{task.priority}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Attachments</span>
                  <span className="font-medium text-foreground">{task.attachmentsCount} files</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
