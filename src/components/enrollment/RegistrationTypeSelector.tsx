
import { Control } from "react-hook-form";
import { User, Users } from "lucide-react";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { FormValues } from "./enrollmentFormSchema";

interface RegistrationTypeSelectorProps {
  control: Control<FormValues>;
}

const RegistrationTypeSelector = ({ control }: RegistrationTypeSelectorProps) => {
  return (
    <FormField
      control={control}
      name="registrationType"
      render={({ field }) => (
        <FormItem className="space-y-3">
          <FormLabel>Registration Type</FormLabel>
          <FormControl>
            <RadioGroup
              onValueChange={field.onChange}
              defaultValue={field.value}
              className="flex flex-col space-y-1 sm:flex-row sm:space-y-0 sm:space-x-6"
            >
              <div className="flex items-center space-x-2 rounded-lg border p-3 cursor-pointer hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="individual" id="individual" />
                <User className="h-4 w-4 text-primary mr-1" />
                <label htmlFor="individual" className="font-medium cursor-pointer">Individual</label>
              </div>
              <div className="flex items-center space-x-2 rounded-lg border p-3 cursor-pointer hover:bg-muted/50 transition-colors">
                <RadioGroupItem value="school" id="school" />
                <Users className="h-4 w-4 text-primary mr-1" />
                <label htmlFor="school" className="font-medium cursor-pointer">School</label>
              </div>
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default RegistrationTypeSelector;
