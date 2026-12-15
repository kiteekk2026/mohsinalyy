import AcmeLogo from '@/app/ui/acme-logo';
import LoginForm from '@/app/ui/login-form';
import { Suspense } from 'react';

// Read the GitHub OAuth configuration at request time so the button
// appears as soon as the env vars are set (and stays hidden, with the
// demo login working, until then).
export const dynamic = 'force-dynamic';

export default function LoginPage() {
  const githubLoginEnabled = Boolean(
    (process.env.AUTH_GITHUB_ID ?? process.env.GITHUB_ID) &&
      (process.env.AUTH_GITHUB_SECRET ?? process.env.GITHUB_SECRET),
  );

  return (
    <main className="flex items-center justify-center md:h-screen">
      <div className="relative mx-auto flex w-full max-w-[400px] flex-col space-y-2.5 p-4 md:-mt-32">
        <div className="flex h-20 w-full items-end rounded-lg bg-blue-500 p-3 md:h-36">
          <div className="w-32 text-white md:w-36">
            <AcmeLogo />
          </div>
        </div>
        <Suspense>
          <LoginForm githubLoginEnabled={githubLoginEnabled} />
        </Suspense>
      </div>
    </main>
  );
}
