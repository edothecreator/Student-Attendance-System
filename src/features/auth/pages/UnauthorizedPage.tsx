import { useNavigate } from "react-router-dom";
import { ShieldX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function UnauthorizedPage() {
  const navigate = useNavigate();
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 text-center p-4">
      <ShieldX className="h-16 w-16 text-destructive" />
      <h1 className="text-2xl font-bold">Accès refusé</h1>
      <p className="text-muted-foreground max-w-sm">
        Vous n'avez pas les permissions nécessaires pour accéder à cette page.
      </p>
      <Button onClick={() => navigate("/dashboard")}>Retour au tableau de bord</Button>
    </div>
  );
}
