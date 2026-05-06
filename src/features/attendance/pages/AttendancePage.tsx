import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Filter, Download, Plus, ClipboardList, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/app/providers/AuthContext";
import { mockAttendanceRecords, mockFilieres } from "@/lib/mock-data";
import { cn, formatDate, ATTENDANCE_STATUS_COLORS } from "@/lib/utils";
import type { AttendanceStatus } from "@/types";

const PAGE_SIZE = 10;

const STATUS_LABELS: Record<AttendanceStatus, string> = {
  PRESENT: "Présent",
  ABSENT: "Absent",
  LATE: "En retard",
  EXCUSED: "Excusé",
};

export function AttendancePage() {
  const navigate = useNavigate();
  const { hasRole } = useAuth();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sessionFilter, setSessionFilter] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return mockAttendanceRecords.filter((r) => {
      const matchSearch =
        !search ||
        r.studentName.toLowerCase().includes(search.toLowerCase()) ||
        r.moduleName.toLowerCase().includes(search.toLowerCase()) ||
        r.studentCode.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || r.status === statusFilter;
      const matchSession = sessionFilter === "all" || r.sessionType === sessionFilter;
      return matchSearch && matchStatus && matchSession;
    });
  }, [search, statusFilter, sessionFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const stats = useMemo(() => ({
    present: mockAttendanceRecords.filter((r) => r.status === "PRESENT").length,
    absent: mockAttendanceRecords.filter((r) => r.status === "ABSENT").length,
    late: mockAttendanceRecords.filter((r) => r.status === "LATE").length,
    excused: mockAttendanceRecords.filter((r) => r.status === "EXCUSED").length,
  }), []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Présences</h2>
          <p className="text-muted-foreground">{filtered.length} enregistrement(s)</p>
        </div>
        <div className="flex gap-2 self-start sm:self-auto">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Exporter
          </Button>
          {hasRole("ADMIN", "TEACHER") && (
            <Button onClick={() => navigate("/attendance/mark")} className="gap-2">
              <Plus className="h-4 w-4" />
              Marquer présences
            </Button>
          )}
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Présents", value: stats.present, color: "border-l-green-500 bg-green-50/50" },
          { label: "Absents", value: stats.absent, color: "border-l-red-500 bg-red-50/50" },
          { label: "En retard", value: stats.late, color: "border-l-yellow-500 bg-yellow-50/50" },
          { label: "Excusés", value: stats.excused, color: "border-l-blue-500 bg-blue-50/50" },
        ].map((s) => (
          <Card key={s.label} className={cn("border-l-4", s.color)}>
            <CardContent className="p-4">
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par étudiant, module..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="PRESENT">Présent</SelectItem>
                <SelectItem value="ABSENT">Absent</SelectItem>
                <SelectItem value="LATE">En retard</SelectItem>
                <SelectItem value="EXCUSED">Excusé</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sessionFilter} onValueChange={(v) => { setSessionFilter(v); setPage(1); }}>
              <SelectTrigger className="w-full sm:w-44">
                <SelectValue placeholder="Type de séance" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les types</SelectItem>
                <SelectItem value="LECTURE">Cours magistral</SelectItem>
                <SelectItem value="LAB">TP</SelectItem>
                <SelectItem value="TUTORIAL">TD</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Étudiant</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden md:table-cell">Module</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden lg:table-cell">Filière</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden sm:table-cell">Date</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden xl:table-cell">Type</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground">Statut</th>
                  <th className="text-left py-3 px-4 font-medium text-muted-foreground hidden lg:table-cell">Marqué par</th>
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center">
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <ClipboardList className="h-8 w-8 opacity-40" />
                        <p>Aucun enregistrement trouvé</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paginated.map((record) => (
                    <tr key={record.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium">{record.studentName}</p>
                          <p className="text-xs text-muted-foreground">{record.studentCode}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <div>
                          <p className="font-medium">{record.moduleName}</p>
                          <p className="text-xs text-muted-foreground">{record.moduleCode}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell text-muted-foreground">
                        {record.filiereName}
                      </td>
                      <td className="py-3 px-4 hidden sm:table-cell text-muted-foreground">
                        {formatDate(record.date)}
                      </td>
                      <td className="py-3 px-4 hidden xl:table-cell">
                        <Badge variant="outline" className="text-xs">
                          {record.sessionType === "LECTURE" ? "Cours" : record.sessionType === "LAB" ? "TP" : "TD"}
                        </Badge>
                      </td>
                      <td className="py-3 px-4">
                        <Badge className={cn("text-xs border", ATTENDANCE_STATUS_COLORS[record.status])}>
                          {STATUS_LABELS[record.status]}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell text-muted-foreground text-xs">
                        {record.markedBy}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t">
              <p className="text-sm text-muted-foreground">
                Page {page} sur {totalPages}
              </p>
              <div className="flex items-center gap-1">
                <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
