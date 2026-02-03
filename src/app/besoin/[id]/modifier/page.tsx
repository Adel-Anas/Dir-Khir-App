import { db } from "@/db";
import { besoin } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound, redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth/get-session";
import { EditBesoinClient } from "./edit-client";

async function getBesoin(besoinId: string) {
  const besoinData = await db.query.besoin.findFirst({
    where: eq(besoin.id, besoinId),
  });

  return besoinData;
}

export default async function EditBesoinPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getServerSession();

  if (!session?.user) {
    redirect("/");
  }

  const besoinData = await getBesoin(id);

  if (!besoinData) {
    notFound();
  }

  // Check if user is the author
  if (besoinData.authorId !== session.user.id) {
    redirect(`/besoin/${id}`);
  }

  return (
    <EditBesoinClient
      besoinId={id}
      initialData={{
        title: besoinData.title,
        description: besoinData.description,
        category: besoinData.category,
        location: besoinData.location,
        urgent: besoinData.urgent,
        maxParticipants: besoinData.maxParticipants,
        whatsapp: besoinData.whatsapp,
      }}
    />
  );
}
