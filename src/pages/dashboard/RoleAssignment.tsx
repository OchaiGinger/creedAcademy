
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/components/ui/use-toast";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Shield, CheckCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { Card } from "@/components/ui/card";

const formSchema = z.object({
  userId: z.string().optional(),
  role: z.enum(["admin", "instructor", "parent", "student"]),
});

const RoleAssignment = () => {
  const { user, userRoles } = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userId: "",
      role: "admin",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setSuccess(false);
    
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session?.access_token) {
        throw new Error("Not authenticated");
      }

      const response = await fetch("https://jjbfjgrokxsteojhjihn.supabase.co/functions/v1/assign-role", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          role: values.role,
          targetUserId: values.userId || undefined,  // If empty, assign to current user
        }),
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Failed to assign role");
      }

      setSuccess(true);
      toast({
        title: "Role assigned successfully",
        description: values.userId 
          ? `Role ${values.role} assigned to user ${values.userId.slice(0, 8)}...`
          : `Role ${values.role} assigned to your account`,
      });
    } catch (error: any) {
      console.error("Error assigning role:", error);
      toast({
        title: "Failed to assign role",
        description: error.message || "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Check if user has admin role
  const isAdmin = userRoles.includes("admin");

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight">Role Assignment</h1>
          <p className="text-muted-foreground">Assign roles to users or yourself</p>
        </div>

        <Card className="p-6">
          {!isAdmin ? (
            <div className="flex flex-col items-center justify-center p-6 text-center">
              <Shield className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">Admin Access Required</h3>
              <p className="text-muted-foreground mb-4">
                You need admin privileges to access this page. If you're trying to become an admin,
                you can assign the admin role to your own account below.
              </p>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="w-full max-w-md space-y-6">
                  <FormField
                    control={form.control}
                    name="role"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Role to Assign</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          disabled={isLoading}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select a role" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="instructor">Instructor</SelectItem>
                            <SelectItem value="parent">Parent</SelectItem>
                            <SelectItem value="student">Student</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          Select the role you want to assign to yourself
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {success && (
                    <div className="flex items-center p-3 text-sm rounded-md bg-green-100 text-green-800">
                      <CheckCircle className="h-5 w-5 mr-2" />
                      Role assigned successfully! Please refresh the page.
                    </div>
                  )}

                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Assigning..." : "Assign Role to Myself"}
                  </Button>
                </form>
              </Form>
            </div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="userId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>User ID (optional)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter user ID or leave blank for yourself"
                          {...field}
                          disabled={isLoading}
                        />
                      </FormControl>
                      <FormDescription>
                        Leave blank to assign the role to your account, or enter another user's ID
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Role to Assign</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        disabled={isLoading}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a role" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="instructor">Instructor</SelectItem>
                          <SelectItem value="parent">Parent</SelectItem>
                          <SelectItem value="student">Student</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Select the role you want to assign to the user
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {success && (
                  <div className="flex items-center p-3 text-sm rounded-md bg-green-100 text-green-800">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Role assigned successfully!
                  </div>
                )}

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Assigning..." : "Assign Role"}
                </Button>
              </form>
            </Form>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default RoleAssignment;
