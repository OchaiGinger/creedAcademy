
import { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface DashboardCardProps {
  title: string;
  value: string;
  description: string;
  icon: JSX.Element;
  trend: string;
  trendUp: boolean;
}

export const DashboardCard = ({ title, value, description, icon, trend, trendUp }: DashboardCardProps) => (
  <Card className="p-6">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-3xl font-bold mt-2">{value}</p>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
      </div>
      <div className="rounded-full bg-gray-50 p-2">{icon}</div>
    </div>
    <div className={`flex items-center mt-4 text-sm ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
      <span>{trend}</span>
    </div>
  </Card>
);

export default DashboardCard;
