import {
  BarChart3,
  Bell,
  Bot,
  CalendarCheck,
  ChevronDown,
  FileQuestion,
  LayoutDashboard,
  MessageSquareText,
  Settings2,
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { clinic } from "../../data/mock-data";
import { cn } from "../../lib/utils";
import { Avatar } from "../ui/avatar";
import { Button } from "../ui/button";

const navItems = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard },
  { label: "Transcripts", to: "/transcripts", icon: MessageSquareText },
  { label: "Bookings", to: "/bookings", icon: CalendarCheck },
  { label: "FAQ Content", to: "/faq", icon: FileQuestion },
  { label: "Customization", to: "/customization", icon: Settings2 },
  { label: "Analytics", to: "/analytics", icon: BarChart3 },
];

export function AppShell() {
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r bg-card lg:block">
        <div className="flex h-16 items-center gap-3 border-b px-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Bot className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">EngageClinic AI</p>
            <p className="truncate text-xs text-muted-foreground">L2 tenant dashboard</p>
          </div>
        </div>

        <nav className="space-y-1 px-3 py-5">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "flex h-10 items-center gap-3 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  isActive && "bg-accent text-accent-foreground",
                )
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur md:px-7">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{clinic.name}</p>
            <p className="truncate text-xs text-muted-foreground">{clinic.location}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" aria-label="Notifications">
              <Bell className="h-4 w-4" />
            </Button>
            <button className="flex h-10 items-center gap-2 rounded-md border bg-card px-2 text-left">
              <Avatar label="LA" className="h-7 w-7 text-xs" />
              <span className="hidden text-sm font-medium sm:inline">L2 Admin</span>
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 md:px-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
