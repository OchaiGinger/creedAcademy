
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import {
  User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { api } from '@/lib/api';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

type Profile = {
  id: string;
  first_name: string | null;
  last_name: string | null;
  avatar_url: string | null;
  bio?: string | null;
  date_of_birth?: string | null;
};

type UserRole = 'admin' | 'instructor' | 'parent' | 'student';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  userRoles: UserRole[];
  isLoading: boolean;
  signUp: (email: string, password: string, metadata: { first_name: string; last_name: string }) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

// Clerk auth temporarily disabled for minimal testing
export const useAuth = () => ({
  user: null,
  isLoaded: true,
  isSignedIn: false,
  profile: null,
  userRoles: [],
  signUp: async () => { },
  signIn: async () => { },
  signOut: async () => { },
  refreshProfile: async () => { },
});

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [userRoles, setUserRoles] = useState<UserRole[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Fetch user profile from your MongoDB backend
  const fetchProfile = async (userId: string) => {
    try {
      const response = await api.get(`/profile/${userId}`);
      setProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  // Fetch user roles from your MongoDB backend
  const fetchUserRoles = async (userId: string) => {
    try {
      const response = await api.get(`/user-roles/${userId}`);
      setUserRoles(response.data.roles || []);
    } catch (error) {
      console.error('Error fetching user roles:', error);
    }
  };

  // Initialize auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser) {
        // Get and store the auth token
        const token = await firebaseUser.getIdToken();
        localStorage.setItem('authToken', token);

        // Fetch user data
        fetchProfile(firebaseUser.uid);
        fetchUserRoles(firebaseUser.uid);
      } else {
        localStorage.removeItem('authToken');
        setProfile(null);
        setUserRoles([]);
      }

      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Sign up function
  const signUp = async (email: string, password: string, metadata: { first_name: string; last_name: string }) => {
    try {
      const { user: firebaseUser } = await createUserWithEmailAndPassword(auth, email, password);

      // Update Firebase profile
      await updateProfile(firebaseUser, {
        displayName: `${metadata.first_name} ${metadata.last_name}`
      });

      // Create profile in your MongoDB backend
      await api.post('/profile', {
        id: firebaseUser.uid,
        first_name: metadata.first_name,
        last_name: metadata.last_name,
        email: firebaseUser.email
      });

      toast({
        title: "Account created successfully",
        description: "Welcome to Creed Academy!",
      });

      navigate('/dashboard');
    } catch (error: any) {
      toast({
        title: "Sign up failed",
        description: error.message || "An error occurred during sign up.",
        variant: "destructive",
      });
    }
  };

  // Sign in function
  const signIn = async (email: string, password: string) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      toast({
        title: "Sign in successful",
        description: "Welcome back!",
      });

      navigate('/dashboard');
    } catch (error: any) {
      toast({
        title: "Sign in failed",
        description: error.message || "Invalid email or password.",
        variant: "destructive",
      });
    }
  };

  // Sign out function
  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
      localStorage.removeItem('authToken');

      toast({
        title: "Signed out",
        description: "You have been successfully signed out.",
      });

      navigate('/');
    } catch (error: any) {
      toast({
        title: "Sign out failed",
        description: error.message || "An error occurred during sign out.",
        variant: "destructive",
      });
    }
  };

  // Refresh profile data
  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.uid);
      await fetchUserRoles(user.uid);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        userRoles,
        isLoading,
        signUp,
        signIn,
        signOut,
        refreshProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
