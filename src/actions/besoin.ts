"use server";

import { db } from "@/db";
import { besoin, besoinParticipant } from "@/db/schema";
import { getServerSession } from "@/lib/auth/get-session";
import { eq, desc, and, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { nanoid } from "nanoid";

export async function createBesoin(data: {
  title: string;
  description: string;
  category: string;
  location: string;
  urgent: boolean;
  maxParticipants: number;
  whatsapp?: string;
}) {
  const session = await getServerSession();

  if (!session?.user) {
    return { error: "Non authentifié" };
  }

  try {
    const newBesoin = await db.insert(besoin).values({
      id: nanoid(),
      title: data.title,
      description: data.description,
      category: data.category,
      location: data.location,
      urgent: data.urgent,
      maxParticipants: data.maxParticipants,
      whatsapp: data.whatsapp,
      authorId: session.user.id,
      status: "active",
    }).returning();

    revalidatePath("/besoin");
    revalidatePath("/profil");

    return { success: true, data: newBesoin[0] };
  } catch (error) {
    console.error("Error creating besoin:", error);
    return { error: "Erreur lors de la création du besoin" };
  }
}

export async function joinBesoin(besoinId: string) {
  const session = await getServerSession();

  if (!session?.user) {
    return { error: "Non authentifié" };
  }

  try {
    // Check if already joined
    const existing = await db.query.besoinParticipant.findFirst({
      where: and(
        eq(besoinParticipant.besoinId, besoinId),
        eq(besoinParticipant.userId, session.user.id)
      ),
    });

    if (existing) {
      return { error: "Vous participez déjà à ce besoin" };
    }

    // Check if besoin is full
    const besoinData = await db.query.besoin.findFirst({
      where: eq(besoin.id, besoinId),
      with: {
        participants: true,
      },
    });

    if (!besoinData) {
      return { error: "Besoin introuvable" };
    }

    if (besoinData.participants.length >= besoinData.maxParticipants) {
      return { error: "Ce besoin a atteint le nombre maximum de participants" };
    }

    await db.insert(besoinParticipant).values({
      id: nanoid(),
      besoinId,
      userId: session.user.id,
    });

    revalidatePath("/besoin");
    revalidatePath("/profil");

    return { success: true };
  } catch (error) {
    console.error("Error joining besoin:", error);
    return { error: "Erreur lors de la participation" };
  }
}

export async function leaveBesoin(besoinId: string) {
  const session = await getServerSession();

  if (!session?.user) {
    return { error: "Non authentifié" };
  }

  try {
    await db
      .delete(besoinParticipant)
      .where(
        and(
          eq(besoinParticipant.besoinId, besoinId),
          eq(besoinParticipant.userId, session.user.id)
        )
      );

    revalidatePath("/besoin");
    revalidatePath("/profil");

    return { success: true };
  } catch (error) {
    console.error("Error leaving besoin:", error);
    return { error: "Erreur lors de l'annulation de la participation" };
  }
}

export async function updateBesoinStatus(besoinId: string, status: "active" | "completed" | "cancelled") {
  const session = await getServerSession();

  if (!session?.user) {
    return { error: "Non authentifié" };
  }

  try {
    // Verify the user is the author
    const besoinData = await db.query.besoin.findFirst({
      where: eq(besoin.id, besoinId),
    });

    if (!besoinData) {
      return { error: "Besoin introuvable" };
    }

    if (besoinData.authorId !== session.user.id) {
      return { error: "Vous n'êtes pas autorisé à modifier ce besoin" };
    }

    await db
      .update(besoin)
      .set({ status, updatedAt: new Date() })
      .where(eq(besoin.id, besoinId));

    revalidatePath("/besoin");
    revalidatePath("/profil");

    return { success: true };
  } catch (error) {
    console.error("Error updating besoin status:", error);
    return { error: "Erreur lors de la mise à jour du statut" };
  }
}

export async function deleteBesoin(besoinId: string) {
  const session = await getServerSession();

  if (!session?.user) {
    return { error: "Non authentifié" };
  }

  try {
    // Verify the user is the author
    const besoinData = await db.query.besoin.findFirst({
      where: eq(besoin.id, besoinId),
    });

    if (!besoinData) {
      return { error: "Besoin introuvable" };
    }

    if (besoinData.authorId !== session.user.id) {
      return { error: "Vous n'êtes pas autorisé à supprimer ce besoin" };
    }

    await db.delete(besoin).where(eq(besoin.id, besoinId));

    revalidatePath("/besoin");
    revalidatePath("/profil");

    return { success: true };
  } catch (error) {
    console.error("Error deleting besoin:", error);
    return { error: "Erreur lors de la suppression du besoin" };
  }
}

export async function updateBesoin(
  besoinId: string,
  data: {
    title: string;
    description: string;
    category: string;
    location: string;
    urgent: boolean;
    maxParticipants: number;
    whatsapp?: string;
  }
) {
  const session = await getServerSession();

  if (!session?.user) {
    return { error: "Non authentifié" };
  }

  try {
    // Verify the user is the author
    const besoinData = await db.query.besoin.findFirst({
      where: eq(besoin.id, besoinId),
    });

    if (!besoinData) {
      return { error: "Besoin introuvable" };
    }

    if (besoinData.authorId !== session.user.id) {
      return { error: "Vous n'êtes pas autorisé à modifier ce besoin" };
    }

    await db
      .update(besoin)
      .set({
        title: data.title,
        description: data.description,
        category: data.category,
        location: data.location,
        urgent: data.urgent,
        maxParticipants: data.maxParticipants,
        whatsapp: data.whatsapp,
        updatedAt: new Date(),
      })
      .where(eq(besoin.id, besoinId));

    revalidatePath("/besoin");
    revalidatePath(`/besoin/${besoinId}`);
    revalidatePath("/profil");

    return { success: true };
  } catch (error) {
    console.error("Error updating besoin:", error);
    return { error: "Erreur lors de la modification du besoin" };
  }
}
