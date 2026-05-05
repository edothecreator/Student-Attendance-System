import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Mail, Phone, Calendar, BookOpen, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { mockStudents, mockAttendanceRecords } from "@/lib/mock-data";
import { cn, formatDate, formatPercent, getInitials, ATTENDANCE_STATUS_COLORS, STUDENT_STATUS_COLORS } from "@/lib/utils";

export function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const student = mockStudents.find((s) => s.id === Number(id));
  const records = mockAttendanceRecords.filter((r) => r.studentId === Number(id));

  if (!student) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <p className="text-muted-foreground">Étudiant introuvable</p>
        <Button onClick={() => navigate("/students")}>Retour à la liste</Button>
      </div>
    );
  }

  const presentCount = records.filter((r) => r.status === "PRESENT").length;
  const absentCount = records.filter((r) => r.status === "ABSENT").length;
  const lateCount = records.filter((r) => r.status === "LATE").length;

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Button variant="ghost" onClick={() => navigate("/students")} className="gap-2 -ml-2">
        <ArrowLeft className="h-4 w-4" />
        Retour aux étudiants
      </Button>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile card */}
        <Card className="lg:col-span-1">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary/10 text-primary text-2xl font-bold">
                  {getInitials(student.firstName, student.lastName)}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-bold">{student.firstName} {student.lastName}</h3>
                <code className="text-sm text-muted-foreground">{student.studentId}</code>
              </div>
              <Badge className={cn("border", STUDENT_STATUS_COLORS[student.status])}>
                {student.status === "ACTIVE" ? "Actif" : student.status === "INACTIVE" ? "Inactif" : "Suspendu"}
              </Badge>
            </div>

            <Separator className="my-4" />

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0" />
                <span className="truncate">{student.email}</span>
              </div>
              {student.phone && (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{student.phone}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-muted-foreground">
                <BookOpen className="h-4 w-4 shrink-0" />
                <span>{student.filiereName}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4 shrink-0" />
                <span>Inscrit en {student.enrollmentYear}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats + attendance */}
        <div className="lg:col-span-2 space-y-6">
          {/* Attendance stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Présences", value: presentCount, color: "text-green-600 bg-green-50" },
              { label: "Absences", value: absentCount, color: "text-red-600 bg-red-50" },
              { label: "Retards", value: lateCount, color: "text-yellow-600 bg-yellow-50" },
              { label: "Taux", value: formatPercent(student.attendanceRate ?? 0), color: "text-blue-600 bg-blue-50" },
            ].map((stat) => (
              <Card key={stat.label}>
                <CardContent className={cn("p-4 text-center rounded-lg", stat.color)}>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs font-medium mt-1">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Attendance rate bar */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Taux de présence global
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Progress
                  value={student.attendanceRate ?? 0}
                  className={cn(
                    "flex-1 h-3",
                    (student.attendanceRate ?? 0) < 75
                      ? "[&>div]:bg-red-500"
                      : (student.attendanceRate ?? 0) < 85
                      ? "[&>div]:bg-yellow-500"
                      : "[&>div]:bg-green-500"
                  )}
                />
                <span className="text-lg font-bold w-16 text-right">
                  {formatPercent(student.attendanceRate ?? 0)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {(student.attendanceRate ?? 0) >= 85
                  ? "Excellent taux de présence"
                  : (student.attendanceRate ?? 0) >= 75
                  ? "Taux de présence acceptable"
                  : "Taux de présence insuffisant — risque d'exclusion"}
              </p>
            </CardContent>
          </Card>

          {/* Recent attendance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Historique des présences</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {records.length === 0 ? (
                <p className="text-center text-muted-foreground py-8 text-sm">Aucun enregistrement</p>
              ) : (
                <div className="divide-y">
                  {records.map((record) => (
                    <div key={record.id} className="flex items-center justify-between px-6 py-3">
                      <div>
                        <p className="text-sm font-medium">{record.moduleName}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(record.date)} · {record.sessionType}
                        </p>
                      </div>
                      <Badge className={cn("text-xs border", ATTENDANCE_STATUS_COLORS[record.status])}>
                        {record.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
