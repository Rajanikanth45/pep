import { z } from "zod";

export const createUserDTO = z.object({
    name: z.string().min(3, "Name must be at least 3 chars"),
    email: z.string().email("Invalid mail"),
});

export const updateUserDTO = z.object({
    name: z.string().min(3).optional(),
    email: z.string().email().optional(),
});



//this file defines the user dto