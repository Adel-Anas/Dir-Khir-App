import React from "react"
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  User,
  Mail,
  Hash,
  LogOut,
  Calendar,
  MapPin,
  Clock,
  Tag,
  ArrowRight,
  HandHeart,
  FileText,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { getServerSession } from "@/lib/auth/get-session";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { besoin, besoinParticipant, user } from "@/db/schema";
import { eq, desc, sql } from "drizzle-orm";
import { SignOutButton } from "@/components/sign-out-button";

async function getUserData(userId: string) {
  const userData = await db.query.user.findFirst({
    where: eq(user.id, userId),
  });

  return userData;
}

async function getUserBesoins(userId: string) {
  const besoins = await db
    .select({
      id: besoin.id,
      title: besoin.title,
      category: besoin.category,
      location: besoin.location,
      createdAt: besoin.createdAt,
      status: besoin.status,
      participantsCount: sql<number>`count(${besoinParticipant.id})`,
    })
    .from(besoin)
    .leftJoin(besoinParticipant, eq(besoin.id, besoinParticipant.besoinId))
    .where(eq(besoin.authorId, userId))
    .groupBy(besoin.id)
    .orderBy(desc(besoin.createdAt));

  return besoins;
}

async function getUserParticipations(userId: string) {
  const participations = await db
    .select({
      id: besoin.id,
      title: besoin.title,
      category: besoin.category,
      location: besoin.location,
      joinedAt: besoinParticipant.joinedAt,
      creatorName: user.name,
      status: besoin.status,
    })
    .from(besoinParticipant)
    .innerJoin(besoin, eq(besoinParticipant.besoinId, besoin.id))
    .innerJoin(user, eq(besoin.authorId, user.id))
    .where(eq(besoinParticipant.userId, userId))
    .orderBy(desc(besoinParticipant.joinedAt));

  return participations;
}

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) return "Aujourd'hui";
  if (diffInDays === 1) return "Il y a 1 jour";
  if (diffInDays < 7) return `Il y a ${diffInDays} jours`;
  if (diffInDays < 30) return `Il y a ${Math.floor(diffInDays / 7)} semaine(s)`;
  return `Il y a ${Math.floor(diffInDays / 30)} mois`;
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default async function ProfilPage() {
  const session = await getServerSession();

  if (!session?.user) {
    redirect("/");
  }

  const userData = await getUserData(session.user.id);
  const needsCreated = await getUserBesoins(session.user.id);
  const needsParticipated = await getUserParticipations(session.user.id);

  if (!userData) {
    redirect("/");
  }

  const memberSince = userData.createdAt ? formatDate(userData.createdAt) : "N/A";
  const daysAsMember = userData.createdAt
    ? Math.floor((new Date().getTime() - userData.createdAt.getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">Mon Profil</h1>
            <p className="text-muted-foreground mt-1">
              Gérez vos informations et suivez vos activités sur Dir-Khir
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* User Info Card */}
            <div className="lg:col-span-1">
              <Card className="shadow-sm sticky top-24">
                <CardHeader className="text-center pb-2">
                  <div className="flex justify-center mb-4">
                    <Avatar className="w-24 h-24 border-4 border-primary/20">
                      <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-semibold">
                        {userData.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <CardTitle className="text-xl">{userData.name}</CardTitle>
                  <CardDescription className="flex items-center justify-center gap-1">
                    <User className="w-3 h-3" />
                    @{userData.username || "utilisateur"}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 pt-4">
                  {/* Member Since */}
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <Calendar className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Membre depuis
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        {memberSince}
                      </p>
                      <p className="text-xs text-primary font-medium">
                        {daysAsMember} jours avec nous
                      </p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col items-center p-3 rounded-lg bg-muted/50 text-center">
                      <span className="text-2xl font-bold text-primary">
                        {needsCreated.length}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Besoins créés
                      </span>
                    </div>
                    <div className="flex flex-col items-center p-3 rounded-lg bg-muted/50 text-center">
                      <span className="text-2xl font-bold text-secondary">
                        {needsParticipated.length}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Participations
                      </span>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Mail className="w-5 h-5 text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="text-sm font-medium text-foreground truncate">
                        {userData.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Hash className="w-5 h-5 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Identifiant
                      </p>
                      <p className="text-sm font-medium text-foreground truncate">
                        {userData.id}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 space-y-2">
                    <Button variant="outline" className="w-full bg-transparent">
                      <User className="w-4 h-4 mr-2" />
                      Modifier le profil
                    </Button>
                    <SignOutButton />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Needs Sections */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="created" className="w-full">
                <TabsList className="w-full grid grid-cols-2 mb-6">
                  <TabsTrigger value="created" className="gap-2">
                    <FileText className="w-4 h-4" />
                    Mes besoins
                  </TabsTrigger>
                  <TabsTrigger value="participated" className="gap-2">
                    <HandHeart className="w-4 h-4" />
                    Mes participations
                  </TabsTrigger>
                </TabsList>

                {/* Needs Created Tab */}
                <TabsContent value="created" className="mt-0">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-muted-foreground">
                      {needsCreated.length} besoin(s) créé(s)
                    </p>
                    <Button size="sm" asChild>
                      <Link href="/besoins/nouveau" className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nouveau besoin
                      </Link>
                    </Button>
                  </div>

                  {needsCreated.length > 0 ? (
                    <div className="flex flex-col gap-4">
                      {needsCreated.map((need) => (
                        <CreatedNeedCard
                          key={need.id}
                          title={need.title}
                          category={need.category}
                          location={need.location}
                          createdAt={formatTimeAgo(need.createdAt)}
                          status={need.status}
                          participantsCount={need.participantsCount}
                        />
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      icon={FileText}
                      title="Aucun besoin créé"
                      description="Vous n'avez pas encore publié de besoin. Partagez vos besoins avec la communauté."
                      actionLabel="Publier un besoin"
                      actionHref="/besoins/nouveau"
                    />
                  )}
                </TabsContent>

                {/* Needs Participated Tab */}
                <TabsContent value="participated" className="mt-0">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-muted-foreground">
                      {needsParticipated.length} participation(s)
                    </p>
                    <Button size="sm" variant="outline" asChild className="bg-transparent">
                      <Link href="/besoins" className="gap-2">
                        Voir tous les besoins
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>

                  {needsParticipated.length > 0 ? (
                    <div className="flex flex-col gap-4">
                      {needsParticipated.map((need) => (
                        <ParticipatedNeedCard
                          key={need.id}
                          title={need.title}
                          category={need.category}
                          location={need.location}
                          participatedAt={formatTimeAgo(need.joinedAt)}
                          creatorName={need.creatorName}
                          status={need.status}
                        />
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      icon={HandHeart}
                      title="Aucune participation"
                      description="Vous n'avez pas encore participé à un besoin. Découvrez comment vous pouvez aider."
                      actionLabel="Explorer les besoins"
                      actionHref="/besoins"
                    />
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function CreatedNeedCard({
  title,
  category,
  location,
  createdAt,
  status,
  participantsCount,
}: {
  title: string;
  category: string;
  location: string;
  createdAt: string;
  status: string;
  participantsCount: number;
}) {
  return (
    <Card className="group border-2 border-border hover:border-primary/30 transition-all duration-300">
      <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <Tag className="w-4 h-4 text-primary shrink-0" />
            <span className="text-sm font-medium text-primary">{category}</span>
            <span
              className={`ml-auto text-xs font-medium px-2 py-0.5 rounded-full ${
                status === "active"
                  ? "bg-green-100 text-green-700"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {status === "active" ? "Actif" : "Terminé"}
            </span>
          </div>

          <h3 className="text-lg font-semibold text-foreground truncate group-hover:text-primary transition-colors">
            {title}
          </h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{createdAt}</span>
            </div>
            <div className="flex items-center gap-1">
              <HandHeart className="w-4 h-4" />
              <span>{participantsCount} participant(s)</span>
            </div>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="shrink-0 gap-1 group-hover:bg-primary/5"
        >
          Voir
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </Card>
  );
}

function ParticipatedNeedCard({
  title,
  category,
  location,
  participatedAt,
  creatorName,
  status,
}: {
  title: string;
  category: string;
  location: string;
  participatedAt: string;
  creatorName: string;
  status: string;
}) {
  return (
    <Card className="group border-2 border-border hover:border-secondary/30 transition-all duration-300">
      <div className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <Tag className="w-4 h-4 text-secondary shrink-0" />
            <span className="text-sm font-medium text-secondary">
              {category}
            </span>
            <span
              className={`ml-auto text-xs font-medium px-2 py-0.5 rounded-full ${
                status === "active"
                  ? "bg-green-100 text-green-700"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {status === "active" ? "En cours" : "Terminé"}
            </span>
          </div>

          <h3 className="text-lg font-semibold text-foreground truncate group-hover:text-secondary transition-colors">
            {title}
          </h3>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              <span>Par {creatorName}</span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{participatedAt}</span>
            </div>
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="shrink-0 gap-1 group-hover:bg-secondary/5"
        >
          Voir
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </Card>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
}) {
  return (
    <Card className="border-2 border-dashed border-border bg-card/50 p-12">
      <div className="flex flex-col items-center text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
          <Icon className="w-8 h-8 text-muted-foreground" />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          <p className="text-muted-foreground max-w-md">{description}</p>
        </div>
        <Button asChild className="mt-2">
          <Link href={actionHref}>{actionLabel}</Link>
        </Button>
      </div>
    </Card>
  );
}
