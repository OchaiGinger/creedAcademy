
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/use-toast';

export function useEnrollment() {
  const { user, userRoles } = useAuth();
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const enrollStudent = async (courseId: string, studentId?: string) => {
    if (!user) {
      toast({
        title: 'Authentication required',
        description: 'Please sign in to enroll in courses.',
        variant: 'destructive',
      });
      return null;
    }

    setLoading(true);
    
    try {
      // If studentId is provided, check if the current user is the parent of the student
      if (studentId && userRoles.includes('parent')) {
        const { data: isParentOf } = await supabase.rpc('is_parent_of', {
          parent_id: user.id,
          student_id: studentId,
        });

        if (!isParentOf) {
          toast({
            title: 'Permission denied',
            description: 'You can only enroll your children.',
            variant: 'destructive',
          });
          return null;
        }
      }

      // If no studentId is provided and the user is a student, use their ID
      const effectiveStudentId = studentId || (userRoles.includes('student') ? user.id : null);

      if (!effectiveStudentId) {
        toast({
          title: 'Error',
          description: 'No valid student ID for enrollment.',
          variant: 'destructive',
        });
        return null;
      }

      // Check if the student is already enrolled
      const { data: existingEnrollment } = await supabase
        .from('enrollments')
        .select('id')
        .match({ student_id: effectiveStudentId, course_id: courseId })
        .single();

      if (existingEnrollment) {
        toast({
          title: 'Already enrolled',
          description: 'This student is already enrolled in this course.',
        });
        return existingEnrollment;
      }

      // Create the enrollment
      const { data: enrollment, error } = await supabase
        .from('enrollments')
        .insert({
          student_id: effectiveStudentId,
          course_id: courseId,
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      toast({
        title: 'Enrollment successful',
        description: 'Successfully enrolled in the course.',
      });

      return enrollment;
    } catch (error: any) {
      toast({
        title: 'Enrollment failed',
        description: error.message || 'An error occurred during enrollment.',
        variant: 'destructive',
      });
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Function to get student enrollments (for parents or students)
  const getEnrollments = async (studentId?: string) => {
    if (!user) return [];
    
    try {
      const effectiveStudentId = studentId || user.id;
      
      const { data, error } = await supabase
        .from('enrollments')
        .select(`
          id,
          enrolled_at,
          completed_at,
          courses:course_id (
            id,
            title,
            description,
            thumbnail_url,
            difficulty_level,
            age_range
          )
        `)
        .eq('student_id', effectiveStudentId);
        
      if (error) {
        throw error;
      }
      
      return data || [];
    } catch (error: any) {
      toast({
        title: 'Error fetching enrollments',
        description: error.message || 'Failed to load enrollments',
        variant: 'destructive',
      });
      return [];
    }
  };

  return {
    enrollStudent,
    getEnrollments,
    loading,
  };
}
