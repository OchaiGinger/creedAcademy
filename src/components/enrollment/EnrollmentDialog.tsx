import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import RegistrationTypeSelector from "@/components/enrollment/RegistrationTypeSelector";
import StudentSelector from "@/components/enrollment/StudentSelector";
import ContactInfoFields from "@/components/enrollment/ContactInfoFields";
import ProgramSelector from "@/components/enrollment/ProgramSelector";
import AdditionalInfoField from "@/components/enrollment/AdditionalInfoField";
import { useEnrollment } from "@/hooks/useEnrollment";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema, type FormValues } from "@/components/enrollment/enrollmentFormSchema";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

interface EnrollmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const EnrollmentDialog = ({ open, onOpenChange }: EnrollmentDialogProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, userRoles } = useAuth();
  const { enrollStudent } = useEnrollment();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      registrationType: "individual",
      name: "",
      email: "",
      phone: "",
      program: "",
      message: "",
      studentId: "",
    },
  });

  async function onSubmit(data: FormValues) {
    setIsSubmitting(true);
    
    try {
      if (!user) {
        toast({
          title: "Authentication Required",
          description: "Please create an account or log in to complete your enrollment.",
        });
        
        localStorage.setItem('pendingEnrollment', JSON.stringify(data));
        window.location.href = '/auth/register';
        return;
      }
      
      let studentId = user.uid;
      
      if (userRoles.includes('parent') && data.studentId) {
        studentId = data.studentId;
      }
      
      const enrollment = await enrollStudent(data.program, studentId);
      
      if (enrollment) {
        toast({
          title: "Enrollment Request Received",
          description: "You have been successfully enrolled in the course!",
        });
        
        form.reset();
        onOpenChange(false);
      }
    } catch (error: any) {
      toast({
        title: "Enrollment Failed",
        description: error.message || "There was a problem with your enrollment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-center mb-2">Ready to Enroll?</DialogTitle>
          <p className="text-center text-muted-foreground">
            Fill out the form below to start your journey with Creed Academy
          </p>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <RegistrationTypeSelector control={form.control} />

            {userRoles.includes('parent') && (
              <StudentSelector control={form.control} />
            )}

            <ContactInfoFields control={form.control} />

            <ProgramSelector control={form.control} />

            <AdditionalInfoField control={form.control} />

            <Button 
              type="submit" 
              className="w-full" 
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Submit Enrollment Request"}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default EnrollmentDialog;
