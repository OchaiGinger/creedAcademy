
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts';

// Sample data for the radial chart
const progressData = [{ name: 'Progress', value: 85, fill: '#8884d8' }];

export const CurrentGoal = () => {
  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Current Goal</h3>
      <Card className="p-6 h-80 flex flex-col">
        <div className="text-center mb-4">
          <h4 className="font-medium text-lg mb-2">Web Development Path</h4>
          <p className="text-sm text-gray-500">85% Complete</p>
        </div>
        
        <div className="flex-1 flex items-center justify-center">
          <ResponsiveContainer width="100%" height={200}>
            <RadialBarChart 
              cx="50%" 
              cy="50%" 
              innerRadius="60%" 
              outerRadius="80%" 
              barSize={10} 
              data={progressData} 
              startAngle={90} 
              endAngle={-270}
            >
              <PolarAngleAxis
                type="number"
                domain={[0, 100]}
                angleAxisId={0}
                tick={false}
              />
              <RadialBar
                background
                dataKey="value"
                cornerRadius={10}
                fill="#8884d8"
              />
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="progress-label"
                fontSize="24"
                fontWeight="bold"
              >
                85%
              </text>
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4">
          <Button className="w-full">Continue Learning</Button>
        </div>
      </Card>
    </div>
  );
};

export default CurrentGoal;
