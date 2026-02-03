"use client";

import { useState, useMemo } from "react";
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
  Heart,
} from "lucide-react";
import Link from "next/link";

type BesoinData = {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  urgent: boolean;
  createdAt: Date;
  maxParticipants: number;
  whatsapp: string | null;
  authorName: string;
  authorId: string;
  participantCount: number;
};

const categories = [
  "Tous",
  "Services",
  "Éducation",
  "Dons",
  "Bricolage",
  "Garde",
  "Solidarité",
];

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

export function BesoinsClientPage({ initialNeeds }: { initialNeeds: BesoinData[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [showUrgentOnly, setShowUrgentOnly] = useState(false);

  const filteredNeeds = useMemo(() => {
    return initialNeeds.filter((need) => {
      const matchesSearch =
        need.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        need.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        need.location.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "Tous" || need.category === selectedCategory;

      const matchesUrgent = !showUrgentOnly || need.urgent;

      return matchesSearch && matchesCategory && matchesUrgent;
    });
  }, [initialNeeds, searchQuery, selectedCategory, showUrgentOnly]);

  return (
    <>
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Rechercher par titre, description ou lieu..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full sm:w-[200px]">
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
          className="sm:w-auto bg-transparent"
        >
          <Heart
            className={`w-4 h-4 mr-2 ${showUrgentOnly ? "fill-current" : ""}`}
          />
          Urgents
        </Button>
      </div>

      {/* Results count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          {filteredNeeds.length} besoin(s) trouvé(s)
        </p>
      </div>

      {/* Needs Grid */}
      {filteredNeeds.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNeeds.map((need) => (
            <NeedCard key={need.id} {...need} />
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
                Essayez de modifier vos critères de recherche ou créez un nouveau besoin.
              </p>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}

function NeedCard(need: BesoinData) {
  const isFull = need.participantCount >= need.maxParticipants;

  return (
    <Link href={`/besoin/${need.id}`} className="block">
      <Card className="group relative overflow-hidden border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg cursor-pointer h-full">
        {/* Urgent indicator */}
        {need.urgent && (
          <div className="absolute top-0 right-0 bg-secondary text-secondary-foreground text-xs font-medium px-3 py-1 rounded-bl-lg z-10">
            Urgent
          </div>
        )}

        <div className="p-6 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-primary shrink-0" />
            <span className="text-sm font-medium text-primary">
              {need.category}
            </span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {need.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {need.description}
        </p>

        {/* Meta information */}
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 shrink-0" />
            <span className="truncate">{need.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 shrink-0" />
            <span>{formatTimeAgo(need.createdAt)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 shrink-0" />
            <span>
              {need.participantCount}/{need.maxParticipants} participant(s)
              {isFull && <span className="ml-1 text-secondary font-medium">(Complet)</span>}
            </span>
          </div>
        </div>

        {/* Footer with author and actions */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <span className="text-xs text-muted-foreground">
            Par {need.authorName}
          </span>
          {need.whatsapp && (
            <Button 
              size="sm" 
              variant="ghost" 
              className="h-8 px-3"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                window.open(`https://wa.me/${need.whatsapp.replace(/[^0-9]/g, "")}`, '_blank', 'noopener,noreferrer');
              }}
            >
              <MessageCircle className="w-4 h-4 mr-1" />
              WhatsApp
            </Button>
          )}
        </div>
      </div>
    </Card>
    </Link>
  );
}
