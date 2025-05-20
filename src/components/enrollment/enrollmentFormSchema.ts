
import { z } from "zod";

export const formSchema = z.object({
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

export type FormValues = z.infer<typeof formSchema>;
