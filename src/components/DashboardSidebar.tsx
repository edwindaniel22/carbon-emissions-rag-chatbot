import { Building2, Truck, Plane, BarChart3, TrendingDown, Award, Gift, Settings, HelpCircle, LayoutDashboard, ClipboardList, Leaf } from "lucide-react";
import { NavLink } from "@/components/NavLink";

const navigationItems = [
  {
    section: "OVERVIEW",
    items: [
      { icon: LayoutDashboard, label: "Dashboard", to: "/" },
      { icon: ClipboardList, label: "Tasks", to: "/tasks" },
      { icon: Settings, label: "Settings", to: "/settings" },
      { icon: HelpCircle, label: "Help", to: "/help", badge: "8" },
    ],
  },
  {
    section: "DATA",
    items: [
      { icon: Building2, label: "Buildings", to: "/buildings" },
      { icon: Truck, label: "Logistics", to: "/logistics" },
      { icon: Plane, label: "Trips", to: "/trips" },
      { icon: BarChart3, label: "Custom Metrics", to: "/metrics" },
    ],
  },
  {
    section: "ACTION",
    items: [
      { icon: TrendingDown, label: "Reduction", to: "/reduction" },
      { icon: Award, label: "Certifications", to: "/certifications" },
      { icon: Gift, label: "Grants", to: "/grants" },
    ],
  },
];

export function DashboardSidebar() {
  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <Leaf className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-semibold text-lg text-sidebar-primary">Impacta</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-6">
        {navigationItems.map((section) => (
          <div key={section.section}>
            <h3 className="text-xs font-semibold text-muted-foreground mb-2 px-2">
              {section.section}
            </h3>
            <div className="space-y-1">
              {section.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="flex items-center gap-3 px-2 py-2 rounded-md text-sm text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
                  activeClassName="bg-sidebar-accent font-medium"
                >
                  <item.icon className="w-4 h-4" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="text-xs text-muted-foreground">{item.badge}</span>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 p-2">
          <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
            <Leaf className="w-4 h-4 text-accent-foreground" />
          </div>
          <div className="flex-1">
            <div className="text-xs font-medium text-sidebar-foreground">GAEL</div>
            <div className="text-xs text-muted-foreground">Sustainability</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
