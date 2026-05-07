import { useState } from "react";
import { FileCheck, Download, CheckCircle, XCircle, Loader2 } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/app/providers/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { cn, formatDate, formatDateTime, JUSTIFICATION_STATUS_COLORS } from "@/lib/utils";
import type { Justification } from "@/types";

interface Props {
  justification: Justification | null;
  onClose: () => void;
}

const STATUS_LABELS = { PENDING: "En attente", APPROVED: "Approuvée", REJECTED: "Rejetée" };

export function JustificationDetailDialog({ justification: j, onClose }: Props) {
  const { hasRole } = useAuth();
  const { toast } = useToast();
  const [reviewNotes, setReviewNotes] = useState("");
  const [isReviewing, setIsReviewing] = useState(false);

  const handleReview = async (status: "APPROVED" | "REJECTED") => {
    setIsReviewing(true);
    await new Promise((r) => setTimeout(r, 600));
    setIsReviewing(false);
    toast({
      title: status === "APPROVED" ? "Justification approuvée" : "Justification rejetée",
      description: `La justification de ${j?.studentName} a été ${status === "APPROVED" ? "approuvée" : "rejetée"}.`,
    });
    onClose();
  };

  if (!j) return null;

  return (
    <Dialog open={!!j} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Détail de la justification</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Status */}
          <div className="flex items-center justify-between">
            <Badge className={cn("border", JUSTIFICATION_STATUS_COLORS[j.status])}>
              {STATUS_LABELS[j.status]}
            </Badge>
            <span className="text-xs text-muted-foreground">Soumis le {formatDateTime(j.submittedAt)}</span>
          </div>

          <Separator />

          {/* Student info */}
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Étudiant</p>
              <p className="font-medium">{j.studentName}</p>
              <p className="text-xs text-muted-foreground">{j.studentCode}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Module</p>
              <p className="font-medium">{j.moduleName}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Date d'absence</p>
              <p className="font-medium">{formatDate(j.date)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Motif</p>
              <p className="font-medium">{j.reason}</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <p className="text-xs text-muted-foreground mb-1">Description</p>
            <p className="text-sm bg-muted/50 rounded-md p-3">{j.description}</p>
          </div>

          {/* Document */}
          {j.documentName && (
            <div className="flex items-center justify-between p-3 border rounded-lg bg-muted/30">
              <div className="flex items-center gap-2">
                <FileCheck className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{j.documentName}</span>
              </div>
              <Button variant="ghost" size="sm" className="gap-1 h-7">
                <Download className="h-3 w-3" />
                Télécharger
              </Button>
            </div>
          )}

          {/* Review info */}
          {j.reviewedAt && (
            <>
              <Separator />
              <div className="text-sm space-y-1">
                <p className="text-xs text-muted-foreground">Révisé par {j.reviewedBy} le {formatDateTime(j.reviewedAt)}</p>
                {j.reviewNotes && (
                  <p className="bg-muted/50 rounded-md p-3 text-sm">{j.reviewNotes}</p>
                )}
              </div>
            </>
          )}

          {/* Teacher review form */}
          {hasRole("ADMIN", "TEACHER") && j.status === "PENDING" && (
            <>
              <Separator />
              <div className="space-y-2">
                <Label>Notes de révision (optionnel)</Label>
                <Textarea
                  placeholder="Ajoutez un commentaire..."
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  rows={3}
                />
              </div>
            </>
          )}
        </div>

        <DialogFooter className="gap-2">
          {hasRole("ADMIN", "TEACHER") && j.status === "PENDING" ? (
            <>
              <Button variant="outline" onClick={onClose}>Fermer</Button>
              <Button
                variant="destructive"
                onClick={() => handleReview("REJECTED")}
                disabled={isReviewing}
                className="gap-1"
              >
                {isReviewing ? <Loader2 className="h-4 w-4 animate-spin" /> : <XCircle className="h-4 w-4" />}
                Rejeter
              </Button>
              <Button
                onClick={() => handleReview("APPROVED")}
                disabled={isReviewing}
                className="gap-1 bg-green-600 hover:bg-green-700"
              >
                {isReviewing ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle className="h-4 w-4" />}
                Approuver
              </Button>
            </>
          ) : (
            <Button onClick={onClose}>Fermer</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
