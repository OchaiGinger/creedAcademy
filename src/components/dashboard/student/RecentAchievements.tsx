
import { Card } from "@/components/ui/card";
import { Award } from "lucide-react";

export const RecentAchievements = () => {
  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Recent Achievements</h3>
      <Card className="p-6">
        <ul className="space-y-4">
          <li className="pb-4 border-b border-gray-100">
            <div className="flex items-center">
              <span className="flex-shrink-0 h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 mr-3">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium">HTML Master</p>
                <p className="text-sm text-gray-500">Completed all HTML exercises with 95% accuracy</p>
                <p className="text-xs text-blue-600 mt-1">3 days ago</p>
              </div>
            </div>
          </li>
          <li className="pb-4 border-b border-gray-100">
            <div className="flex items-center">
              <span className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium">CSS Wizard</p>
                <p className="text-sm text-gray-500">Built 5 responsive layouts using CSS</p>
                <p className="text-xs text-blue-600 mt-1">1 week ago</p>
              </div>
            </div>
          </li>
          <li>
            <div className="flex items-center">
              <span className="flex-shrink-0 h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium">First Website</p>
                <p className="text-sm text-gray-500">Successfully deployed your first website</p>
                <p className="text-xs text-blue-600 mt-1">2 weeks ago</p>
              </div>
            </div>
          </li>
        </ul>
      </Card>
    </div>
  );
};

export default RecentAchievements;
