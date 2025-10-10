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

export default function LoginPage() {
  const [email, setEmail] = useState(""); // Pré-preenchido para facilitar o teste
  const [password, setPassword] = useState(""); // Pré-preenchido para facilitar o teste
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // A alteração está na linha seguinte
      const result = await signIn("admin-credentials", {
        redirect: false, // Importante: não redireciona automaticamente
        email: email,
        password: password,
      });

      if (result?.error) {
        setError("Credenciais inválidas. Tente novamente.");
      } else {
        // Se o login for bem-sucedido, redireciona para o painel
        router.push("/admin/agenda");
      }
    } catch (err) {
      setError("Ocorreu um erro ao tentar fazer login.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-serif">
            Painel de Administração
          </CardTitle>
          <CardDescription>
            Faça login para aceder à sua agenda.
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="text">Usuário</Label>
              <Input
                id="email"
                type="text"
                placeholder="Digite seu usuário de admin"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            {error && (
              <p className="text-sm text-center text-destructive">{error}</p>
            )}
            <Button type="submit" className="w-full mt-5" disabled={isLoading}>
              {isLoading ? "A entrar..." : "Entrar"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
