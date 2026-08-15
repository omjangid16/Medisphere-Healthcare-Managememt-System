import { z } from 'zod';

// Login Validation Schema
export const loginSchema = z.object({
  email: z.string()
    .min(1, { message: "Email is required" })
    .email({ message: "Invalid email format" }),
  password: z.string()
    .min(1, { message: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters" })
});

// Step 1: Personal Info Schema
export const personalInfoSchema = z.object({
  name: z.string().min(2, { message: "Full Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email format" }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits" }),
  dob: z.string().min(1, { message: "Date of Birth is required" }),
  gender: z.string().min(1, { message: "Gender is required" }),
});

// Step 2: Medical Info Schema
export const medicalInfoSchema = z.object({
  bloodGroup: z.string().min(1, { message: "Blood Group is required" }),
  allergies: z.string().optional(),
  existingConditions: z.string().optional(),
  emergencyContact: z.string().min(8, { message: "Provide emergency contact details (Name & Phone)" }),
});

// Step 3: Security & Credentials Schema
export const securitySchema = z.object({
  password: z.string()
    .min(6, { message: "Password must be at least 6 characters" })
    .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter" })
    .regex(/[a-z]/, { message: "Password must contain at least one lowercase letter" })
    .regex(/[0-9]/, { message: "Password must contain at least one number" })
    .regex(/[^A-Za-z0-9]/, { message: "Password must contain at least one special character" }),
  confirmPassword: z.string().min(6, { message: "Confirm password is required" }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

// Password strength calculation helper
export const checkPasswordStrength = (password) => {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  
  // Normalise to 0-4
  if (score <= 2) return 1; // Weak
  if (score <= 4) return 2; // Fair
  if (score === 5) return 3; // Good
  return 4; // Strong
};
