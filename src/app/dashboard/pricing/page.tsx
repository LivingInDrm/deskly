import PageContainer from '@/components/layout/page-container';
import { PricingPlans } from '@/features/pricing/components/pricing-plans';

export const metadata = {
  title: 'Pricing'
};

export default function PricingPage() {
  return (
    <PageContainer>
      <div className='py-6'>
        <PricingPlans />
      </div>
    </PageContainer>
  );
}
