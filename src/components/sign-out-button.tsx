"use client";

import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { signOut } from "@/lib/auth/client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function SignOutButton() {
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut();
    toast.success("Déconnexion réussie");
    router.push("/");
    router.refresh();
  };

  return (
    <Button variant="destructive" className="w-full" onClick={handleSignOut}>
      <LogOut className="w-4 h-4 mr-2" />
      Déconnexion
    </Button>
  );
}
