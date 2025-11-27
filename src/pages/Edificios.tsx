import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, TrendingUp, Droplets, Trash2, Truck } from "lucide-react";

const monthlyData = [
  { month: "Ene", scope1: 40, scope2: 65, scope3: 45 },
  { month: "Feb", scope1: 35, scope2: 70, scope3: 42 },
  { month: "Mar", scope1: 38, scope2: 68, scope3: 48 },
  { month: "Abr", scope1: 32, scope2: 60, scope3: 40 },
  { month: "May", scope1: 30, scope2: 58, scope3: 38 },
  { month: "Jun", scope1: 28, scope2: 55, scope3: 42 },
  { month: "Jul", scope1: 30, scope2: 60, scope3: 45 },
  { month: "Ago", scope1: 32, scope2: 62, scope3: 43 },
  { month: "Sep", scope1: 35, scope2: 65, scope3: 48 },
  { month: "Oct", scope1: 38, scope2: 68, scope3: 50 },
  { month: "Nov", scope1: 42, scope2: 72, scope3: 52 },
  { month: "Dic", scope1: 45, scope2: 75, scope3: 55 },
];

const consumptionData = [
  {
    id: 1,
    type: "Electricidad",
    concept: "TOTALENERGIES MERCADO ESPAÑA",
    building: "Sede Central",
    startDate: "11/10/2024",
    endDate: "14/12/2024",
    consumption: "565,65 kWh",
    emissions: "139,72 kg CO2e",
    status: "normal"
  },
  {
    id: 2,
    type: "Residuos",
    concept: "Madera / R12 Intercambio",
    building: "Centro Logístico",
    startDate: "01/12/2024",
    endDate: "31/12/2024",
    consumption: "5,58 t",
    emissions: "0 emisiones",
    status: "success"
  },
  {
    id: 3,
    type: "Agua",
    concept: "Consumo municipal",
    building: "Sede Central",
    startDate: "01/11/2024",
    endDate: "30/11/2024",
    consumption: "1.250 m³",
    emissions: "45,32 kg CO2e",
    status: "warning"
  },
  {
    id: 4,
    type: "Combustión",
    concept: "Gas Natural",
    building: "Almacén Norte",
    startDate: "01/09/2024",
    endDate: "30/09/2024",
    consumption: "1,32 t",
    emissions: "1.536,99 kg CO2e",
    status: "normal"
  },
];

const alerts = [
  { icon: Droplets, label: "Consumo de agua +15% vs mes anterior", status: "warning" },
  { icon: Trash2, label: "Gestión de residuos óptima", status: "success" },
  { icon: Truck, label: "Emisiones transporte superan objetivo", status: "error" },
];

const metrics = [
  { label: "Todos", value: "13", unit: "consumos", color: "bg-chart-1" },
  { label: "Electricidad", value: "4", unit: "consumos", color: "bg-chart-2" },
  { label: "Energía Generada", value: "1", unit: "consumos", color: "bg-chart-3" },
  { label: "Combustión", value: "1", unit: "consumos", color: "bg-chart-4" },
  { label: "Recarga gas", value: "1", unit: "consumos", color: "bg-chart-5" },
  { label: "Agua", value: "1", unit: "consumos", color: "bg-primary" },
  { label: "Residuos", value: "5", unit: "consumos", color: "bg-muted" },
];

export default function Edificios() {
  const [selectedYear, setSelectedYear] = useState("2024");

  return (
    <div className="flex min-h-screen w-full bg-background">
      <DashboardSidebar />
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        <main className="flex-1 p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Edificios</h1>
              <p className="text-muted-foreground mt-1">
                Contabilidad Automatizada de Carbono para Edificios Municipales
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Acciones</Button>
              <Button>Añadir consumo</Button>
            </div>
          </div>

          {/* Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Alertas Accionables
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {alerts.map((alert, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border ${
                      alert.status === "error"
                        ? "border-destructive bg-destructive/10"
                        : alert.status === "warning"
                        ? "border-yellow-500 bg-yellow-500/10"
                        : "border-green-500 bg-green-500/10"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <alert.icon
                        className={`h-5 w-5 ${
                          alert.status === "error"
                            ? "text-destructive"
                            : alert.status === "warning"
                            ? "text-yellow-600"
                            : "text-green-600"
                        }`}
                      />
                      <span className="text-sm font-medium">{alert.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Metrics Overview */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex gap-4 overflow-x-auto pb-2">
                {metrics.map((metric, index) => (
                  <div key={index} className="flex items-center gap-3 min-w-fit">
                    <div className={`w-3 h-3 rounded-full ${metric.color}`} />
                    <div>
                      <div className="text-2xl font-bold">{metric.value}</div>
                      <div className="text-xs text-muted-foreground">
                        {metric.label} <span className="text-muted-foreground/60">{metric.unit}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Emissions Chart - Scope 1, 2, 3 */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Análisis de Emisiones de Carbono - Alcances 1, 2 y 3
                </CardTitle>
                <div className="flex gap-2">
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="border border-border rounded-md px-3 py-1 text-sm bg-background"
                  >
                    <option>2024</option>
                    <option>2023</option>
                    <option>2022</option>
                  </select>
                  <Button variant="outline" size="sm">
                    Filtrar
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="0" stroke="hsl(var(--border))" vertical={false} />
                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "6px",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="scope1" stackId="a" fill="hsl(var(--chart-2))" name="Alcance 1 - Combustión directa" />
                    <Bar dataKey="scope2" stackId="a" fill="hsl(var(--chart-4))" name="Alcance 2 - Electricidad" />
                    <Bar dataKey="scope3" stackId="a" fill="hsl(var(--chart-5))" name="Alcance 3 - Cadena de valor" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Alineado con normativas españolas y de la UE:</strong> Ley 7/2021, CSRD, Taxonomía de la UE, Estándares GRI
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Consumption Details Table */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Consumos - {consumptionData.length}</CardTitle>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Buscar
                  </Button>
                  <Button variant="outline" size="sm">
                    Alertas
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Concepto</TableHead>
                    <TableHead>Edificio</TableHead>
                    <TableHead>Fecha de inicio</TableHead>
                    <TableHead>Fecha de fin</TableHead>
                    <TableHead>Consumo</TableHead>
                    <TableHead>Emisiones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {consumptionData.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell>
                        <Badge variant="outline">{row.type}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{row.concept}</TableCell>
                      <TableCell>{row.building}</TableCell>
                      <TableCell>{row.startDate}</TableCell>
                      <TableCell>{row.endDate}</TableCell>
                      <TableCell className="font-medium">{row.consumption}</TableCell>
                      <TableCell>
                        {row.status === "success" ? (
                          <Badge variant="outline" className="border-green-500 text-green-600">
                            {row.emissions}
                          </Badge>
                        ) : (
                          <span>{row.emissions}</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
