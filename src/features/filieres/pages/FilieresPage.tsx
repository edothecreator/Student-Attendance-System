import { useState } from "react";
import { Plus, MoreHorizontal, Pencil, Trash2, Building2, Users, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger, DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { FiliereFormDialog } from "../components/FiliereFormDialog";
import { mockFilieres } from "@/lib/mock-data";
import { useToast } from "@/components/ui/use-toast";
import type { Filiere } from "@/types";

export function FilieresPage() {
  const { toast } = useToast();
  const [formOpen, setFormOpen] = useState(false);
  const [editFiliere, setEditFiliere] = useState<Filiere | null>(null);

  const handleEdit = (f: Filiere) => { setEditFiliere(f); setFormOpen(true); };
  const handleClose = () => { setFormOpen(false); setEditFiliere(null); };
  const handleSubmit = () => {
    toast({ title: editFiliere ? "Filière modifiée" : "Filière créée" });
    handleClose();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Filières</h2>
          <p className="text-muted-foreground">{mockFilieres.length} filière(s)</p>
        </div>
        <Button onClick={() => setFormOpen(true)} className="gap-2 self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          Nouvelle filière
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {mockFilieres.map((filiere) => (
          <Card key={filiere.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="p-2.5 rounded-xl bg-primary/10">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleEdit(filiere)}>
                      <Pencil className="mr-2 h-4 w-4" /> Modifier
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive focus:text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" /> Supprimer
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-1 mb-4">
                <h3 className="font-semibold">{filiere.name}</h3>
                <code className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">{filiere.code}</code>
              </div>
              {filiere.description && (
                <p className="text-xs text-muted-foreground mb-3">{filiere.description}</p>
              )}
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  <span>{filiere.studentCount ?? 0} étudiants</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <FiliereFormDialog
        open={formOpen}
        filiere={editFiliere}
        onClose={handleClose}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
