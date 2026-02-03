"use client";

import { Button } from "@/components/ui/button";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { joinBesoin } from "@/actions/besoin";
import { UserPlus, Loader2 } from "lucide-react";

export function JoinBesoinButton({ besoinId, isFull }: { besoinId: string; isFull: boolean }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleJoin = () => {
    startTransition(async () => {
      const result = await joinBesoin(besoinId);

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success("Vous avez rejoint ce besoin!");
        router.refresh();
      }
    });
  };

  return (
    <Button
      onClick={handleJoin}
      disabled={isPending || isFull}
      className="w-full gap-2"
    >
      {isPending ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Inscription en cours...
        </>
      ) : (
        <>
          <UserPlus className="w-4 h-4" />
          {isFull ? "Complet" : "Participer"}
        </>
      )}
    </Button>
  );
}
