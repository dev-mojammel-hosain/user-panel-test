import { cn } from './ui/utils';
import { Button } from './ui/button';
import { ActiveSection } from '../App';
import { 
  LayoutDashboard, 
  User, 
  Heart, 
  ShoppingBag, 
  GraduationCap,
  LogOut,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  activeSection: ActiveSection;
  onSectionChange: (section: ActiveSection) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

const menuItems = [
  {
    id: 'dashboard' as ActiveSection,
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    id: 'user-info' as ActiveSection,
    label: 'User Info',
    icon: User,
  },
  {
    id: 'saved' as ActiveSection,
    label: 'Saved',
    icon: Heart,
  },
  {
    id: 'orders' as ActiveSection,
    label: 'Orders',
    icon: ShoppingBag,
  },
  {
    id: 'tutorials' as ActiveSection,
    label: 'Tutorials',
    icon: GraduationCap,
  },
];

export function Sidebar({ activeSection, onSectionChange, collapsed, onToggleCollapse }: SidebarProps) {
  return (
    <div className={cn(
      "bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out flex flex-col",
      collapsed ? "w-16" : "w-70"
    )}>
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <h2 className="font-medium text-sidebar-foreground">User Portal</h2>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleCollapse}
            className="text-sidebar-foreground hover:bg-sidebar-accent"
          >
            {collapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => onSectionChange(item.id)}
                className={cn(
                  "w-full justify-start gap-3 transition-colors",
                  collapsed ? "px-2" : "px-3",
                  isActive 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90" 
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Button>
            );
          })}
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className={cn(
            "w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            collapsed ? "px-2" : "px-3"
          )}
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          {!collapsed && <span>Logout</span>}
        </Button>
      </div>
    </div>
  );
}