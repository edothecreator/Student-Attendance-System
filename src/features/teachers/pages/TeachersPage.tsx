import { useState, useMemo } from "react";
import { Plus, Search, MoreHorizontal, Pencil, Trash2, Users, Mail, Phone, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { TeacherFormDialog } from "../components/TeacherFormDialog";
import { mockTeachers } from "@/lib/mock-data";
import { getInitials } from "@/lib/utils";
import { useToast } from "@/components/ui/use-toast";
import type { Teacher } from "@/types";

export function TeachersPage() {
  const { toast } = useToast();
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editTeacher, setEditTeacher] = useState<Teacher | null>(null);

  const filtered = useMemo(() => {
    return mockTeachers.filter((t) =>
      !search ||
      `${t.firstName} ${t.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      t.email.toLowerCase().includes(search.toLowerCase()) ||
      (t.department ?? "").toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const handleEdit = (teacher: Teacher) => {
    setEditTeacher(teacher);
    setFormOpen(true);
  };

  const handleClose = () => {
    setFormOpen(false);
    setEditTeacher(null);
  };

  const handleSubmit = () => {
    toast({ title: editTeacher ? "Enseignant modifié" : "Enseignant créé" });
    handleClose();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Enseignants</h2>
          <p className="text-muted-foreground">{filtered.length} enseignant(s)</p>
        </div>
        <Button onClick={() => setFormOpen(true)} className="gap-2 self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          Nouvel enseignant
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Rechercher..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-12 text-muted-foreground gap-2">
            <Users className="h-8 w-8 opacity-40" />
            <p>Aucun enseignant trouvé</p>
          </div>
        ) : (
          filtered.map((teacher) => (
            <Card key={teacher.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-violet-100 text-violet-700 font-semibold">
                      {getInitials(teacher.firstName, teacher.lastName)}
                    </AvatarFallback>
                  </Avatar>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleEdit(teacher)}>
                        <Pencil className="mr-2 h-4 w-4" /> Modifier
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive focus:text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" /> Supprimer
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="space-y-1">
                  <h3 className="font-semibold">{teacher.firstName} {teacher.lastName}</h3>
                  <code className="text-xs text-muted-foreground">{teacher.employeeId}</code>
                </div>

                {teacher.department && (
                  <Badge variant="secondary" className="mt-2 text-xs">{teacher.department}</Badge>
                )}

                <div className="mt-3 space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Mail className="h-3 w-3" />
                    <span className="truncate">{teacher.email}</span>
                  </div>
                  {teacher.phone && (
                    <div className="flex items-center gap-1.5">
                      <Phone className="h-3 w-3" />
                      <span>{teacher.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="h-3 w-3" />
                    <span>{teacher.moduleCount ?? 0} module(s)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <TeacherFormDialog
        open={formOpen}
        teacher={editTeacher}
        onClose={handleClose}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
