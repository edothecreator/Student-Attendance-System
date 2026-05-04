import { useState } from "react";
import {
  Users, GraduationCap, BookOpen, Building2,
  TrendingUp, TrendingDown, AlertCircle, Clock,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  mockDashboardStats,
  mockAbsenteeismByFiliere,
  mockAbsenteeismByModule,
  mockAttendanceTrends,
} from "@/lib/mock-data";
import { formatDate, formatPercent, ATTENDANCE_STATUS_COLORS } from "@/lib/utils";
import { cn } from "@/lib/utils";

const CHART_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: React.ElementType;
  trend?: { value: number; positive: boolean };
  color?: string;
}

function StatCard({ title, value, description, icon: Icon, trend, color = "bg-blue-500" }: StatCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
            {description && <p className="text-xs text-muted-foreground">{description}</p>}
            {trend && (
              <div className={cn("flex items-center gap-1 text-xs font-medium", trend.positive ? "text-green-600" : "text-red-600")}>
                {trend.positive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {trend.positive ? "+" : ""}{trend.value}% ce mois
              </div>
            )}
          </div>
          <div className={cn("p-3 rounded-xl", color)}>
            <Icon className="h-5 w-5 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function CardSkeleton() {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-3 w-32" />
          </div>
          <Skeleton className="h-12 w-12 rounded-xl" />
        </div>
      </CardContent>
    </Card>
  );
}

export function DashboardPage() {
  const [isLoading] = useState(false);
  const stats = mockDashboardStats;
  const absenteeismByFiliere = mockAbsenteeismByFiliere;
  const absenteeismByModule = mockAbsenteeismByModule;
  const trends = mockAttendanceTrends;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Tableau de bord</h2>
        <p className="text-muted-foreground">Vue d'ensemble du système de gestion des présences</p>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)
        ) : (
          <>
            <StatCard
              title="Total Étudiants"
              value={stats.totalStudents}
              description={`${stats.totalFilieres} filières actives`}
              icon={GraduationCap}
              trend={{ value: 5.2, positive: true }}
              color="bg-blue-500"
            />
            <StatCard
              title="Enseignants"
              value={stats.totalTeachers}
              description={`${stats.totalModules} modules enseignés`}
              icon={Users}
              color="bg-violet-500"
            />
            <StatCard
              title="Taux de présence"
              value={formatPercent(stats.overallAttendanceRate)}
              description="Moyenne globale"
              icon={TrendingUp}
              trend={{ value: 2.1, positive: true }}
              color="bg-emerald-500"
            />
            <StatCard
              title="Absences aujourd'hui"
              value={stats.todayAbsences}
              description={`${stats.pendingJustifications} justifications en attente`}
              icon={AlertCircle}
              trend={{ value: 3.5, positive: false }}
              color="bg-orange-500"
            />
          </>
        )}
      </div>

      {/* Charts row */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        {/* Attendance trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tendance des présences</CardTitle>
            <CardDescription>Évolution hebdomadaire sur les 6 dernières semaines</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={trends} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="presentGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="absentGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tickFormatter={(v) => new Date(v).toLocaleDateString("fr-MA", { month: "short", day: "numeric" })} tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(value, name) => [value, name === "presentCount" ? "Présents" : name === "absentCount" ? "Absents" : "En retard"]}
                  labelFormatter={(label) => formatDate(label)}
                />
                <Legend formatter={(v) => v === "presentCount" ? "Présents" : v === "absentCount" ? "Absents" : "En retard"} />
                <Area type="monotone" dataKey="presentCount" stroke="#3b82f6" fill="url(#presentGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="absentCount" stroke="#ef4444" fill="url(#absentGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="lateCount" stroke="#f59e0b" fill="none" strokeWidth={2} strokeDasharray="4 4" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Absenteeism by filière - pie */}
        <Card>
          <CardHeader>
            <CardTitle>Absentéisme par filière</CardTitle>
            <CardDescription>Taux d'absence par formation</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={absenteeismByFiliere}
                  dataKey="absenteeismRate"
                  nameKey="filiereCode"
                  cx="50%"
                  cy="50%"
                  outerRadius={70}
                  label={({ filiereCode, absenteeismRate }) => `${filiereCode}: ${absenteeismRate}%`}
                  labelLine={false}
                >
                  {absenteeismByFiliere.map((_, index) => (
                    <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`, "Taux d'absence"]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {absenteeismByFiliere.map((item, i) => (
                <div key={item.filiereCode} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }} />
                    <span className="text-muted-foreground">{item.filiereCode}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={item.absenteeismRate} className="w-16 h-1.5" />
                    <span className="font-medium w-10 text-right">{item.absenteeismRate}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom row */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Absenteeism by module */}
        <Card>
          <CardHeader>
            <CardTitle>Absentéisme par module</CardTitle>
            <CardDescription>Top modules avec le plus d'absences</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={absenteeismByModule} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[0, 25]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="moduleCode" tick={{ fontSize: 10 }} width={80} />
                <Tooltip formatter={(v) => [`${v}%`, "Taux d'absence"]} />
                <Bar dataKey="absenteeismRate" fill="#3b82f6" radius={[0, 4, 4, 0]}>
                  {absenteeismByModule.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={entry.absenteeismRate > 15 ? "#ef4444" : entry.absenteeismRate > 10 ? "#f59e0b" : "#3b82f6"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent absences */}
        <Card>
          <CardHeader>
            <CardTitle>Absences récentes</CardTitle>
            <CardDescription>Dernières absences enregistrées</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stats.recentAbsences.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                  <Clock className="h-8 w-8 mb-2 opacity-50" />
                  <p className="text-sm">Aucune absence récente</p>
                </div>
              ) : (
                stats.recentAbsences.map((record) => (
                  <div key={record.id} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium">
                        {record.studentName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                      </div>
                      <div>
                        <p className="text-sm font-medium leading-none">{record.studentName}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{record.moduleName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={cn("text-xs border", ATTENDANCE_STATUS_COLORS[record.status])}>
                        {record.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">{formatDate(record.date)}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
