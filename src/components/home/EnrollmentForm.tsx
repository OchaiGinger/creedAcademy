
import { useState, useEffect } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { User, Users } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const formSchema = z.object({
  registrationType: z.enum(["individual", "school"], {
    required_error: "Please select a registration type.",
  }),
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  program: z.string().min(1, { message: "Please select a program." }),
  message: z.string().optional(),
  studentId: z.string().optional(), // For parents selecting a child
});

type FormValues = z.infer<typeof formSchema>;

const EnrollmentForm = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user, userRoles } = useAuth();
  const [childAccounts, setChildAccounts] = useState<{ id: string; name: string }[]>([]);
  const [courses, setCourses] = useState<{ id: string; title: string }[]>([]);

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

  // Fetch user's child accounts if they are a parent
  useEffect(() => {
    if (user && userRoles.includes('parent')) {
      const fetchChildAccounts = async () => {
        try {
          // Updated query to explicitly specify the student profile columns
          const { data, error } = await supabase
            .from('parent_student_relationships')
            .select(`
              student_id,
              students:profiles!parent_student_relationships_student_id_fkey (
                id,
                first_name,
                last_name
              )
            `)
            .eq('parent_id', user.id);
          
          if (error) throw error;
          
          if (data) {
            const children = data.map(item => ({
              id: item.student_id,
              name: `${item.students.first_name} ${item.students.last_name}`,
            }));
            
            setChildAccounts(children);
          }
        } catch (error) {
          console.error('Error fetching child accounts:', error);
        }
      };
      
      fetchChildAccounts();
    }
  }, [user, userRoles]);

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
      
      let studentId = user.id;
      
      // If parent is enrolling a child
      if (userRoles.includes('parent') && data.studentId) {
        studentId = data.studentId;
      }
      
      // Create enrollment
      const { error } = await supabase
        .from('enrollments')
        .insert({
          student_id: studentId,
          course_id: data.program,
        });
      
      if (error) throw error;
      
      toast({
        title: "Enrollment Request Received",
        description: "You have been successfully enrolled in the course!",
      });
      
      form.reset();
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
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to <span className="gradient-text">Enroll?</span></h2>
            <p className="text-lg text-gray-600">
              Fill out the form below and our admissions team will contact you with the next steps.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-100">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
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

                {/* Show child selection for parents */}
                {userRoles.includes('parent') && childAccounts.length > 0 && (
                  <FormField
                    control={form.control}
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
                )}

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your full name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input type="email" placeholder="your@email.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your phone number" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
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

                <FormField
                  control={form.control}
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
