// app/admin/agenda/page.tsx

"use client";

import { useState, useEffect, useCallback } from "react";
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
import { Button, buttonVariants } from "@/components/ui/button";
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
import { Trash2, PlusCircle, LogOut, Loader2, Users } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Lesson } from "@/components/booking-section";
import { useToast } from "@/components/ui/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { IMaskInput } from "react-imask";
import { cn } from "@/lib/utils";

type BookingWithDetails = {
  id: string;
  startTime: string;
  user: { name: string | null; email: string | null; phone: string | null };
  lesson: { title: string };
};

function AddBookingForm({ onBookingAdded }: { onBookingAdded: () => void }) {
  const { toast } = useToast();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    lessonId: "",
    time: "09:00",
  });
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const [isLoading, setIsLoading] = useState(false);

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
    try {
      const unmaskedPhone = formData.phone.replace(/\D/g, "");
      const response = await fetch("/api/admin/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: unmaskedPhone,
          lessonId: formData.lessonId,
          time: formData.time,
          date: selectedDate?.toISOString(),
        }),
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Falha ao criar agendamento.");
      }
      toast({ title: "Sucesso", description: "Novo agendamento adicionado." });
      onBookingAdded();
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Erro",
        description: (err as Error).message,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 pt-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
        {/* Coluna da Esquerda: Calendário */}
        <div className="space-y-2">
          <Label>Data</Label>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="rounded-md border p-0"
            locale={ptBR}
          />
        </div>

        {/* Coluna da Direita: Horário e Aula */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="time">Horário</Label>
            <Select
              onValueChange={(value) =>
                setFormData({ ...formData, time: value })
              }
              defaultValue={formData.time}
              required
            >
              <SelectTrigger id="time">
                <SelectValue placeholder="Selecione um horário" />
              </SelectTrigger>
              {/* Adicionado bg-popover e shadow-md aqui */}
              <SelectContent className="bg-white shadow-md">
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
              {/* Adicionado bg-popover e shadow-md aqui também */}
              <SelectContent className="bg-white shadow-md">
                {lessons.map((lesson) => (
                  <SelectItem key={lesson.id} value={lesson.id}>
                    {lesson.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* --- CAMPOS DO CLIENTE --- */}
      <div className="space-y-2 pt-4 border-t">
        <Label htmlFor="name">Nome do Cliente</Label>
        <Input
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="adminPhone">Telefone do Cliente</Label>
        <IMaskInput
          id="adminPhone"
          mask="(00) 00000-0000"
          value={formData.phone}
          onAccept={(value) =>
            setFormData({ ...formData, phone: value as string })
          }
          placeholder="(00) 00000-0000"
          required
          className={cn(
            "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors",
            "placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          )}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email do Cliente (Opcional)</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
      </div>

      <Button
        type="submit"
        className="w-full hover:bg-accent hover:cursor-pointer"
        disabled={isLoading}
      >
        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        {isLoading ? "A adicionar..." : "Adicionar Horário"}
      </Button>
    </form>
  );
}
export default function AgendaPage() {
  const { toast } = useToast();
  const { data: session, status } = useSession();
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date()
  );
  const [bookings, setBookings] = useState<BookingWithDetails[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCanceling, setIsCanceling] = useState<string | null>(null);
  const [deleteAlertIsOpen, setDeleteAlertIsOpen] = useState(false);
  const [bookingToDelete, setBookingToDelete] = useState<string | null>(null);

  const fetchBookings = useCallback(
    async (date: Date) => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `/api/admin/bookings?date=${date.toISOString()}`
        );
        if (response.ok) {
          const data = await response.json();
          setBookings(data);
        } else {
          throw new Error("Não foi possível carregar os agendamentos.");
        }
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Erro",
          description: (error as Error).message,
        });
      } finally {
        setIsLoading(false);
      }
    },
    [toast]
  );

  useEffect(() => {
    if (status === "unauthenticated") router.push("/admin/login");
    if (status === "authenticated" && session.user?.role !== "ADMIN")
      router.push("/");
  }, [status, session, router]);

  useEffect(() => {
    if (selectedDate && status === "authenticated") {
      fetchBookings(selectedDate);
    }
  }, [selectedDate, status, fetchBookings]);

  const handleDelete = async () => {
    if (!bookingToDelete) return;
    setIsCanceling(bookingToDelete);
    try {
      const response = await fetch(
        `/api/admin/bookings?bookingId=${bookingToDelete}`,
        { method: "DELETE" }
      );
      if (!response.ok) {
        throw new Error("Falha ao remover o agendamento.");
      }
      toast({ title: "Sucesso", description: "Agendamento removido." });
      if (selectedDate) {
        await fetchBookings(selectedDate);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro",
        description: (error as Error).message,
      });
    } finally {
      setIsCanceling(null);
      setDeleteAlertIsOpen(false);
      setBookingToDelete(null);
    }
  };

  const openDeleteConfirmation = (bookingId: string) => {
    setBookingToDelete(bookingId);
    setDeleteAlertIsOpen(true);
  };

  if (status === "loading" || !session) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/10">
      <header className="bg-card border-b p-4 sticky top-0 z-10">
        <div className="container mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold font-serif text-primary">
              Agenda do Rancho
            </h1>
            <p className="text-sm text-muted-foreground">
              Olá, {session.user?.name || "Admin"}.
            </p>
          </div>
          <Button
            onClick={() => signOut({ callbackUrl: "/" })}
            variant="outline"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sair
          </Button>
        </div>
      </header>

      <main className="container mx-auto grid gap-8 md:grid-cols-3 p-4 sm:p-8">
        <div className="md:col-span-1">
          <Card className="shadow-sm">
            <CardContent className="p-0">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="w-full"
                locale={ptBR}
              />
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <Card className="shadow-sm animate-in fade-in-50">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Agendamentos</CardTitle>
                <p className="text-sm text-muted-foreground capitalize">
                  {selectedDate
                    ? format(selectedDate, "eeee, dd 'de' MMMM", {
                        locale: ptBR,
                      })
                    : ""}
                </p>
              </div>
              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogTrigger asChild>
                  <Button
                    size="sm"
                    className="hover:cursor-pointer hover:bg-accent"
                  >
                    <PlusCircle className="mr-2 h-4 w-4" /> Adicionar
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
                <div className="space-y-2">
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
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
                        <TableRow
                          key={booking.id}
                          className="hover:bg-muted/50"
                        >
                          <TableCell className="font-medium">
                            {format(new Date(booking.startTime), "HH:mm")}
                          </TableCell>
                          <TableCell>
                            <div className="font-medium">
                              {booking.user.name}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {booking.user.phone || booking.user.email}
                            </div>
                          </TableCell>
                          <TableCell>{booking.lesson.title}</TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => openDeleteConfirmation(booking.id)}
                              disabled={isCanceling === booking.id}
                            >
                              {isCanceling === booking.id ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Trash2 className="h-4 w-4 text-destructive" />
                              )}
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="h-24 text-center">
                          <div className="flex flex-col items-center gap-2">
                            <Users className="h-8 w-8 text-muted-foreground/50" />
                            <p>Nenhum agendamento para este dia.</p>
                          </div>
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

      <AlertDialog open={deleteAlertIsOpen} onOpenChange={setDeleteAlertIsOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Tem a certeza?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta ação não pode ser desfeita. Isto irá remover permanentemente
              o agendamento.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className={buttonVariants({ variant: "destructive" })}
            >
              {isCanceling ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                "Remover"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
