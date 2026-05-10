import { useQuery } from "@tanstack/react-query";
import { Plus, Save } from "lucide-react";
import { PageHeader } from "../components/shared/page-header";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Progress } from "../components/ui/progress";
import { api } from "../lib/mock-api";

export function FaqPage() {
  const { data = [] } = useQuery({ queryKey: ["faqs"], queryFn: api.getFaqs });

  return (
    <div>
      <PageHeader
        title="FAQ and clinic details"
        description="Manage the knowledge your website chatbot uses for natural-language answers. Changes stay scoped to this clinic."
        action={
          <Button>
            <Plus className="h-4 w-4" />
            Add FAQ
          </Button>
        }
      />

      <section className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="space-y-4">
          {data.map((faq) => (
            <Card key={faq.id}>
              <CardContent className="p-5">
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="font-semibold">{faq.question}</p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
                  </div>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <div>
                    <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                      <span>Answer confidence</span>
                      <span>{faq.confidence}%</span>
                    </div>
                    <Progress value={faq.confidence} />
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                      <span>Monthly usage</span>
                      <span>{faq.usage} asks</span>
                    </div>
                    <Progress value={faq.usage} className="[&>div]:bg-emerald-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Clinic profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="block space-y-2">
              <span className="text-sm font-medium">Clinic name</span>
              <Input defaultValue="Northstar Family Clinic" />
            </label>
            <label className="block space-y-2">
              <span className="text-sm font-medium">Public phone</span>
              <Input defaultValue="(512) 555-0184" />
            </label>
            <label className="block space-y-2">
              <span className="text-sm font-medium">Booking handoff email</span>
              <Input defaultValue="frontdesk@northstar.example" />
            </label>
            <Button className="w-full">
              <Save className="h-4 w-4" />
              Save details
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
