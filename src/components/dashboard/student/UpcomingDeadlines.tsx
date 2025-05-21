
import { Card } from "@/components/ui/card";

export const UpcomingDeadlines = () => {
  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Upcoming Deadlines</h3>
      <Card className="p-6">
        <ul className="space-y-4">
          <li className="pb-4 border-b border-gray-100">
            <div className="flex justify-between">
              <div>
                <p className="font-medium">JavaScript Quiz</p>
                <p className="text-sm text-gray-500">Web Development Fundamentals</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-red-600">Due Tomorrow</p>
                <p className="text-sm text-gray-500">11:59 PM</p>
              </div>
            </div>
          </li>
          <li className="pb-4 border-b border-gray-100">
            <div className="flex justify-between">
              <div>
                <p className="font-medium">Portfolio Project</p>
                <p className="text-sm text-gray-500">JavaScript for Beginners</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-amber-600">Due in 3 days</p>
                <p className="text-sm text-gray-500">5:00 PM</p>
              </div>
            </div>
          </li>
          <li>
            <div className="flex justify-between">
              <div>
                <p className="font-medium">Final Assessment</p>
                <p className="text-sm text-gray-500">Web Development Fundamentals</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-blue-600">Due in 2 weeks</p>
                <p className="text-sm text-gray-500">11:59 PM</p>
              </div>
            </div>
          </li>
        </ul>
      </Card>
    </div>
  );
};

export default UpcomingDeadlines;
