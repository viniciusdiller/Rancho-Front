// app/admin/login/page.tsx

"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { User, Lock, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const result = await signIn("admin-credentials", {
        redirect: false,
        email: email,
        password: password,
      });

      if (result?.error) {
        setError("Credenciais inválidas. Tente novamente.");
      } else {
        router.push("/admin/agenda");
      }
    } catch (err) {
      setError("Ocorreu um erro ao tentar fazer login.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card
        className="
          w-full max-w-sm 
          bg-card shadow-2xl rounded-xl 
          animate-in fade-in-50 slide-in-from-bottom-10 duration-500
        "
      >
        <CardHeader className="text-center">
          <div className="flex justify-center items-center gap-2 mb-2">
            <ShieldCheck className="w-8 h-8 text-primary" />
            <CardTitle className="text-3xl font-serif text-primary">
              Administração
            </CardTitle>
          </div>
          <CardDescription>
            Faça login para aceder à sua agenda.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Utilizador</Label>
              <div className="relative flex items-center">
                <User className="absolute left-3 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="text"
                  placeholder="Digite o seu utilizador de admin"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 "
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <div className="relative flex items-center">
                <Lock className="absolute left-3 h-5 w-5 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="********"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 "
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 pt-6">
            {error && (
              <p className="text-sm text-center text-destructive">{error}</p>
            )}
            <Button
              type="submit"
              className="
                w-full bg-primary hover:bg-primary/90 
                transition-transform duration-200 hover:scale-105
              "
              disabled={isLoading}
            >
              {isLoading ? "A entrar..." : "Entrar"}
            </Button>
            <Button variant="link" asChild>
              <Link href="/">Voltar à página inicial</Link>
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
