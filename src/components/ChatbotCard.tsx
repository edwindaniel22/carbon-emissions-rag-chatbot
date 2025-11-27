import { BarChart3, Mic, Sparkles, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ChatbotCard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <BarChart3 className="w-4 h-4" />
          CHATBOT
        </CardTitle>
        <Button variant="ghost" size="icon" className="h-6 w-6">
          <span className="text-lg">⋯</span>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm leading-relaxed text-foreground">
          <p className="mb-3">
            Cambiar a energía renovable reduce tus emisiones de Alcance 2, que están relacionadas con la electricidad comprada. Sin embargo, las emisiones de Alcance 3 provienen de fuentes indirectas como el transporte de proveedores, bienes comprados y residuos. Si estas áreas no han sido optimizadas—como mediante abastecimiento local, logística más verde o compromiso con proveedores—las emisiones de Alcance 3 pueden permanecer altas a pesar del uso de energía limpia. Puedo ayudarte a identificar los principales contribuyentes. ¿Te gustaría un desglose?
          </p>
        </div>
        
        <div className="relative">
          <Input
            placeholder="¿Por qué mis emisiones de Alcance 3 siguen siendo altas incluso después de cambiar a energía renovable?"
            className="pr-20"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Plus className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Sparkles className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
              <Mic className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
