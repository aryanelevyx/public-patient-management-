import { useQuery } from "@tanstack/react-query";
import { CalendarPlus, MessageSquareWarning, Plus } from "lucide-react";
import { MetricCard } from "../components/shared/metric-card";
import { PageHeader } from "../components/shared/page-header";
import { StatusBadge } from "../components/shared/status-badge";
import { Avatar } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { api } from "../lib/mock-api";

export function DashboardPage() {
  const { data } = useQuery({ queryKey: ["dashboard"], queryFn: api.getDashboard });

  if (!data) return null;

  return (
    <div>
      <PageHeader
        title="Clinic engagement overview"
        description="Monitor website conversations, appointment booking flow, staff handoffs, and tenant-level performance for your organization."
        action={
          <Button>
            <Plus className="h-4 w-4" />
            New FAQ
          </Button>
        }
      />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {data.metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Booking funnel</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                Website visitor to confirmed appointment.
              </p>
            </div>
            <CalendarPlus className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {data.conversionTrend.slice(-5).map((day) => (
                <div key={day.label} className="grid gap-2 md:grid-cols-[56px_1fr_70px] md:items-center">
                  <span className="text-sm font-medium">{day.label}</span>
                  <div className="space-y-2">
                    <Progress value={(day.chats / day.visitors) * 100} />
                    <Progress value={(day.bookings / day.visitors) * 100} className="[&>div]:bg-emerald-500" />
                  </div>
                  <span className="text-sm text-muted-foreground">{day.bookings} booked</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Notifications</CardTitle>
            <MessageSquareWarning className="h-5 w-5 text-amber-600" />
          </CardHeader>
          <CardContent className="space-y-4">
            {data.notifications.map((notification) => (
              <div key={notification.id} className="border-b pb-4 last:border-0 last:pb-0">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold">{notification.title}</p>
                  <span className="shrink-0 text-xs text-muted-foreground">{notification.time}</span>
                </div>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{notification.detail}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent chatbot transcripts</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.transcripts.map((chat) => (
              <div key={chat.id} className="flex gap-3 rounded-md border p-3">
                <Avatar label={chat.visitor.slice(0, 2).toUpperCase()} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium">{chat.visitor}</p>
                    <StatusBadge status={chat.status} />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{chat.topic}</p>
                  <p className="mt-2 text-sm">{chat.lastMessage}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Latest booking records</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.bookings.map((booking) => (
              <div key={booking.id} className="rounded-md border p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium">{booking.patient}</p>
                  <StatusBadge status={booking.status} />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {booking.symptom} → {booking.suggestedDoctor}
                </p>
                <p className="mt-2 text-sm">{booking.appointment}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
