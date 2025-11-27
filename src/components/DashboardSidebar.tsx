import { Building2, Truck, Plane, BarChart3, TrendingDown, Award, Gift, Settings, HelpCircle, LayoutDashboard, ClipboardList, Leaf, Bot, HardHat, Trash2, Droplets, Lightbulb } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import impactaLogo from "@/assets/impacta-logo.png";

const navigationItems = [
  {
    section: "RESUMEN",
    items: [
      { icon: LayoutDashboard, label: "Panel de Control", to: "/" },
      { icon: Bot, label: "Copiloto Regulatorio IA", to: "/esg-copilot" },
      { icon: ClipboardList, label: "Tareas", to: "/tasks" },
      { icon: Settings, label: "Configuración", to: "/settings" },
      { icon: HelpCircle, label: "Ayuda", to: "/help", badge: "8" },
    ],
  },
  {
    section: "DATOS",
    items: [
      { icon: Building2, label: "Edificios", to: "/edificios" },
      { icon: Truck, label: "Logística", to: "/logistics" },
      { icon: HardHat, label: "Obras Públicas", to: "/public-works" },
      { icon: Trash2, label: "Gestión de Residuos", to: "/waste-management" },
      { icon: Droplets, label: "Consumo de Agua", to: "/water-consumption" },
      { icon: Lightbulb, label: "Alumbrado Público", to: "/public-lighting" },
      { icon: Plane, label: "Viajes", to: "/trips" },
      { icon: BarChart3, label: "Métricas Personalizadas", to: "/metrics" },
    ],
  },
  {
    section: "ACCIÓN",
    items: [
      { icon: TrendingDown, label: "Reducción", to: "/reduction" },
      { icon: Award, label: "Certificaciones", to: "/certifications" },
      { icon: Gift, label: "Subvenciones", to: "/grants" },
    ],
  },
];

export function DashboardSidebar() {
  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center justify-center">
          <img src={impactaLogo} alt="Impacta" className="h-12 w-12" />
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
            <div className="text-xs text-muted-foreground">Sostenibilidad</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
