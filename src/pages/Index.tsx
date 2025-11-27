import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { EmissionsChart } from "@/components/EmissionsChart";
import { ChatbotCard } from "@/components/ChatbotCard";
import { AlertsCard } from "@/components/AlertsCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Filter, Download, BarChart3, ArrowUpDown } from "lucide-react";
import { useTranslation } from "react-i18next";

const Index = () => {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen w-full bg-background">
      <DashboardSidebar />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        
        <main className="flex-1 p-6 space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-foreground">{t('dashboard')}</h1>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="h-9">
                <Filter className="w-4 h-4 mr-2" />
                {t('filter')}
              </Button>
              <Button variant="outline" size="sm" className="h-9">
                <Download className="w-4 h-4 mr-2" />
                {t('export')}
              </Button>
            </div>
          </div>

          {/* Chart Section */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                {t('carbonAnalysis')}
              </CardTitle>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="h-8 text-xs">
                  <Filter className="w-3 h-3 mr-1" />
                  {t('filter')}
                </Button>
                <Button variant="ghost" size="sm" className="h-8 text-xs">
                  <ArrowUpDown className="w-3 h-3 mr-1" />
                  {t('sort')}
                </Button>
                <Button variant="ghost" size="icon" className="h-6 w-6">
                  <span className="text-lg">⋯</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <EmissionsChart />
            </CardContent>
          </Card>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ChatbotCard />
            <AlertsCard />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
