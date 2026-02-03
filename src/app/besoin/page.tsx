import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, MapPin, Clock, Tag, Users, Heart } from "lucide-react";
import Link from "next/link";
import { db } from "@/db";
import { besoin, besoinParticipant, user } from "@/db/schema";
import { desc, eq, sql, like, or, and } from "drizzle-orm";
import { BesoinsClientPage } from "./client-page";

async function getAllBesoins() {
  const besoins = await db
    .select({
      id: besoin.id,
      title: besoin.title,
      description: besoin.description,
      category: besoin.category,
      location: besoin.location,
      urgent: besoin.urgent,
      createdAt: besoin.createdAt,
      maxParticipants: besoin.maxParticipants,
      whatsapp: besoin.whatsapp,
      authorName: user.name,
      authorId: besoin.authorId,
      participantCount: sql<number>`count(${besoinParticipant.id})`,
    })
    .from(besoin)
    .leftJoin(besoinParticipant, eq(besoin.id, besoinParticipant.besoinId))
    .innerJoin(user, eq(besoin.authorId, user.id))
    .where(eq(besoin.status, "active"))
    .groupBy(besoin.id, user.name, besoin.authorId)
    .orderBy(desc(besoin.createdAt));

  return besoins;
}

export default async function BesoinsPage() {
  const allNeeds = await getAllBesoins();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="flex flex-col gap-6 mb-10">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-secondary uppercase tracking-wider">
                Entraide communautaire
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
                Les besoins de la{" "}
                <span className="text-primary">communauté</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                Découvrez les demandes d&apos;aide de vos voisins et apportez
                votre soutien. Ensemble, nous construisons une communauté plus
                solidaire.
              </p>
            </div>

            <div className="flex gap-4">
              <Button asChild>
                <Link href="/besoins/nouveau" className="gap-2">
                  <Plus className="w-4 h-4" />
                  Publier un besoin
                </Link>
              </Button>
            </div>
          </div>

          <BesoinsClientPage initialNeeds={allNeeds} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
