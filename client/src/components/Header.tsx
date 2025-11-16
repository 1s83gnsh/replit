import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  userName?: string;
  notificationCount?: number;
}

export default function Header({ userName, notificationCount = 0 }: HeaderProps) {
  return (
    <header className="sticky top-0 bg-background border-b border-border z-40 shadow-sm">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-foreground">Моя карта</h1>
          {userName && (
            <p className="text-xs text-muted-foreground" data-testid="text-user-name">
              {userName}
            </p>
          )}
        </div>
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            data-testid="button-notifications"
            onClick={() => console.log("Notifications clicked")}
          >
            <Bell className="w-5 h-5" />
          </Button>
          {notificationCount > 0 && (
            <Badge
              className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs bg-destructive text-destructive-foreground"
              data-testid="badge-notification-count"
            >
              {notificationCount > 9 ? "9+" : notificationCount}
            </Badge>
          )}
        </div>
      </div>
    </header>
  );
}
