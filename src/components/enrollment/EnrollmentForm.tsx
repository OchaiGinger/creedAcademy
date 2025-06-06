
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";
import EnrollmentFormHeader from "@/components/enrollment/EnrollmentFormHeader";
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

const EnrollmentForm = () => {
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
        // If not logged in, redirect to registration with form info saved
        toast({
          title: "Authentication Required",
          description: "Please create an account or log in to complete your enrollment.",
        });
        
        // This would typically save form data to localStorage and redirect
        localStorage.setItem('pendingEnrollment', JSON.stringify(data));
        window.location.href = '/auth/register';
        return;
      }
      
      let studentId = user.uid; // Changed from user.id to user.uid
      
      // If parent is enrolling a child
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
    <section className="bg-white py-16">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-3xl mx-auto">
          <EnrollmentFormHeader />

          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-100">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <RegistrationTypeSelector control={form.control} />

                {/* Show child selection for parents */}
                {userRoles.includes('parent') && (
                  <StudentSelector control={form.control} />
                )}

                <ContactInfoFields control={form.control} />

                <ProgramSelector control={form.control} />

                <AdditionalInfoField control={form.control} />

                <Button 
                  type="submit" 
                  className="w-full btn-primary" 
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Enrollment Request"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnrollmentForm;
