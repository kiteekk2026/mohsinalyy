import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  // Set a real AUTH_SECRET in Vercel for production.
  // The fallback only keeps the presentation demo online if it is missing.
  secret:
    process.env.AUTH_SECRET ||
    'demo-only-secret-change-me-in-vercel-env-1234567890',
  trustHost: true,

  pages: {
    signIn: '/login',
  },

  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard');

      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false;
      }

      if (isLoggedIn) {
        return Response.redirect(new URL('/dashboard', nextUrl));
      }

      return true;
    },
  },

  providers: [],
} satisfies NextAuthConfig;
