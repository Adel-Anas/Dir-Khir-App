"use client";

import { useState, useMemo } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  MapPin,
  Clock,
  Tag,
  Users,
  MessageCircle,
  Plus,
  Filter,
  Heart,
} from "lucide-react";
import Link from "next/link";

// Sample needs data - would come from backend in production
const allNeeds = [
  {
    id: 1,
    title: "Aide pour déménagement",
    description:
      "Je cherche des personnes pour m'aider à déménager des meubles lourds. J'ai besoin de 2-3 personnes disponibles le weekend.",
    category: "Services",
    location: "Casablanca, Maarif",
    timeAgo: "Il y a 2 heures",
    urgent: true,
    author: "Ahmed B.",
    participants: 1,
    maxParticipants: 3,
    whatsapp: "+212600000001",
  },
  {
    id: 2,
    title: "Cours de soutien en maths",
    description:
      "Mon fils a besoin d'aide en mathématiques niveau 3ème. Cherche quelqu'un de patient et pédagogue.",
    category: "Éducation",
    location: "Rabat, Agdal",
    timeAgo: "Il y a 5 heures",
    urgent: false,
    author: "Fatima Z.",
    participants: 0,
    maxParticipants: 1,
    whatsapp: "+212600000002",
  },
  {
    id: 3,
    title: "Don de vêtements d'hiver",
    description:
      "Je collecte des vêtements chauds pour les familles dans le besoin. Accepte manteaux, pulls, couvertures.",
    category: "Dons",
    location: "Marrakech, Guéliz",
    timeAgo: "Il y a 1 jour",
    urgent: false,
    author: "Youssef M.",
    participants: 5,
    maxParticipants: 20,
    whatsapp: "+212600000003",
  },
  {
    id: 4,
    title: "Accompagnement médical",
    description:
      "Ma mère âgée a besoin d'accompagnement pour ses rendez-vous médicaux. Cherche personne de confiance.",
    category: "Services",
    location: "Tanger, Centre-ville",
    timeAgo: "Il y a 3 heures",
    urgent: true,
    author: "Karim L.",
    participants: 0,
    maxParticipants: 1,
    whatsapp: "+212600000004",
  },
  {
    id: 5,
    title: "Aide pour réparation toiture",
    description:
      "Suite aux pluies, j'ai des fuites dans ma toiture. Cherche quelqu'un ayant des compétences en bricolage.",
    category: "Bricolage",
    location: "Fès, Médina",
    timeAgo: "Il y a 6 heures",
    urgent: true,
    author: "Hassan R.",
    participants: 1,
    maxParticipants: 2,
    whatsapp: "+212600000005",
  },
  {
    id: 6,
    title: "Garde d'enfants",
    description:
      "Cherche personne de confiance pour garder mes 2 enfants (5 et 8 ans) les mercredis après-midi.",
    category: "Garde",
    location: "Casablanca, Ain Diab",
    timeAgo: "Il y a 12 heures",
    urgent: false,
    author: "Salma K.",
    participants: 2,
    maxParticipants: 2,
    whatsapp: "+212600000006",
  },
  {
    id: 7,
    title: "Collecte de livres scolaires",
    description:
      "Association locale collecte des livres scolaires pour les élèves défavorisés. Tous niveaux acceptés.",
    category: "Dons",
    location: "Meknès, Hamria",
    timeAgo: "Il y a 2 jours",
    urgent: false,
    author: "Nadia T.",
    participants: 8,
    maxParticipants: 50,
    whatsapp: "+212600000007",
  },
  {
    id: 8,
    title: "Aide jardinage",
    description:
      "Je suis âgé et j'ai besoin d'aide pour entretenir mon petit jardin. Arrosage et désherbage.",
    category: "Services",
    location: "Rabat, Hassan",
    timeAgo: "Il y a 4 heures",
    urgent: false,
    author: "Mohamed A.",
    participants: 0,
    maxParticipants: 2,
    whatsapp: "+212600000008",
  },
];

const categories = [
  "Tous",
  "Services",
  "Éducation",
  "Dons",
  "Bricolage",
  "Garde",
];

export default function BesoinsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [showUrgentOnly, setShowUrgentOnly] = useState(false);

  const filteredNeeds = useMemo(() => {
    return allNeeds.filter((need) => {
      const matchesSearch =
        need.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        need.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        need.location.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "Tous" || need.category === selectedCategory;

      const matchesUrgent = !showUrgentOnly || need.urgent;

      return matchesSearch && matchesCategory && matchesUrgent;
    });
  }, [searchQuery, selectedCategory, showUrgentOnly]);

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

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Rechercher un besoin, une ville..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 bg-card border-border"
                />
              </div>

              <div className="flex gap-3">
                <Select
                  value={selectedCategory}
                  onValueChange={setSelectedCategory}
                >
                  <SelectTrigger className="w-[160px] h-12 bg-card">
                    <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
                    <SelectValue placeholder="Catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Button
                  variant={showUrgentOnly ? "default" : "outline"}
                  onClick={() => setShowUrgentOnly(!showUrgentOnly)}
                  className={`h-12 gap-2 ${!showUrgentOnly ? "bg-transparent" : ""}`}
                >
                  <Heart
                    className={`w-4 h-4 ${showUrgentOnly ? "fill-current" : ""}`}
                  />
                  <span className="hidden sm:inline">Urgent</span>
                </Button>
              </div>
            </div>

            {/* Results count */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {filteredNeeds.length} besoin
                {filteredNeeds.length > 1 ? "s" : ""} trouvé
                {filteredNeeds.length > 1 ? "s" : ""}
              </p>
              <Button asChild className="gap-2">
                <Link href="/besoins/nouveau">
                  <Plus className="w-4 h-4" />
                  Publier un besoin
                </Link>
              </Button>
            </div>
          </div>

          {/* Needs Grid */}
          {filteredNeeds.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredNeeds.map((need) => (
                <NeedCard key={need.id} need={need} />
              ))}
            </div>
          ) : (
            <Card className="border-2 border-dashed border-border bg-card/50 p-12">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    Aucun besoin trouvé
                  </h3>
                  <p className="text-muted-foreground max-w-md">
                    Essayez de modifier vos critères de recherche ou explorez
                    toutes les catégories.
                  </p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("Tous");
                    setShowUrgentOnly(false);
                  }}
                  className="mt-2 bg-transparent"
                >
                  Réinitialiser les filtres
                </Button>
              </div>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

function NeedCard({
  need,
}: {
  need: {
    id: number;
    title: string;
    description: string;
    category: string;
    location: string;
    timeAgo: string;
    urgent: boolean;
    author: string;
    participants: number;
    maxParticipants: number;
    whatsapp: string;
  };
}) {
  const isFull = need.participants >= need.maxParticipants;

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Bonjour! Je suis intéressé(e) par votre demande "${need.title}" sur Dir-Khir.`
    );
    window.open(`https://wa.me/${need.whatsapp}?text=${message}`, "_blank");
  };

  return (
    <Card className="group relative overflow-hidden border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg flex flex-col">
      {/* Urgent indicator */}
      {need.urgent && (
        <div className="absolute top-0 right-0 bg-secondary text-secondary-foreground text-xs font-medium px-3 py-1 rounded-bl-lg">
          Urgent
        </div>
      )}

      <div className="p-6 flex flex-col gap-4 flex-1">
        {/* Category & Author */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              {need.category}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            par {need.author}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {need.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {need.description}
        </p>

        {/* Meta */}
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="truncate">{need.location}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{need.timeAgo}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>
                {need.participants}/{need.maxParticipants}
              </span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              isFull ? "bg-secondary" : "bg-primary"
            }`}
            style={{
              width: `${(need.participants / need.maxParticipants) * 100}%`,
            }}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-auto pt-2">
          <Button
            className="flex-1 gap-2"
            disabled={isFull}
            variant={isFull ? "outline" : "default"}
          >
            <Heart className={`w-4 h-4 ${!isFull ? "fill-current" : ""}`} />
            {isFull ? "Complet" : "Participer"}
          </Button>
          <Button
            variant="outline"
            className="gap-2 bg-transparent hover:bg-[#25D366]/10 hover:text-[#25D366] hover:border-[#25D366]"
            onClick={handleWhatsAppClick}
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </Button>
        </div>
      </div>
    </Card>
  );
}
