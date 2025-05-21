
import { Card } from "@/components/ui/card";

interface CourseItemProps {
  title: string;
  progress: number;
  lastAccessed: string;
  image: string;
}

export const CourseItem = ({ title, progress, lastAccessed, image }: CourseItemProps) => (
  <div className="py-4 first:pt-0 last:pb-0">
    <div className="flex items-center">
      <div className="flex-shrink-0 w-14 h-14 rounded overflow-hidden mr-4">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
        <h4 className="font-medium mb-1">{title}</h4>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:w-2/3 mt-1 mb-2 sm:mb-0">
            <div className="h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 rounded-full" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <div className="flex items-center justify-between sm:justify-end w-full sm:w-1/3">
            <span className="text-sm text-blue-600 font-medium mr-4 sm:mr-0">{progress}%</span>
            <span className="text-sm text-gray-500">Last: {lastAccessed}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default CourseItem;
