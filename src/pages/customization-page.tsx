import { useQuery } from "@tanstack/react-query";
import { Send } from "lucide-react";
import { PageHeader } from "../components/shared/page-header";
import { StatusBadge } from "../components/shared/status-badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { api } from "../lib/mock-api";

export function CustomizationPage() {
  const { data = [] } = useQuery({ queryKey: ["requests"], queryFn: api.getRequests });

  return (
    <div>
      <PageHeader
        title="Customization requests"
        description="Open and track clinic-specific requests for AI behavior, templates, branding, and module changes."
      />

      <section className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <Card>
          <CardHeader>
            <CardTitle>Request queue</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {data.map((request) => (
              <div
                key={request.id}
                className="grid gap-3 rounded-md border p-4 md:grid-cols-[1fr_150px_110px]"
              >
                <div>
                  <p className="font-semibold">{request.title}</p>
                  <p className="text-sm text-muted-foreground">{request.type}</p>
                </div>
                <p className="text-sm text-muted-foreground">{request.submitted}</p>
                <StatusBadge status={request.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Open a request</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="block space-y-2">
              <span className="text-sm font-medium">Request title</span>
              <Input placeholder="Example: Add weekend booking rules" />
            </label>
            <label className="block space-y-2">
              <span className="text-sm font-medium">Category</span>
              <Input placeholder="AI behavior, template, branding" />
            </label>
            <label className="block space-y-2">
              <span className="text-sm font-medium">Details</span>
              <textarea
                className="min-h-32 w-full rounded-md border border-input bg-card px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                placeholder="Describe what your clinic needs changed."
              />
            </label>
            <Button className="w-full">
              <Send className="h-4 w-4" />
              Submit request
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
