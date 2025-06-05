
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api';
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
        const { data: isParentOf } = await api.get(`/parent-student-check/${user.uid}/${studentId}`);

        if (!isParentOf.isParent) {
          toast({
            title: 'Permission denied',
            description: 'You can only enroll your children.',
            variant: 'destructive',
          });
          return null;
        }
      }

      // If no studentId is provided and the user is a student, use their ID
      const effectiveStudentId = studentId || (userRoles.includes('student') ? user.uid : null);

      if (!effectiveStudentId) {
        toast({
          title: 'Error',
          description: 'No valid student ID for enrollment.',
          variant: 'destructive',
        });
        return null;
      }

      // Check if the student is already enrolled
      const { data: existingEnrollment } = await api.get(`/enrollments/check/${effectiveStudentId}/${courseId}`);

      if (existingEnrollment.exists) {
        toast({
          title: 'Already enrolled',
          description: 'This student is already enrolled in this course.',
        });
        return existingEnrollment.enrollment;
      }

      // Create the enrollment
      const { data: enrollment } = await api.post('/enrollments', {
        student_id: effectiveStudentId,
        course_id: courseId,
      });

      toast({
        title: 'Enrollment successful',
        description: 'Successfully enrolled in the course.',
      });

      return enrollment;
    } catch (error: any) {
      toast({
        title: 'Enrollment failed',
        description: error.response?.data?.message || 'An error occurred during enrollment.',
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
      const effectiveStudentId = studentId || user.uid;
      
      const { data } = await api.get(`/enrollments/${effectiveStudentId}`);
      
      return data || [];
    } catch (error: any) {
      toast({
        title: 'Error fetching enrollments',
        description: error.response?.data?.message || 'Failed to load enrollments',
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
