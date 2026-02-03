"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { signUp } from "@/lib/auth/client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { passwordSchema } from "@/lib/auth/password";
import { restrictedUsernames } from "@/lib/auth/usernames";

const registerSchema = z
  .object({
    name: z.string().min(4, { message: "Le nom doit contenir au moins 4 caractères" }),
    email: z.email({ message: "Adresse email invalide" }),
    username: z
      .string()
      .min(4, { message: "Le nom d'utilisateur doit contenir au moins 4 caractères" })
      .regex(/^[a-zA-Z0-9]+$/, "Seules les lettres et les chiffres sont autorisés")
      .refine(
        (username) => {
          for (const pattern of restrictedUsernames) {
            if (username.toLowerCase().includes(pattern)) {
              return false;
            }
          }
          return true;
        },
        { message: "Ce nom d'utilisateur contient des mots interdits" }
      ),
    password: passwordSchema,
    confirmPassword: z.string().min(8, {
      message: "Le mot de passe doit contenir au moins 8 caractères",
    }),
    gender: z.boolean(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
  });

type RegisterValues = z.infer<typeof registerSchema>;

interface RegisterFormProps {
  onSuccess?: () => void;
}

const genderOptions = [
  { id: "male", label: "Homme", value: false },
  { id: "female", label: "Femme", value: true },
];

export function RegisterForm({ onSuccess }: RegisterFormProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      username: "",
      password: "",
      confirmPassword: "",
      gender: false,
    },
  });

  function onSubmit(data: RegisterValues) {
    startTransition(async () => {
      const response = await signUp.email(data);

      if (response.error) {
        toast.error(response.error.message || "Erreur lors de l'inscription");
      } else {
        toast.success("Compte créé avec succès!");
        onSuccess?.();
        router.refresh();
      }
    });
  }

  const getInputClassName = (fieldName: keyof RegisterValues) =>
    cn(
      form.formState.errors[fieldName] &&
        "border-destructive/80 text-destructive focus-visible:border-destructive/80 focus-visible:ring-destructive/20"
    );

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nom complet</FormLabel>
              <FormControl>
                <Input
                  placeholder="Entrez votre nom complet"
                  className={getInputClassName("name")}
                  disabled={isPending}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="Entrez votre email"
                  className={getInputClassName("email")}
                  disabled={isPending}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nom d'utilisateur</FormLabel>
              <FormControl>
                <Input
                  placeholder="Choisissez un nom d'utilisateur"
                  className={getInputClassName("username")}
                  disabled={isPending}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mot de passe</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Créez un mot de passe"
                  className={getInputClassName("password")}
                  disabled={isPending}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirmer le mot de passe</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Confirmez votre mot de passe"
                  className={getInputClassName("confirmPassword")}
                  disabled={isPending}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="gender"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Genre</FormLabel>
              <FormControl>
                <RadioGroup
                  value={String(field.value)}
                  onValueChange={(val) => field.onChange(val === "true")}
                  className="grid grid-cols-2 gap-4"
                >
                  {genderOptions.map((opt) => (
                    <div
                      key={opt.id}
                      className={cn(
                        "flex items-center space-x-2 rounded-lg px-4 py-3 ring-1 transition-all",
                        field.value === opt.value
                          ? "ring-primary bg-primary/5"
                          : "ring-border hover:bg-muted"
                      )}
                    >
                      <RadioGroupItem
                        id={opt.id}
                        value={String(opt.value)}
                        className="peer sr-only"
                      />
                      <Label
                        htmlFor={opt.id}
                        className="flex-1 cursor-pointer text-center text-sm font-medium"
                      >
                        {opt.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? "Création en cours..." : "Créer un compte"}
        </Button>
      </form>
    </Form>
  );
}
