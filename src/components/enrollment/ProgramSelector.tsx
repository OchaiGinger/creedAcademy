
import { useState, useEffect } from "react";
import { Control } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FormValues } from "./enrollmentFormSchema";
import { supabase } from "@/integrations/supabase/client";

interface ProgramSelectorProps {
  control: Control<FormValues>;
}

const ProgramSelector = ({ control }: ProgramSelectorProps) => {
  const [courses, setCourses] = useState<{ id: string; title: string }[]>([]);

  // Fetch available courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data, error } = await supabase
          .from('courses')
          .select('id, title')
          .eq('is_published', true)
          .order('title');
        
        if (error) throw error;
        
        if (data) {
          setCourses(data);
        }
      } catch (error) {
        console.error('Error fetching courses:', error);
      }
    };
    
    fetchCourses();
  }, []);

  return (
    <FormField
      control={control}
      name="program"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Interested Program</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select a program" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {courses.length > 0 ? (
                courses.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {course.title}
                  </SelectItem>
                ))
              ) : (
                <>
                  <SelectItem value="kids_coding">Kids Coding</SelectItem>
                  <SelectItem value="web_development">Web Development</SelectItem>
                  <SelectItem value="mobile_app">Mobile App Development</SelectItem>
                  <SelectItem value="data_science">Data Science</SelectItem>
                  <SelectItem value="game_development">Game Development</SelectItem>
                </>
              )}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default ProgramSelector;
