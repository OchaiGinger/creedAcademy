
import { Control } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { FormValues } from "./enrollmentFormSchema";

interface AdditionalInfoFieldProps {
  control: Control<FormValues>;
}

const AdditionalInfoField = ({ control }: AdditionalInfoFieldProps) => {
  return (
    <FormField
      control={control}
      name="message"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Additional Information</FormLabel>
          <FormControl>
            <Textarea 
              placeholder="Tell us more about your learning goals or any questions you have" 
              {...field} 
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default AdditionalInfoField;
