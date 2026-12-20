import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import { auth } from "./auth";
export const authClient = createAuthClient({
<<<<<<< HEAD
    baseURL: process.env.BASE_URL || "http://localhost:3000",
    plugins: [inferAdditionalFields<typeof auth>()],
});

export const { signIn, signUp, useSession } = createAuthClient();
=======
  baseURL: process.env.BASE_URL || "http://localhost:3000",
  plugins: [inferAdditionalFields<typeof auth>()],
});

export const { signIn, signUp, signOut, useSession } = createAuthClient();
>>>>>>> d0e05fb (subjects bangla english internatinal ict mock mental-ability added)
