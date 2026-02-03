import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, ArrowRight, Clock, MapPin, Tag, Users } from "lucide-react";
import Link from "next/link";
import { db } from "@/db";
import { besoin, besoinParticipant, user } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";

async function getRecentBesoins() {
  const besoins = await db
    .select({
      id: besoin.id,
      title: besoin.title,
      category: besoin.category,
      location: besoin.location,
      urgent: besoin.urgent,
      createdAt: besoin.createdAt,
      maxParticipants: besoin.maxParticipants,
      authorName: user.name,
      participantCount: sql<number>`count(${besoinParticipant.id})`,
    })
    .from(besoin)
    .leftJoin(besoinParticipant, eq(besoin.id, besoinParticipant.besoinId))
    .innerJoin(user, eq(besoin.authorId, user.id))
    .where(eq(besoin.status, "active"))
    .groupBy(besoin.id, user.name)
    .orderBy(desc(besoin.createdAt))
    .limit(3);

  return besoins;
}

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInMinutes < 60) return `Il y a ${diffInMinutes} minute(s)`;
  if (diffInHours < 24) return `Il y a ${diffInHours} heure(s)`;
  if (diffInDays === 1) return "Il y a 1 jour";
  if (diffInDays < 30) return `Il y a ${diffInDays} jours`;
  return `Il y a ${Math.floor(diffInDays / 30)} mois`;
}

export async function NeedsSection() {
  const recentNeeds = await getRecentBesoins();
  return (
    <section id="besoins" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-muted/40" />
      
      {/* Decorative pattern */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      {/* Moroccan decorative elements */}
      <div className="absolute top-8 left-8 w-12 h-12 border-2 border-secondary/15 rotate-45" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-2 border-primary/15 rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-4">
            <span className="text-sm font-medium text-secondary uppercase tracking-wider">
              Besoins de la communauté
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Les dernières demandes{" "}
              <span className="text-primary">d&apos;entraide</span>
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Découvrez les besoins de vos voisins et apportez votre aide. 
              Chaque geste compte dans la construction d&apos;une communauté solidaire.
            </p>
          </div>
          
          <Button asChild className="gap-2 shadow-lg shadow-primary/20">
            <Link href="/besoins/nouveau">
              <Plus className="w-4 h-4" />
              Publier un besoin
            </Link>
          </Button>
        </div>

        {/* Needs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {recentNeeds.length > 0 ? (
            recentNeeds.map((need) => (
              <NeedCard
                key={need.id}
                id={need.id}
                title={need.title}
                category={need.category}
                location={need.location}
                timeAgo={formatTimeAgo(need.createdAt)}
                urgent={need.urgent}
                participantCount={need.participantCount}
                maxParticipants={need.maxParticipants}
              />
            ))
          ) : (
            <div className="col-span-full">
              <Card className="border-2 border-dashed border-border bg-card/50 p-12">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                    <Plus className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-semibold text-foreground">
                      Aucun besoin pour le moment
                    </h3>
                    <p className="text-muted-foreground max-w-md">
                      Soyez le premier à publier un besoin et à commencer l&apos;entraide dans votre communauté.
                    </p>
                  </div>
                  <Button asChild className="mt-2">
                    <Link href="/besoins/nouveau">
                      <Plus className="w-4 h-4 mr-2" />
                      Publier un besoin
                    </Link>
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>

        {/* View All Button */}
        {recentNeeds.length > 0 && (
          <div className="flex justify-center">
            <Button variant="outline" asChild className="gap-2 bg-transparent">
              <Link href="/besoin">
                Voir tous les besoins
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

function NeedCard({
  id,
  title,
  category,
  location,
  timeAgo,
  urgent,
  participantCount,
  maxParticipants,
}: {
  id: string;
  title: string;
  category: string;
  location: string;
  timeAgo: string;
  urgent: boolean;
  participantCount: number;
  maxParticipants: number;
}) {
  return (
    <Card className="group relative overflow-hidden border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
      {/* Urgent indicator */}
      {urgent && (
        <div className="absolute top-0 right-0 bg-secondary text-secondary-foreground text-xs font-medium px-3 py-1 rounded-bl-lg">
          Urgent
        </div>
      )}
      
      <div className="p-6 flex flex-col gap-4">
        {/* Category */}
        <div className="flex items-center gap-2">
          <Tag className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">{category}</span>
        </div>
        
        {/* Title */}
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        {/* Meta */}
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{timeAgo}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>{participantCount}/{maxParticipants} participant(s)</span>
          </div>
        </div>
        
        {/* Action */}
        <Button variant="ghost" asChild className="mt-2 w-full justify-between group-hover:bg-primary/5">
          <Link href={`/besoin/${id}`}>
            Voir les détails
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </Card>
  );
}
