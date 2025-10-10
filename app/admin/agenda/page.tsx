// app/admin/agenda/page.tsx

"use client";

import { useState, useEffect } from "react";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Trash2, PlusCircle } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Lesson } from "@/components/booking-section";

type BookingWithDetails = {
  id: string;
  startTime: string;
  user: { name: string | null; email: string | null };
  lesson: { title: string };
};

// Novo componente para o formulário de adicionar agendamento
function AddBookingForm({ onBookingAdded }: { onBookingAdded: () => void }) {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    lessonId: "",
    time: "09:00",
  });
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // 1. DEFINIMOS OS HORÁRIOS PRÉ-SETADOS
  const timeSlots = [
    "07:00",
    "08:00",
    "09:00",
    "10:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
  ];

  useEffect(() => {
    const fetchLessons = async () => {
      const response = await fetch("/api/lessons");
      const data = await response.json();
      setLessons(data);
    };
    fetchLessons();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/admin/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          date: selectedDate?.toISOString(),
        }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Falha ao criar agendamento.");
      }
      onBookingAdded();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocorreu um erro.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label>Data</Label>
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={setSelectedDate}
          className="rounded-md border"
        />
      </div>

      {/* 2. AQUI ESTÁ A MUDANÇA: DE INPUT PARA SELECT */}
      <div className="space-y-2">
        <Label htmlFor="time">Horário</Label>
        <Select
          onValueChange={(value) => setFormData({ ...formData, time: value })}
          defaultValue={formData.time}
          required
        >
          <SelectTrigger id="time">
            <SelectValue placeholder="Selecione um horário" />
          </SelectTrigger>
          <SelectContent className="bg-white">
            {timeSlots.map((slot) => (
              <SelectItem key={slot} value={slot}>
                {slot}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="lessonId">Aula</Label>
        <Select
          onValueChange={(value) =>
            setFormData({ ...formData, lessonId: value })
          }
          required
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecione uma aula" />
          </SelectTrigger>
          <SelectContent className="bg-white">
            {lessons.map((lesson) => (
              <SelectItem key={lesson.id} value={lesson.id}>
                {lesson.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="name">Nome do Cliente</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email do Cliente</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
      </div>
      {error && <p className="text-sm text-center text-destructive">{error}</p>}
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? "A adicionar..." : "Adicionar Horário"}
      </Button>
    </form>
  );
}

export default function AgendaPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const [bookings, setBookings] = useState<BookingWithDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchBookings = async (date: Date) => {
    setIsLoading(true);
    const response = await fetch(
      `/api/admin/bookings?date=${date.toISOString()}`
    );
    if (response.ok) {
      const data = await response.json();
      setBookings(data);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/admin/login");
    }
    if (status === "authenticated" && session.user?.role !== "ADMIN") {
      router.push("/");
    }
  }, [status, session, router]);

  useEffect(() => {
    if (selectedDate) {
      fetchBookings(selectedDate);
    }
  }, [selectedDate]);

  const handleDelete = async (bookingId: string) => {
    if (!confirm("Tem a certeza que deseja remover este agendamento?")) return;

    try {
      const response = await fetch(
        `/api/admin/bookings?bookingId=${bookingId}`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) {
        throw new Error("Falha ao remover o agendamento.");
      }
      // Atualiza a lista de agendamentos após a remoção
      if (selectedDate) {
        fetchBookings(selectedDate);
      }
    } catch (error) {
      console.error(error);
      alert("Ocorreu um erro ao remover o agendamento.");
    }
  };

  if (status === "loading" || !session) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p>A carregar...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 p-4 sm:p-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-serif text-primary">
            Agenda do Rancho
          </h1>
          <p className="text-muted-foreground">
            Olá, {session.user?.name || "Admin"}.
          </p>
        </div>
        <Button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="hover:cursor-pointer"
        >
          Sair
        </Button>
      </header>

      <main className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="rounded-md border bg-card"
            locale={ptBR}
          />
        </div>

        <div className="md:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>
                Agendamentos para{" "}
                {selectedDate
                  ? format(selectedDate, "dd 'de' MMMM", { locale: ptBR })
                  : ""}
              </CardTitle>
              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="hover:cursor-pointer">
                    <PlusCircle className="mr-2 h-4 w-4 hover:cursor-pointer" />{" "}
                    Adicionar Horário
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Adicionar Novo Agendamento</DialogTitle>
                  </DialogHeader>
                  <AddBookingForm
                    onBookingAdded={() => {
                      setIsModalOpen(false);
                      if (selectedDate) fetchBookings(selectedDate);
                    }}
                  />
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Horário</TableHead>
                      <TableHead>Cliente</TableHead>
                      <TableHead>Aula</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.length > 0 ? (
                      bookings.map((booking) => (
                        <TableRow key={booking.id}>
                          <TableCell className="font-medium">
                            {format(new Date(booking.startTime), "HH:mm")}
                          </TableCell>
                          <TableCell>{booking.user.name}</TableCell>
                          <TableCell>{booking.lesson.title}</TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(booking.id)}
                              className="hover:cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                              <span className="sr-only">Remover</span>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center">
                          Nenhum agendamento para este dia.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
