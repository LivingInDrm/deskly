'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';

type Plan = {
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  tagline: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

const PLANS: Plan[] = [
  {
    name: 'Starter',
    priceMonthly: 0,
    priceAnnual: 0,
    tagline: 'For solo owners getting organized.',
    features: ['Up to 100 inquiries / month', '1 seat', 'Task board', 'Email support'],
    cta: 'Start free'
  },
  {
    name: 'Pro',
    priceMonthly: 29,
    priceAnnual: 24,
    tagline: 'For growing teams that live in their inbox.',
    features: [
      'Unlimited inquiries',
      'Up to 5 seats',
      'Weekly performance reports',
      'Custom statuses & priorities',
      'Priority support'
    ],
    cta: 'Upgrade to Pro',
    highlighted: true
  },
  {
    name: 'Business',
    priceMonthly: 79,
    priceAnnual: 65,
    tagline: 'For established shops with serious volume.',
    features: [
      'Everything in Pro',
      'Unlimited seats',
      'Advanced analytics',
      'Audit log & exports',
      'SLA + phone support'
    ],
    cta: 'Contact sales'
  }
];

export function PricingPlans() {
  const [annual, setAnnual] = useState(true);

  return (
    <div className='flex flex-col items-center'>
      <div className='flex flex-col items-center gap-4 text-center'>
        <h1 className='text-3xl font-bold tracking-tight'>Plans that grow with your desk</h1>
        <p className='text-muted-foreground max-w-xl'>
          Start free, upgrade when your inbox does. No card required to try Deskly, and you can
          change plans anytime.
        </p>
        <div className='bg-muted inline-flex items-center gap-1 rounded-full p-1'>
          <button
            type='button'
            onClick={() => setAnnual(false)}
            className={cn(
              'rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
              !annual ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground'
            )}
          >
            Monthly
          </button>
          <button
            type='button'
            onClick={() => setAnnual(true)}
            className={cn(
              'flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
              annual ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground'
            )}
          >
            Annual
            <Badge variant='secondary' className='rounded-full px-1.5 py-0 text-[10px]'>
              Save 20%
            </Badge>
          </button>
        </div>
      </div>

      <div className='mt-10 grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-3'>
        {PLANS.map((plan) => {
          const price = annual ? plan.priceAnnual : plan.priceMonthly;
          return (
            <Card
              key={plan.name}
              className={cn(
                'relative flex flex-col',
                plan.highlighted && 'border-primary ring-primary/30 shadow-lg ring-1'
              )}
            >
              {plan.highlighted && (
                <Badge className='absolute -top-3 left-1/2 -translate-x-1/2 gap-1'>
                  <Icons.sparkles className='size-3' /> Most popular
                </Badge>
              )}
              <CardHeader>
                <div className='flex flex-col gap-1'>
                  <span className='text-lg font-semibold'>{plan.name}</span>
                  <span className='text-muted-foreground text-sm'>{plan.tagline}</span>
                </div>
                <div className='mt-4 flex items-baseline gap-1'>
                  <span className='text-4xl font-bold tracking-tight'>${price}</span>
                  <span className='text-muted-foreground text-sm'>/mo</span>
                </div>
                <span className='text-muted-foreground h-4 text-xs'>
                  {annual && price > 0 ? 'billed annually' : annual && price === 0 ? 'free forever' : ''}
                </span>
              </CardHeader>
              <CardContent className='flex-1'>
                <ul className='flex flex-col gap-3'>
                  {plan.features.map((f) => (
                    <li key={f} className='flex items-start gap-2 text-sm'>
                      <Icons.circleCheck className='text-primary mt-0.5 size-4 shrink-0' />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  variant={plan.highlighted ? 'default' : 'outline'}
                  className='w-full'
                  onClick={() =>
                    toast.success(`You're on the ${plan.name} plan`, {
                      description: 'Billing is not enabled in this demo.'
                    })
                  }
                >
                  {plan.cta}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <p className='text-muted-foreground mt-8 flex items-center gap-2 text-sm'>
        <Icons.lock className='size-4' /> Secure payments · Cancel anytime · 14-day money-back
        guarantee
      </p>
    </div>
  );
}
