import { z } from "zod";

export const formSchema = z.object({
  username: z
    .string()
    .min(4, { message: "Username must be at least 2 characters!." })
    .max(50),
  email: z.email({ message: "Invalid email!." }),
  phone: z.string().min(8, { message: "Invalid phone!" }).max(15),
  location: z.string().min(2),
  role: z.enum(["admin", "user"]),
});

export type TformShema = z.infer<typeof formSchema>;

/* DATA_TABLE */

export type TPayment = {
  id: string;
  amount: number;
  username: string;
  email: string;
  status: "pending" | "processing" | "success" | "failed";
};
