import React from "react"
import { Heart, Shield, Users, Star } from "lucide-react";

export function AboutSection() {
  return (
    <section id="a-propos" className="relative py-24 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 to-transparent" />
      
      {/* Decorative Moroccan elements */}
      <div className="absolute top-12 right-12 w-20 h-20 border-2 border-primary/10 rotate-45" />
      <div className="absolute bottom-12 left-12 w-16 h-16 border-2 border-secondary/10 rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-sm font-medium text-secondary uppercase tracking-wider">
                À propos de Dir-Khir
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground leading-tight text-balance">
                Une plateforme née de l&apos;esprit{" "}
                <span className="text-primary">d&apos;entraide marocain</span>
              </h2>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Dir-Khir, qui signifie &quot;Fais le bien&quot; en darija, incarne les valeurs 
              traditionnelles de solidarité marocaine. Notre mission est de moderniser 
              l&apos;entraide de quartier tout en préservant l&apos;authenticité des liens humains 
              qui font la force de nos communautés.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              Inspirés par le concept de <span className="font-semibold text-foreground">التويزة</span> (Twiza), 
              cette tradition ancestrale d&apos;entraide collective, nous créons un espace 
              numérique où chaque voisin peut offrir son aide ou trouver du soutien.
            </p>

            {/* Values */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <ValueItem 
                icon={<Heart className="w-5 h-5" />}
                title="Générosité"
                description="Partager sans attendre en retour"
              />
              <ValueItem 
                icon={<Shield className="w-5 h-5" />}
                title="Confiance"
                description="Un réseau vérifié et sécurisé"
              />
              <ValueItem 
                icon={<Users className="w-5 h-5" />}
                title="Communauté"
                description="Renforcer les liens de voisinage"
              />
              <ValueItem 
                icon={<Star className="w-5 h-5" />}
                title="Authenticité"
                description="Préserver nos valeurs traditionnelles"
              />
            </div>
          </div>

          {/* Right - Visual */}
          <div className="relative">
            {/* Moroccan arch frame */}
            <div className="relative bg-card rounded-t-full rounded-b-3xl border-2 border-primary/20 p-8 pt-16">
              {/* Inner arch decoration */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-3/4 h-8 border-t-2 border-l-2 border-r-2 border-secondary/30 rounded-t-full" />
              
              <div className="flex flex-col items-center text-center gap-6">
                {/* Arabic calligraphy style text */}
                <div className="text-6xl font-bold text-primary opacity-20">
                  دير الخير
                </div>
                
                <div className="w-16 h-1 bg-secondary rounded-full" />
                
                <blockquote className="text-lg text-muted-foreground italic leading-relaxed">
                  &quot;La meilleure des personnes est celle qui est la plus utile aux autres.&quot;
                </blockquote>
                
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium text-foreground">Proverbe Marocain</span>
                </div>

                {/* Stats in arch */}
                <div className="grid grid-cols-3 gap-4 w-full pt-6 border-t border-border">
                  <div className="flex flex-col items-center">
                    <span className="text-2xl font-bold text-primary">12</span>
                    <span className="text-xs text-muted-foreground">Villes</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl font-bold text-secondary">95%</span>
                    <span className="text-xs text-muted-foreground">Satisfaction</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl font-bold text-primary">24h</span>
                    <span className="text-xs text-muted-foreground">Réponse moy.</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative dots */}
            <div className="absolute -bottom-4 -right-4 grid grid-cols-3 gap-2">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="w-2 h-2 rounded-full bg-secondary/30" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ValueItem({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border/50">
      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary shrink-0">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="font-medium text-foreground">{title}</span>
        <span className="text-sm text-muted-foreground">{description}</span>
      </div>
    </div>
  );
}
