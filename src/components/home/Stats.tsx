
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  {
    value: "5,000+",
    label: "Students Trained"
  },
  {
    value: "95%",
    label: "Success Rate"
  },
  {
    value: "25+",
    label: "Expert Instructors"
  },
  {
    value: "10+",
    label: "Years Experience"
  }
];

const Stats = () => {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-none">
              <CardContent className="p-4 text-center">
                <h3 className="text-3xl md:text-4xl font-bold text-academy-primary mb-2">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
