import z from "zod";
export const logout_schema = {
    body: z.object({
        logoutoptions: z.enum(["all", "one"]),
    })
};
