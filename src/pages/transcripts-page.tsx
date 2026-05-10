import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { PageHeader } from "../components/shared/page-header";
import { StatusBadge } from "../components/shared/status-badge";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { api } from "../lib/mock-api";

export function TranscriptsPage() {
  const { data = [] } = useQuery({ queryKey: ["transcripts"], queryFn: api.getTranscripts });

  return (
    <div>
      <PageHeader
        title="Chat transcripts"
        description="Review website chatbot conversations, lead quality, unresolved questions, and escalation status for this clinic."
      />
      <div className="relative mb-4 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input className="pl-9" placeholder="Search visitor, topic, or message" />
      </div>
      <Card>
        <CardContent className="overflow-x-auto p-0">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="border-b bg-muted/60 text-left text-xs uppercase text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Visitor</th>
                <th className="px-5 py-3">Topic</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Lead score</th>
                <th className="px-5 py-3">Last message</th>
                <th className="px-5 py-3">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.map((chat) => (
                <tr key={chat.id} className="align-top">
                  <td className="px-5 py-4 font-medium">{chat.visitor}</td>
                  <td className="px-5 py-4 text-muted-foreground">{chat.topic}</td>
                  <td className="px-5 py-4"><StatusBadge status={chat.status} /></td>
                  <td className="px-5 py-4">{chat.leadScore}</td>
                  <td className="px-5 py-4 text-muted-foreground">{chat.lastMessage}</td>
                  <td className="px-5 py-4 text-muted-foreground">{chat.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
