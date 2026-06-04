import PageContainer from '@/components/layout/page-container';
import InquiryForm from '@/features/inquiries/components/inquiry-form';

export const metadata = {
  title: 'Log inquiry'
};

export default function Page() {
  return (
    <PageContainer>
      <InquiryForm pageTitle='Log a new inquiry' />
    </PageContainer>
  );
}
