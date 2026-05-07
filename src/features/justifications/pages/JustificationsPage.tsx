import { useState, useMemo } from "react";
import { Search, FileCheck, Plus, Eye, CheckCircle, XCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/app/providers/AuthContext";
import { JustificationDetailDialog } from "../components/JustificationDetailDialog";
import { SubmitJustificationDialog } from "../components/SubmitJustificationDialog";
import { mockJustifications } from "@/lib/mock-data";
import { cn, formatDate, formatDateTime, getInitials, JUSTIFICATION_STATUS_COLORS } from "@/lib/utils";
import type { Justification, JustificationStatus } from "@/types";

const STATUS_LABELS: Record<JustificationStatus, string> = {
  PENDING: "En attente",
  APPROVED: "Approuvée",
  REJECTED: "Rejetée",
};

const STATUS_ICONS: Record<JustificationStatus, React.ElementType> = {
  PENDING: Clock,
  APPROVED: CheckCircle,
  REJECTED: XCircle,
};

export function JustificationsPage() {
  const { hasRole } = useAuth();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selected, setSelected] = useState<Justification | null>(null);
  const [submitOpen, setSubmitOpen] = useState(false);

  const filtered = useMemo(() => {
    return mockJustifications.filter((j) => {
      const matchSearch =
        !search ||
        j.studentName.toLowerCase().includes(search.toLowerCase()) ||
        j.moduleName.toLowerCase().includes(search.toLowerCase()) ||
        j.reason.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "all" || j.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [search, statusFilter]);

  const counts = useMemo(() => ({
    pending: mockJustifications.filter((j) => j.status === "PENDING").length,
    approved: mockJustifications.filter((j) => j.status === "APPROVED").length,
    rejected: mockJustifications.filter((j) => j.status === "REJECTED").length,
  }), []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Justifications</h2>
          <p className="text-muted-foreground">{filtered.length} justification(s)</p>
        </div>
        {hasRole("STUDENT") && (
          <Button onClick={() => setSubmitOpen(true)} className="gap-2 self-start sm:self-auto">
            <Plus className="h-4 w-4" />
            Soumettre une justification
          </Button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "En attente", value: counts.pending, color: "border-l-yellow-500 bg-yellow-50/50", icon: Clock },
          { label: "Approuvées", value: counts.approved, color: "border-l-green-500 bg-green-50/50", icon: CheckCircle },
          { label: "Rejetées", value: counts.rejected, color: "border-l-red-500 bg-red-50/50", icon: XCircle },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <Card key={s.label} className={cn("border-l-4", s.color)}>
              <CardContent className="p-4 flex items-center gap-3">
                <Icon className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-2xl font-bold">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par étudiant, module, motif..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-44">
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les statuts</SelectItem>
                <SelectItem value="PENDING">En attente</SelectItem>
                <SelectItem value="APPROVED">Approuvée</SelectItem>
                <SelectItem value="REJECTED">Rejetée</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Cards list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <FileCheck className="h-8 w-8 opacity-40" />
                <p>Aucune justification trouvée</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          filtered.map((j) => {
            const StatusIcon = STATUS_ICONS[j.status];
            return (
              <Card key={j.id} className="hover:shadow-sm transition-shadow cursor-pointer" onClick={() => setSelected(j)}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <Avatar className="h-10 w-10 shrink-0">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
                          {getInitials(j.studentName.split(" ")[0], j.studentName.split(" ")[1] ?? "")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-medium text-sm">{j.studentName}</p>
                          <code className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                            {j.studentCode}
                          </code>
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {j.moduleName} · {formatDate(j.date)}
                        </p>
                        <p className="text-sm mt-1 font-medium">{j.reason}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{j.description}</p>
                        {j.documentName && (
                          <div className="flex items-center gap-1 mt-1.5">
                            <FileCheck className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">{j.documentName}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <Badge className={cn("text-xs border gap-1", JUSTIFICATION_STATUS_COLORS[j.status])}>
                        <StatusIcon className="h-3 w-3" />
                        {STATUS_LABELS[j.status]}
                      </Badge>
                      <p className="text-xs text-muted-foreground">
                        {formatDateTime(j.submittedAt)}
                      </p>
                      <Button variant="ghost" size="sm" className="h-7 gap-1 text-xs" onClick={(e) => { e.stopPropagation(); setSelected(j); }}>
                        <Eye className="h-3 w-3" />
                        Détails
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Dialogs */}
      <JustificationDetailDialog
        justification={selected}
        onClose={() => setSelected(null)}
      />
      <SubmitJustificationDialog
        open={submitOpen}
        onClose={() => setSubmitOpen(false)}
      />
    </div>
  );
}
