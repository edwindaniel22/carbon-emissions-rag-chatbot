import { BarChart3, ArrowUpDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const alerts = [
  {
    status: "success",
    title: "La Intensidad de Consumo de Energía está dentro del rango óptimo",
  },
  {
    status: "success",
    title: "La Tasa de Reciclaje de Residuos cumple con los objetivos de circularidad",
  },
  {
    status: "warning",
    title: "Las Emisiones de Alcance 2 se están acercando al umbral anual",
  },
  {
    status: "warning",
    title: "El Uso de Agua por unidad de producción está ligeramente por encima de los niveles recomendados",
  },
  {
    status: "destructive",
    title: "Las Emisiones de Alcance 3 del transporte de proveedores superan el objetivo en un 35%",
  },
];

const statusColors = {
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
};

export function AlertsCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <BarChart3 className="w-4 h-4" />
          ALERTAS
        </CardTitle>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 text-xs">
            <ArrowUpDown className="w-3 h-3 mr-1" />
            Ordenar
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <span className="text-lg">⋯</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {alerts.map((alert, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${statusColors[alert.status as keyof typeof statusColors]}`} />
              <p className="text-sm text-foreground flex-1">{alert.title}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
