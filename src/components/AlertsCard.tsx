import { BarChart3, ArrowUpDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const alerts = [
  {
    status: "success",
    title: "Energy Consumption Intensity is within optimal range",
  },
  {
    status: "success",
    title: "Waste Recycling Rate meets circularity targets",
  },
  {
    status: "warning",
    title: "Scope 2 Emissions are approaching the annual threshold",
  },
  {
    status: "warning",
    title: "Water Usage per unit of production is slightly above recommended levels",
  },
  {
    status: "destructive",
    title: "Scope 3 Emissions from supplier transport exceed target by 35%",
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
          ALERTS
        </CardTitle>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 text-xs">
            <ArrowUpDown className="w-3 h-3 mr-1" />
            Sort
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
