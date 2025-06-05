
import { useState, useEffect } from "react";
import { Control } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FormValues } from "./enrollmentFormSchema";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/lib/api";

interface StudentSelectorProps {
  control: Control<FormValues>;
}

const StudentSelector = ({ control }: StudentSelectorProps) => {
  const { user } = useAuth();
  const [childAccounts, setChildAccounts] = useState<{ id: string; name: string }[]>([]);

  // Fetch user's child accounts if they are a parent
  useEffect(() => {
    if (!user) return;
    
    const fetchChildAccounts = async () => {
      try {
        const { data } = await api.get(`/parent-children/${user.uid}`);
        
        if (data) {
          setChildAccounts(data);
        }
      } catch (error) {
        console.error('Error fetching child accounts:', error);
      }
    };
    
    fetchChildAccounts();
  }, [user]);

  if (childAccounts.length === 0) {
    return null;
  }

  return (
    <FormField
      control={control}
      name="studentId"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Enrolling For</FormLabel>
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select a child" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {childAccounts.map((child) => (
                <SelectItem key={child.id} value={child.id}>
                  {child.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default StudentSelector;
