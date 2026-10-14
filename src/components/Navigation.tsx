import React from 'react';
import { 
  LayoutDashboard, 
  MapPin, 
  BarChart3, 
  ListFilter, 
  AlertTriangle, 
  Compass, 
  TrendingUp, 
  Calculator, 
  Cpu, 
  MessageSquare, 
  Database 
} from 'lucide-react';

export type ActiveTab = 
  | 'overview' 
  | 'map' 
  | 'vahan' 
  | 'directory' 
  | 'gaps' 
  | 'recommendations' 
  | 'forecast' 
  | 'budget' 
  | 'safety' 
  | 'feedback' 
  | 'sources';

interface NavigationProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  pendingFeedbackCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onTabChange,
  pendingFeedbackCount
}) => {
  const tabs = [
    { id: 'overview', label: 'National Overview', icon: LayoutDashboard },
    { id: 'map', label: 'Interactive EV Map', icon: MapPin, highlight: true },
    { id: 'vahan', label: 'VAHAN 4.0 Analytics', icon: BarChart3 },
    { id: 'directory', label: 'Station Directory', icon: ListFilter },
    { id: 'gaps', label: 'Gap & Highway Analysis', icon: AlertTriangle },
    { id: 'recommendations', label: 'Site Recommendations', icon: Compass },
    { id: 'forecast', label: 'Forecasting & Grid', icon: TrendingUp },
    { id: 'budget', label: 'Budget Calculator', icon: Calculator },
    { id: 'safety', label: 'IoT Safety Monitor', icon: Cpu },
    { id: 'feedback', label: 'Citizen Reports', icon: MessageSquare, badge: pendingFeedbackCount },
    { id: 'sources', label: 'Data Sources & Health', icon: Database }
  ] as const;

  return (
    <nav className="bg-[#1b365d] text-slate-100 shadow-md sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        <div className="flex items-center space-x-1 overflow-x-auto py-1 scrollbar-none">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id as ActiveTab)}
                className={`flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors rounded-t border-b-2 ${
                  isActive
                    ? 'bg-[#0f2444] text-white border-amber-400 shadow-inner'
                    : 'text-slate-200 hover:bg-[#254673] hover:text-white border-transparent'
                } ${'highlight' in tab && tab.highlight && !isActive ? 'text-amber-300 font-bold' : ''}`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'highlight' in tab && tab.highlight ? 'text-amber-300' : 'text-slate-300'}`} />
                <span>{tab.label}</span>
                {'badge' in tab && tab.badge !== undefined && tab.badge > 0 && (
                  <span className="ml-1 bg-amber-500 text-slate-900 text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
