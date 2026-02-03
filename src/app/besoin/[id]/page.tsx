import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Tag,
  Users,
  MessageCircle,
  AlertCircle,
  Calendar,
  User,
} from "lucide-react";
import Link from "next/link";
import { db } from "@/db";
import { besoin, besoinParticipant, user } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { notFound } from "next/navigation";
import { getServerSession } from "@/lib/auth/get-session";
import { JoinBesoinButton } from "./join-button";
import { LeaveBesoinButton } from "./leave-button";

async function getBesoinDetails(besoinId: string) {
  const besoinData = await db.query.besoin.findFirst({
    where: eq(besoin.id, besoinId),
    with: {
      participants: {
        with: {
          user: true,
        },
      },
    },
  });

  if (!besoinData) return null;

  // Get author info
  const author = await db.query.user.findFirst({
    where: eq(user.id, besoinData.authorId),
  });

  return { ...besoinData, author };
}

async function checkUserParticipation(besoinId: string, userId: string | undefined) {
  if (!userId) return false;

  const participation = await db.query.besoinParticipant.findFirst({
    where: and(
      eq(besoinParticipant.besoinId, besoinId),
      eq(besoinParticipant.userId, userId)
    ),
  });

  return !!participation;
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export default async function BesoinDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const besoinData = await getBesoinDetails(id);

  if (!besoinData) {
    notFound();
  }

  const session = await getServerSession();
  const isParticipating = await checkUserParticipation(id, session?.user?.id);
  const isAuthor = session?.user?.id === besoinData.authorId;
  const isFull = besoinData.participants.length >= besoinData.maxParticipants;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/besoin">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour aux besoins
            </Link>
          </Button>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Header Card */}
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="secondary" className="gap-1">
                          <Tag className="w-3 h-3" />
                          {besoinData.category}
                        </Badge>
                        {besoinData.urgent && (
                          <Badge variant="destructive" className="gap-1">
                            <AlertCircle className="w-3 h-3" />
                            Urgent
                          </Badge>
                        )}
                        {isFull && (
                          <Badge variant="outline" className="gap-1 border-secondary text-secondary">
                            Complet
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-2xl sm:text-3xl">
                        {besoinData.title}
                      </CardTitle>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{besoinData.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(besoinData.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>
                        {besoinData.participants.length}/{besoinData.maxParticipants} participant(s)
                      </span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <h3 className="text-lg font-semibold mb-3">Description</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">
                      {besoinData.description}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Participants Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">
                    Participants ({besoinData.participants.length})
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {besoinData.participants.length > 0 ? (
                    <div className="space-y-3">
                      {besoinData.participants.map((participant) => (
                        <div
                          key={participant.id}
                          className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                        >
                          <Avatar className="w-10 h-10">
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {participant.user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">
                              {participant.user.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              A rejoint {formatDate(participant.joinedAt)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Aucun participant pour le moment</p>
                      <p className="text-sm mt-1">Soyez le premier à rejoindre!</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Author Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Publié par</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {besoinData.author?.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">
                        {besoinData.author?.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        @{besoinData.author?.username || "utilisateur"}
                      </p>
                    </div>
                  </div>

                  {besoinData.whatsapp && (
                    <Button asChild className="w-full gap-2" variant="outline">
                      <a
                        href={`https://wa.me/${besoinData.whatsapp.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Contacter sur WhatsApp
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Action Card */}
              {!isAuthor && session?.user && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {isParticipating ? (
                      <LeaveBesoinButton besoinId={id} />
                    ) : (
                      <JoinBesoinButton besoinId={id} isFull={isFull} />
                    )}
                  </CardContent>
                </Card>
              )}

              {isAuthor && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Votre besoin</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">
                      Vous êtes l&apos;auteur de ce besoin
                    </p>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full bg-transparent" asChild>
                        <Link href={`/besoin/${id}/modifier`}>
                          Modifier
                        </Link>
                      </Button>
                      <Button variant="destructive" className="w-full" disabled>
                        Supprimer
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {!session?.user && (
                <Card className="border-primary/20 bg-primary/5">
                  <CardContent className="pt-6">
                    <div className="text-center space-y-3">
                      <User className="w-12 h-12 mx-auto text-primary" />
                      <p className="font-medium">Connectez-vous pour participer</p>
                      <p className="text-sm text-muted-foreground">
                        Utilisez le bouton &quot;Se connecter&quot; dans le menu en haut pour rejoindre ce besoin
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
