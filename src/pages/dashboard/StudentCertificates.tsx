
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "@/contexts/AuthContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { Award } from "lucide-react";

type FormValues = {
  courseTitle: string;
  projectLink: string;
  description: string;
  file: FileList;
};

const StudentCertificates = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedCertificates, setSubmittedCertificates] = useState<any[]>([]);
  const [availableCertificates, setAvailableCertificates] = useState<any[]>([]);

  const form = useForm<FormValues>({
    defaultValues: {
      courseTitle: "",
      projectLink: "",
      description: "",
    },
  });

  const onSubmit = (data: FormValues) => {
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedCertificates([
        ...submittedCertificates,
        {
          id: Date.now().toString(),
          courseTitle: data.courseTitle,
          status: "Pending",
          submittedAt: new Date().toISOString(),
        },
      ]);
      
      form.reset();
      
      toast({
        title: "Application submitted!",
        description: "Your certificate application has been received and is pending review.",
      });
    }, 1500);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-6">My Certificates</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {availableCertificates.length > 0 ? (
            availableCertificates.map((cert) => (
              <Card 
                key={cert.id} 
                className="p-6 flex flex-col items-center text-center border-2 border-green-100"
              >
                <div className="mb-4 p-3 bg-green-100 rounded-full">
                  <Award className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-lg font-medium">{cert.courseTitle}</h3>
                <p className="text-sm text-gray-500 mb-4">Issued on {new Date(cert.issuedAt).toLocaleDateString()}</p>
                <Button>Download Certificate</Button>
              </Card>
            ))
          ) : (
            <Card className="p-6 col-span-1 md:col-span-2">
              <div className="text-center py-8">
                <div className="mb-4 mx-auto p-3 w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                  <Award className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium">No Certificates Yet</h3>
                <p className="text-gray-500 mt-2">
                  Your certificates will appear here once your course assessments are approved.
                </p>
              </div>
            </Card>
          )}
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4">Pending Applications</h3>
          {submittedCertificates.length > 0 ? (
            <Card>
              <div className="divide-y divide-gray-100">
                {submittedCertificates.map((application) => (
                  <div key={application.id} className="p-4 flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">{application.courseTitle}</h4>
                      <p className="text-sm text-gray-500">
                        Submitted {new Date(application.submittedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                      {application.status}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ) : (
            <Card className="p-6">
              <p className="text-center text-gray-500">No pending certificate applications</p>
            </Card>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Apply for a Certificate</h3>
        <Card className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="courseTitle"
                rules={{ required: "Course title is required" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Course Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter the course title" {...field} />
                    </FormControl>
                    <FormDescription>
                      Enter the title of the course you completed
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="projectLink"
                rules={{ required: "Project link is required" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Link</FormLabel>
                    <FormControl>
                      <Input placeholder="https://your-project-url.com" {...field} />
                    </FormControl>
                    <FormDescription>
                      Provide a link to your completed project (GitHub, CodePen, etc.)
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                rules={{ required: "Description is required" }}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Description</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Briefly describe your project and what you learned" 
                        className="min-h-[120px]" 
                        {...field} 
                      />
                    </FormControl>
                    <FormDescription>
                      Explain what you built and how it demonstrates your learning
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="file"
                rules={{ required: "Please upload your project files" }}
                render={({ field: { value, onChange, ...fieldProps } }) => (
                  <FormItem>
                    <FormLabel>Upload Project Files (Optional)</FormLabel>
                    <FormControl>
                      <Input
                        type="file"
                        {...fieldProps}
                        onChange={(e) => {
                          onChange(e.target.files);
                        }}
                      />
                    </FormControl>
                    <FormDescription>
                      Upload screenshots or additional files related to your project
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </Button>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
};

export default StudentCertificates;
