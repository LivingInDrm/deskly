import { Logo } from '@/components/logo';
import { Icons } from '@/components/icons';

const TRUST = [
  'Every customer inquiry in one shared inbox',
  'Turn requests into tasks your team can track',
  'See how your week is going at a glance'
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className='grid min-h-svh lg:grid-cols-2'>
      {/* Brand / value panel */}
      <div className='bg-primary text-primary-foreground relative hidden flex-col justify-between overflow-hidden p-10 lg:flex'>
        <div
          className='pointer-events-none absolute inset-0 opacity-30'
          style={{
            background:
              'radial-gradient(60% 50% at 20% 10%, rgba(255,255,255,0.45), transparent 70%), radial-gradient(50% 40% at 90% 90%, rgba(255,255,255,0.25), transparent 70%)'
          }}
        />
        <div className='relative'>
          <Logo />
        </div>

        <div className='relative space-y-6'>
          <h2 className='max-w-md text-3xl font-semibold tracking-tight'>
            The calm command center for your small business.
          </h2>
          <ul className='space-y-3'>
            {TRUST.map((t) => (
              <li key={t} className='flex items-start gap-3'>
                <Icons.circleCheck className='mt-0.5 size-5 shrink-0' />
                <span className='text-primary-foreground/90 text-sm'>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className='text-primary-foreground/70 relative text-sm'>
          “Deskly replaced three spreadsheets and a sticky-note wall.”
          <span className='mt-1 block font-medium'>— Maya, bakery owner</span>
        </p>
      </div>

      {/* Form panel */}
      <div className='flex flex-col'>
        <div className='flex items-center justify-between p-6 lg:hidden'>
          <Logo />
        </div>
        <div className='flex flex-1 items-center justify-center px-6 py-12'>
          <div className='w-full max-w-sm'>{children}</div>
        </div>
      </div>
    </div>
  );
}
