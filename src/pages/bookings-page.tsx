import { useQuery } from "@tanstack/react-query";
import { CalendarPlus } from "lucide-react";
import { PageHeader } from "../components/shared/page-header";
import { StatusBadge } from "../components/shared/status-badge";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { api } from "../lib/mock-api";

export function BookingsPage() {
  const { data = [] } = useQuery({ queryKey: ["bookings"], queryFn: api.getBookings });

  return (
    <div>
      <PageHeader
        title="Appointment bookings"
        description="Track symptom intake, doctor suggestions, booking assistance, and confirmation status inside this organization."
        action={
          <Button>
            <CalendarPlus className="h-4 w-4" />
            Add booking
          </Button>
        }
      />
      <div className="grid gap-4">
        {data.map((booking) => (
          <Card key={booking.id}>
            <CardContent className="grid gap-4 p-5 md:grid-cols-[1fr_1fr_1fr_auto] md:items-center">
              <div>
                <p className="text-sm text-muted-foreground">Patient</p>
                <p className="font-semibold">{booking.patient}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Symptom → doctor</p>
                <p className="font-medium">{booking.symptom} → {booking.suggestedDoctor}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Appointment</p>
                <p className="font-medium">{booking.appointment}</p>
              </div>
              <StatusBadge status={booking.status} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
