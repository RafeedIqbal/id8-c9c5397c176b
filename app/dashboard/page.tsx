"use client";

import { useMemo } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import {
  CheckCircle2,
  AlertCircle,
  Users,
  ClipboardList,
  Clock,
  Activity,
} from "lucide-react";
import { TASKS, USERS } from "@/data/mock-data";
import { Avatar } from "@/components/ui/avatar";

const COLORS = ["#3b82f6", "#eab308", "#a855f7", "#22c55e"];

const METRICS = {
  totalTasks: 42,
  completedThisWeek: 12,
  overdueTasks: 3,
  teamCapacity: 85,
};

const ACTIVITY_LOGS = [
  {
    id: "al1",
    user: USERS[0],
    action: 'moved task "Design Authentication Modal" to In Progress',
    time: "10 minutes ago",
  },
  {
    id: "al2",
    user: USERS[2],
    action: 'commented on "Update API Documentation"',
    time: "1 hour ago",
  },
  {
    id: "al3",
    user: USERS[1],
    action: 'completed task "Fix Navigation Bug"',
    time: "2 hours ago",
  },
  {
    id: "al4",
    user: USERS[3],
    action: 'created new task "User Research Q3"',
    time: "Yesterday",
  },
  {
    id: "al5",
    user: USERS[4],
    action: 'attached 3 files to "Onboarding Flow"',
    time: "Yesterday",
  },
];

export default function DashboardPage() {
  const statusData = useMemo(() => {
    const counts = { todo: 0, "in-progress": 0, "in-review": 0, done: 0 };
    TASKS.forEach((t) => {
      if (counts[t.columnId] !== undefined) counts[t.columnId]++;
    });
    return [
      { name: "To Do", value: counts["todo"] },
      { name: "In Progress", value: counts["in-progress"] },
      { name: "In Review", value: counts["in-review"] },
      { name: "Done", value: counts["done"] },
    ];
  }, []);

  return (
    <div className="flex flex-col h-full bg-background overflow-y-auto">
      <header className="h-16 px-6 border-b border-border flex items-center justify-between bg-card shrink-0">
        <h2 className="text-xl font-semibold text-foreground">
          Project Summary
        </h2>
      </header>

      <div className="p-6 space-y-6 max-w-6xl mx-auto w-full">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center">
              <ClipboardList className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                Total Tasks
              </p>
              <h3 className="text-2xl font-bold text-foreground">
                {METRICS.totalTasks}
              </h3>
            </div>
          </div>
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                Completed This Week
              </p>
              <h3 className="text-2xl font-bold text-foreground">
                {METRICS.completedThisWeek}
              </h3>
            </div>
          </div>
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                Overdue Tasks
              </p>
              <h3 className="text-2xl font-bold text-foreground">
                {METRICS.overdueTasks}
              </h3>
            </div>
          </div>
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">
                Team Capacity
              </p>
              <h3 className="text-2xl font-bold text-foreground">
                {METRICS.teamCapacity}%
              </h3>
            </div>
          </div>
        </div>

        {/* Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Doughnut Chart */}
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 flex flex-col min-h-[400px]">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              Task Status Distribution
            </h3>
            <div className="flex-1 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%" minHeight={300}>
                <PieChart>
                  <Pie
                    data={statusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {statusData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: "8px",
                      border: "1px solid var(--border)",
                      backgroundColor: "var(--card)",
                      color: "var(--foreground)",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    itemStyle={{ color: "var(--foreground)" }}
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    iconType="circle"
                    formatter={(value) => (
                      <span className="text-foreground font-medium ml-1">
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 flex flex-col min-h-[400px]">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Activity className="w-5 h-5 text-muted-foreground" />
              Recent Activity
            </h3>
            <div className="flex-1 overflow-y-auto pr-4 space-y-6">
              {ACTIVITY_LOGS.map((log, i) => (
                <div key={log.id} className="flex gap-4 relative group">
                  {i !== ACTIVITY_LOGS.length - 1 && (
                    <div className="absolute left-5 top-10 bottom-[-24px] w-0.5 bg-border group-hover:bg-muted-foreground/30 transition-colors" />
                  )}
                  <Avatar
                    src={log.user.avatarUrl}
                    fallback={log.user.name.charAt(0)}
                    className="ring-4 ring-card z-10 w-10 h-10"
                  />
                  <div className="flex flex-col pt-0.5">
                    <p className="text-sm text-foreground leading-relaxed">
                      <span className="font-semibold">{log.user.name}</span>{" "}
                      {log.action}
                    </p>
                    <span className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1 font-medium">
                      <Clock className="w-3.5 h-3.5" /> {log.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
