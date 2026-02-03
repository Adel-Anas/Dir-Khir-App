"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { updateBesoin } from "@/actions/besoin";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

const categories = [
  "Services",
  "Éducation",
  "Dons",
  "Bricolage",
  "Garde",
  "Solidarité",
  "Santé",
  "Transport",
];

const besoinSchema = z.object({
  title: z.string().min(5, "Le titre doit contenir au moins 5 caractères").max(100, "Le titre ne peut pas dépasser 100 caractères"),
  description: z.string().min(20, "La description doit contenir au moins 20 caractères").max(1000, "La description ne peut pas dépasser 1000 caractères"),
  category: z.string().min(1, "Veuillez sélectionner une catégorie"),
  location: z.string().min(5, "L'emplacement doit contenir au moins 5 caractères"),
  urgent: z.boolean().default(false),
  maxParticipants: z.coerce.number().min(1, "Il faut au moins 1 participant").max(50, "Maximum 50 participants"),
  whatsapp: z.string().optional().refine((val) => {
    if (!val || val.trim() === "") return true;
    return /^\+?[0-9]{10,15}$/.test(val.replace(/[\s-]/g, ""));
  }, "Numéro WhatsApp invalide (ex: +212600000000)"),
});

type BesoinFormValues = z.infer<typeof besoinSchema>;

interface EditBesoinClientProps {
  besoinId: string;
  initialData: {
    title: string;
    description: string;
    category: string;
    location: string;
    urgent: boolean;
    maxParticipants: number;
    whatsapp: string | null;
  };
}

export function EditBesoinClient({ besoinId, initialData }: EditBesoinClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const form = useForm<BesoinFormValues>({
    resolver: zodResolver(besoinSchema),
    defaultValues: {
      title: initialData.title,
      description: initialData.description,
      category: initialData.category,
      location: initialData.location,
      urgent: initialData.urgent,
      maxParticipants: initialData.maxParticipants,
      whatsapp: initialData.whatsapp || "",
    },
  });

  async function onSubmit(data: BesoinFormValues) {
    startTransition(async () => {
      const result = await updateBesoin(besoinId, {
        title: data.title,
        description: data.description,
        category: data.category,
        location: data.location,
        urgent: data.urgent,
        maxParticipants: data.maxParticipants,
        whatsapp: data.whatsapp || undefined,
      });

      if (result.error) {
        toast.error(result.error);
      } else {
        toast.success("Besoin modifié avec succès!");
        router.push(`/besoin/${besoinId}`);
        router.refresh();
      }
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Back Button */}
          <Button variant="ghost" asChild className="mb-6">
            <Link href={`/besoin/${besoinId}`}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour au besoin
            </Link>
          </Button>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Modifier le besoin</CardTitle>
              <CardDescription>
                Mettez à jour les informations de votre besoin
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Title */}
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Titre du besoin</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Ex: Aide pour déménagement"
                            disabled={isPending}
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Soyez clair et concis (5-100 caractères)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Description */}
                  <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Décrivez en détail votre besoin..."
                            className="min-h-[120px] resize-none"
                            disabled={isPending}
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Plus vous êtes précis, plus vous aurez de chances de trouver de l&apos;aide (20-1000 caractères)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Category and Location Row */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="category"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Catégorie</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            disabled={isPending}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Sélectionnez une catégorie" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {categories.map((category) => (
                                <SelectItem key={category} value={category}>
                                  {category}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Emplacement</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Ex: Casablanca, Maarif"
                              disabled={isPending}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Max Participants and WhatsApp Row */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="maxParticipants"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nombre de participants nécessaires</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min="1"
                              max="50"
                              disabled={isPending}
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Combien de personnes vous avez besoin (1-50)
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="whatsapp"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>WhatsApp (optionnel)</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="+212600000000"
                              disabled={isPending}
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Pour être contacté directement
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Urgent Toggle */}
                  <FormField
                    control={form.control}
                    name="urgent"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                        <div className="space-y-0.5">
                          <FormLabel className="text-base">Besoin urgent</FormLabel>
                          <FormDescription>
                            Marquer ce besoin comme urgent pour attirer plus d&apos;attention
                          </FormDescription>
                        </div>
                        <FormControl>
                          <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            disabled={isPending}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  {/* Submit Button */}
                  <div className="flex gap-4">
                    <Button
                      type="submit"
                      disabled={isPending}
                      className="flex-1"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Modification en cours...
                        </>
                      ) : (
                        "Enregistrer les modifications"
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={isPending}
                      onClick={() => router.back()}
                      className="bg-transparent"
                    >
                      Annuler
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
