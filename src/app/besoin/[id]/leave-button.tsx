"use client";

import { Button } from "@/components/ui/button";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { leaveBesoin } from "@/actions/besoin";
import { UserMinus, Loader2 } from "lucide-react";

export function LeaveBesoinButton({ besoinId }: { besoinId: string }) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleLeave = () => {
    startTransition(async () => {
      const result = await leaveBesoin(besoinId);

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success("Vous avez quitté ce besoin");
        router.refresh();
      }
    });
  };

  return (
    <Button
      onClick={handleLeave}
      disabled={isPending}
      variant="outline"
      className="w-full gap-2 bg-transparent"
    >
      {isPending ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          Annulation en cours...
        </>
      ) : (
        <>
          <UserMinus className="w-4 h-4" />
          Ne plus participer
        </>
      )}
    </Button>
  );
}
