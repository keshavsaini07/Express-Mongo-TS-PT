import z from "zod";

/**
 * INPUT DTO
 * Defines what frontend is allowed to send
 */
export const CreateUserDTO = z.object({
  email: z.email({
    message: "Invalid email address",
  }),
  name: z.string().min(2, {
    message: "Name must be at least 2 characters",
  }),
  password: z.string().min(8, {
    message: "Password must be at least 8 characters",
  }),
});

/**
 * Type inferred from DTO
 */
export type CreateUserDTOType = z.infer<typeof CreateUserDTO>;


// Output DTO

export const CreateUserResponseDTO = z.object({
  id: z.number(),
  email: z.string().email(),
  name: z.string(),
});

export type CreateUserResponseDTOType = z.infer<typeof CreateUserResponseDTO>;

// getUserById - DTO
export const UserIdParamDTO = z.object({
  id: z.coerce.number().int().positive(),
});

export type UserIdParamDTOType = z.infer<typeof UserIdParamDTO>;