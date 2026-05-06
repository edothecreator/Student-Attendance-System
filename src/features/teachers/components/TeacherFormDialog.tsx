import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Teacher } from "@/types";

const schema = z.object({
  employeeId: z.string().min(2, "ID requis"),
  firstName: z.string().min(2, "Prénom requis"),
  lastName: z.string().min(2, "Nom requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  department: z.string().optional(),
  specialization: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  open: boolean;
  teacher: Teacher | null;
  onClose: () => void;
  onSubmit: () => void;
}

export function TeacherFormDialog({ open, teacher, onClose, onSubmit }: Props) {
  const isEdit = !!teacher;
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (teacher) {
      reset({
        employeeId: teacher.employeeId,
        firstName: teacher.firstName,
        lastName: teacher.lastName,
        email: teacher.email,
        phone: teacher.phone ?? "",
        department: teacher.department ?? "",
        specialization: teacher.specialization ?? "",
      });
    } else {
      reset();
    }
  }, [teacher, reset]);

  const handleFormSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 600));
    onSubmit();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Modifier l'enseignant" : "Nouvel enseignant"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Prénom *</Label>
              <Input {...register("firstName")} placeholder="Ahmed" />
              {errors.firstName && <p className="text-xs text-destructive">{errors.firstName.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label>Nom *</Label>
              <Input {...register("lastName")} placeholder="Benali" />
              {errors.lastName && <p className="text-xs text-destructive">{errors.lastName.message}</p>}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>ID Employé *</Label>
            <Input {...register("employeeId")} placeholder="T001" />
            {errors.employeeId && <p className="text-xs text-destructive">{errors.employeeId.message}</p>}
          </div>
          <div className="space-y-1.5">
            <Label>Email *</Label>
            <Input type="email" {...register("email")} placeholder="enseignant@school.ma" />
            {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Téléphone</Label>
              <Input {...register("phone")} placeholder="+212 6 XX XX XX XX" />
            </div>
            <div className="space-y-1.5">
              <Label>Département</Label>
              <Input {...register("department")} placeholder="Informatique" />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Spécialisation</Label>
            <Input {...register("specialization")} placeholder="IA & Machine Learning" />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Annuler</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isEdit ? "Enregistrer" : "Créer"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
