import { z } from 'zod';

export const loginSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, 'شماره تلفن همراه خود را وارد کنید')
    .regex(/^09\d{9}$/, 'شماره تلفن همراه باید 11 رقم باشد و با 09 شروع شود')
    .length(11, 'شماره تلفن همراه باید 11 رقم باشد'),
});

export type LoginFormData = z.infer<typeof loginSchema>;