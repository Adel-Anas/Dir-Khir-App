import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Heart, Users, Handshake, MapPin } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Moroccan Neighborhood Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/moroccan-neighborhood.jpg"
          alt="Quartier marocain traditionnel"
          fill
          className="object-cover"
          priority
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background/95" />
        {/* Accent color overlay */}
        <div className="absolute inset-0 bg-primary/10" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-secondary/20 text-secondary-foreground border border-secondary/30 backdrop-blur-sm">
                <Heart className="w-3 h-3 text-secondary" />
                Solidarité de quartier au Maroc
              </span>
            </div>

            <div className="flex flex-col gap-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Ensemble, construisons un{" "}
                <span className="text-primary relative">
                  Maroc solidaire
                  <svg className="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 200 12" fill="none">
                    <path d="M2 10C50 2 150 2 198 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-secondary"/>
                  </svg>
                </span>
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Dir-Khir connecte les voisins marocains pour s&apos;entraider au quotidien. 
                Partagez, demandez de l&apos;aide, et renforcez les liens de votre quartier 
                dans l&apos;esprit de <span className="font-semibold text-foreground">التضامن</span> (solidarité).
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="text-base px-8 shadow-lg shadow-primary/25">
                <Link href="/connexion">Se connecter</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base px-8 bg-transparent border-2 border-secondary/50 hover:bg-secondary/10 hover:text-foreground backdrop-blur-sm">
                <Link href="/profil">Mon profil</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-primary">2,500+</span>
                <span className="text-sm text-muted-foreground">Voisins actifs</span>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-primary">150+</span>
                <span className="text-sm text-muted-foreground">Quartiers</span>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-primary">5,000+</span>
                <span className="text-sm text-muted-foreground">Entraides réalisées</span>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="relative">
            {/* Moroccan Arch Frame */}
            <div className="absolute -inset-4 border-2 border-primary/20 rounded-t-full rounded-b-3xl backdrop-blur-sm" />
            
            <div className="grid grid-cols-2 gap-4 p-4">
              <FeatureCard
                icon={<Users className="w-6 h-6" />}
                title="Communauté"
                description="Rejoignez une communauté de voisins bienveillants"
                className="translate-y-6"
                variant="primary"
              />
              <FeatureCard
                icon={<Handshake className="w-6 h-6" />}
                title="Entraide"
                description="Donnez et recevez de l'aide en toute simplicité"
                variant="secondary"
              />
              <FeatureCard
                icon={<MapPin className="w-6 h-6" />}
                title="Proximité"
                description="Trouvez de l'aide près de chez vous"
                variant="secondary"
              />
              <FeatureCard
                icon={<Heart className="w-6 h-6" />}
                title="Solidarité"
                description="Partagez vos ressources et compétences"
                className="translate-y-6"
                variant="primary"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  className = "",
  variant = "primary",
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
  variant?: "primary" | "secondary";
}) {
  const variants = {
    primary: "bg-card/90 border-primary/20 hover:border-primary/40 backdrop-blur-sm",
    secondary: "bg-card/90 border-secondary/20 hover:border-secondary/40 backdrop-blur-sm",
  };
  
  const iconVariants = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/20 text-secondary",
  };

  return (
    <div
      className={`flex flex-col gap-3 p-6 rounded-2xl border-2 shadow-sm hover:shadow-md transition-all duration-300 ${variants[variant]} ${className}`}
    >
      <div className={`flex items-center justify-center w-12 h-12 rounded-xl ${iconVariants[variant]}`}>
        {icon}
      </div>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
