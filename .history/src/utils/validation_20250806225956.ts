import { z } from 'zod';

export const loginSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, 'شماره تلفن همراه خود را وارد کنید')
    .regex(/^09\d{9}$/, 'Phone number must be 11 digits and start with 09')
    .length(11, 'Phone number must be exactly 11 digits'),
});

export type LoginFormData = z.infer<typeof loginSchema>;