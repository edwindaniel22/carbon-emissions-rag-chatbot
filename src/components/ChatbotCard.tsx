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
            Switching to renewable energy reduces your Scope 2 emissions, which are related to purchased electricity. However, Scope 3 emissions come from indirect sources like supplier transport, purchased goods, and waste. If these areas haven't been optimized—such as through local sourcing, greener logistics, or supplier engagement—Scope 3 emissions can remain high despite clean energy use. I can help you identify the main contributors. Would you like a breakdown?
          </p>
        </div>
        
        <div className="relative">
          <Input
            placeholder="Why are my Scope 3 emissions still high even after switching to renewable energy?"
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
