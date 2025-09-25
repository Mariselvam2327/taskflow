import { NavLink, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  CheckSquare, 
  Users, 
  Calendar, 
  UserCheck, 
  Settings,
  ChevronLeft,
  Briefcase,
  Sliders
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  userRole: 'superadmin' | 'admin' | 'user';
}

const navigationItems = [
  { 
    name: "Dashboard", 
    href: "/dashboard", 
    icon: LayoutDashboard,
    roles: ['superadmin', 'admin', 'user']
  },
  { 
    name: "My Tasks", 
    href: "/tasks", 
    icon: CheckSquare,
    roles: ['superadmin', 'admin', 'user']
  },
  { 
    name: "Follow-Ups", 
    href: "/followups", 
    icon: UserCheck,
    roles: ['superadmin', 'admin', 'user']
  },
  { 
    name: "Calendar", 
    href: "/calendar", 
    icon: Calendar,
    roles: ['superadmin', 'admin', 'user']
  },
  { 
    name: "Users", 
    href: "/users", 
    icon: Users,
    roles: ['superadmin', 'admin']
  },
  { 
    name: "Settings", 
    href: "/settings", 
    icon: Settings,
    roles: ['superadmin', 'admin']
  },
  { 
    name: "Config", 
    href: "/config", 
    icon: Sliders,
    roles: ['superadmin', 'admin']
  },
];

export function Sidebar({ collapsed, onToggle, userRole }: SidebarProps) {
  const location = useLocation();

  const filteredItems = navigationItems.filter(item => 
    item.roles.includes(userRole)
  );

  return (
    <div className={cn(
      "bg-card border-r border-border min-h-screen flex flex-col transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-foreground">TaskFlow</h1>
              <p className="text-xs text-muted-foreground">Team Management</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="p-2"
        >
          <ChevronLeft className={cn(
            "w-4 h-4 transition-transform",
            collapsed && "rotate-180"
          )} />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
        {filteredItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive 
                  ? "bg-primary text-primary-foreground shadow-soft" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
                collapsed && "justify-center"
              )}
            >
              <item.icon className={cn("w-5 h-5", !collapsed && "mr-3")} />
              {!collapsed && <span>{item.name}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* User Role Badge */}
      {!collapsed && (
        <div className="p-4 border-t border-border">
          <div className="px-3 py-2 rounded-lg bg-muted">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {userRole}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}