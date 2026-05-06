import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useToast } from "@/components/ui/use-toast";
import { mockStudents } from "@/lib/mock-data";
import { cn, getInitials, ATTENDANCE_STATUS_COLORS } from "@/lib/utils";
import type { AttendanceStatus } from "@/types";

const STATUS_OPTIONS: { value: AttendanceStatus; label: string; color: string }[] = [
  { value: "PRESENT", label: "Présent", color: "bg-green-500" },
  { value: "ABSENT", label: "Absent", color: "bg-red-500" },
  { value: "LATE", label: "En retard", color: "bg-yellow-500" },
  { value: "EXCUSED", label: "Excusé", color: "bg-blue-500" },
];

export function MarkAttendancePage() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [moduleId, setModuleId] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [sessionType, setSessionType] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Attendance state per student
  const [attendance, setAttendance] = useState<Record<number, AttendanceStatus>>(
    () => Object.fromEntries(mockStudents.map((s) => [s.id, "PRESENT"]))
  );

  const setStatus = (studentId: number, status: AttendanceStatus) => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }));
  };

  const handleSave = async () => {
    if (!moduleId || !sessionType) {
      toast({ variant: "destructive", title: "Champs requis", description: "Veuillez sélectionner un module et un type de séance." });
      return;
    }
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    setSaved(true);
    toast({ title: "Présences enregistrées", description: "Les présences ont été sauvegardées avec succès." });
    setTimeout(() => navigate("/attendance"), 1500);
  };

  const counts = Object.values(attendance).reduce(
    (acc, s) => { acc[s] = (acc[s] ?? 0) + 1; return acc; },
    {} as Record<AttendanceStatus, number>
  );

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => navigate("/attendance")} className="gap-2 -ml-2">
        <ArrowLeft className="h-4 w-4" />
        Retour aux présences
      </Button>

      <div>
        <h2 className="text-2xl font-bold tracking-tight">Marquer les présences</h2>
        <p className="text-muted-foreground">Enregistrez les présences pour une séance</p>
      </div>

      {/* Session info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Informations de la séance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label>Module *</Label>
              <Select value={moduleId} onValueChange={setModuleId}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un module" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Algorithmes Avancés</SelectItem>
                  <SelectItem value="2">Résistance des Matériaux</SelectItem>
                  <SelectItem value="3">Électronique Numérique</SelectItem>
                  <SelectItem value="4">Mécanique des Fluides</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Date *</Label>
              <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Type de séance *</Label>
              <Select value={sessionType} onValueChange={setSessionType}>
                <SelectTrigger>
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="LECTURE">Cours magistral</SelectItem>
                  <SelectItem value="LAB">TP</SelectItem>
                  <SelectItem value="TUTORIAL">TD</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary badges */}
      <div className="flex flex-wrap gap-2">
        {STATUS_OPTIONS.map((opt) => (
          <div key={opt.value} className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-white", opt.color)}>
            <span>{opt.label}</span>
            <span className="bg-white/30 rounded-full px-1.5 text-xs">{counts[opt.value] ?? 0}</span>
          </div>
        ))}
      </div>

      {/* Student list */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Liste des étudiants ({mockStudents.length})</CardTitle>
          <CardDescription>Cliquez sur un statut pour le modifier</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {mockStudents.map((student) => {
              const status = attendance[student.id];
              return (
                <div key={student.id} className="flex items-center justify-between px-6 py-3 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
                        {getInitials(student.firstName, student.lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{student.firstName} {student.lastName}</p>
                      <p className="text-xs text-muted-foreground">{student.studentId}</p>
                    </div>
                  </div>
                  <div className="flex gap-1.5 flex-wrap justify-end">
                    {STATUS_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setStatus(student.id, opt.value)}
                        className={cn(
                          "px-2.5 py-1 rounded-full text-xs font-medium border transition-all",
                          status === opt.value
                            ? cn("text-white border-transparent", opt.color)
                            : "text-muted-foreground border-border hover:border-primary/50"
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Save button */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={() => navigate("/attendance")}>
          Annuler
        </Button>
        <Button onClick={handleSave} disabled={isSaving || saved} className="gap-2 min-w-36">
          {saved ? (
            <><CheckCircle2 className="h-4 w-4" /> Enregistré</>
          ) : isSaving ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> Enregistrement...</>
          ) : (
            <><Save className="h-4 w-4" /> Enregistrer</>
          )}
        </Button>
      </div>
    </div>
  );
}
