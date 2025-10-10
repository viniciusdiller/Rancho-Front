// app/aluno/agenda/page.tsx

"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import Link from "next/link";

// Definimos o tipo para os agendamentos que virão da API
type Booking = {
  id: string;
  startTime: string;
  lesson: {
    title: string;
  };
};

export default function AlunoAgendaPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Redireciona se não estiver autenticado
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/aluno/login");
    }
  }, [status, router]);

  // Busca os agendamentos quando a sessão estiver carregada
  useEffect(() => {
    if (status === "authenticated") {
      const fetchBookings = async () => {
        setIsLoading(true);
        const response = await fetch("/api/aluno/bookings");
        if (response.ok) {
          const data = await response.json();
          setBookings(data);
        }
        setIsLoading(false);
      };
      fetchBookings();
    }
  }, [status]);

  if (status === "loading" || isLoading) {
    return (
      <div className="container mx-auto p-8">
        <h1 className="text-3xl font-bold font-serif text-primary mb-6">
          Meus Agendamentos
        </h1>
        <Card>
          <CardHeader>
            <CardTitle>Próximas Aulas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/50">
      <div className="container mx-auto p-4 sm:p-8">
        <header className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-serif text-primary">
              Meus Agendamentos
            </h1>
            <p className="text-muted-foreground">
              Olá, {session?.user?.name || "Aluno"}.
            </p>
          </div>
          <Button onClick={() => signOut({ callbackUrl: "/" })}>Sair</Button>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Suas Próximas Aulas</CardTitle>
          </CardHeader>
          <CardContent>
            {bookings.length > 0 ? (
              <ul className="space-y-4">
                {bookings.map((booking) => (
                  <li
                    key={booking.id}
                    className="border p-4 rounded-md flex justify-between items-center"
                  >
                    <div>
                      <p className="font-bold">{booking.lesson.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {format(
                          new Date(booking.startTime),
                          "eeee, dd 'de' MMMM 'às' HH:mm",
                          { locale: ptBR }
                        )}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">
                  Você ainda não tem aulas futuras agendadas.
                </p>
                <Button asChild>
                  <Link href="/#booking">Agendar Nova Aula</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
