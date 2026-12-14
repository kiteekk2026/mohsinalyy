import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import { z } from 'zod';
import bcrypt from 'bcrypt';
import { getUser } from '@/app/lib/data';

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = z
          .object({
            email: z.string().email(),
            password: z.string().min(6),
          })
          .safeParse(credentials);

        if (!parsedCredentials.success) return null;

        const { email, password } = parsedCredentials.data;

        // Demo login for the online presentation when no database is connected.
        // These are the public placeholder credentials from placeholder-data.ts.
        if (
          !process.env.POSTGRES_URL &&
          email === 'user@nextmail.com' &&
          password === '123456'
        ) {
          return {
            id: '410544b2-4001-4271-9855-fec4b6a6442a',
            name: 'Mohsin Ali (Demo)',
            email,
          };
        }

        let user;
        try {
          user = await getUser(email);
        } catch (error) {
          console.error('Failed to fetch user:', error);
          user = undefined;
        }

        if (!user) {
          // Database unreachable: still allow the public demo login.
          if (email === 'user@nextmail.com' && password === '123456') {
            return {
              id: '410544b2-4001-4271-9855-fec4b6a6442a',
              name: 'Mohsin Ali (Demo)',
              email,
            };
          }
          return null;
        }

        const passwordsMatch = await bcrypt
          .compare(password, user.password)
          .catch(() => false);

        if (passwordsMatch) return user;

        // Placeholder user has a plain-text demo password in placeholder-data.ts.
        if (email === 'user@nextmail.com' && password === user.password) {
          return user;
        }

        console.log('Invalid credentials');
        return null;
      },
    }),
  ],
});
