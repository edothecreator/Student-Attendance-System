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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockFilieres } from "@/lib/mock-data";
import type { Student } from "@/types";

const schema = z.object({
  studentId: z.string().min(3, "ID requis"),
  firstName: z.string().min(2, "Prénom requis"),
  lastName: z.string().min(2, "Nom requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  filiereId: z.string().min(1, "Filière requise"),
  enrollmentYear: z.coerce.number().min(2000).max(2030),
});

type FormData = z.infer<typeof schema>;

interface Props {
  open: boolean;
  student: Student | null;
  onClose: () => void;
  onSubmit: () => void;
}

export function StudentFormDialog({ open, student, onClose, onSubmit }: Props) {
  const isEdit = !!student;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      studentId: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      filiereId: "",
      enrollmentYear: new Date().getFullYear(),
    },
  });

  useEffect(() => {
    if (student) {
      reset({
        studentId: student.studentId,
        firstName: student.firstName,
        lastName: student.lastName,
        email: student.email,
        phone: student.phone ?? "",
        filiereId: String(student.filiereId),
        enrollmentYear: student.enrollmentYear,
      });
    } else {
      reset();
    }
  }, [student, reset]);

  const handleFormSubmit = async (_data: FormData) => {
    // Simulate API call
    await new Promise((r) => setTimeout(r, 600));
    onSubmit();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Modifier l'étudiant" : "Nouvel étudiant"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="firstName">Prénom *</Label>
              <Input id="firstName" {...register("firstName")} placeholder="Youssef" />
              {errors.firstName && <p className="text-xs text-destructive">{errors.firstName.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="lastName">Nom *</Label>
              <Input id="lastName" {...register("lastName")} placeholder="Alami" />
              {errors.lastName && <p className="text-xs text-destructive">{errors.lastName.message}</p>}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="studentId">ID Étudiant *</Label>
            <Input id="studentId" {...register("studentId")} placeholder="GI2024001" />
            {errors.studentId && <p className="text-xs text-destructive">{errors.studentId.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="email">Email *</Label>
            <Input id="email" type="email" {...register("email")} placeholder="etudiant@school.ma" />
            {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="phone">Téléphone</Label>
            <Input id="phone" {...register("phone")} placeholder="+212 6 XX XX XX XX" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Filière *</Label>
              <Select
                value={watch("filiereId")}
                onValueChange={(v) => setValue("filiereId", v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner" />
                </SelectTrigger>
                <SelectContent>
                  {mockFilieres.map((f) => (
                    <SelectItem key={f.id} value={String(f.id)}>{f.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.filiereId && <p className="text-xs text-destructive">{errors.filiereId.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="enrollmentYear">Année d'inscription *</Label>
              <Input
                id="enrollmentYear"
                type="number"
                {...register("enrollmentYear")}
                placeholder="2024"
              />
              {errors.enrollmentYear && <p className="text-xs text-destructive">{errors.enrollmentYear.message}</p>}
            </div>
          </div>

          <DialogFooter className="pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Annuler
            </Button>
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
