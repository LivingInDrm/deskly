'use client';

import { useAppForm, useFormFields } from '@/components/ui/tanstack-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { createInquiryMutation } from '../mutations';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import * as z from 'zod';
import { inquirySchema, type InquiryFormValues } from '../schemas';
import { CHANNEL_OPTIONS, PRIORITY_OPTIONS, STATUS_OPTIONS, TEAM_MEMBERS } from '../constants';

const assigneeOptions = [{ value: 'unassigned', label: 'Unassigned' }, ...TEAM_MEMBERS];

export default function InquiryForm({ pageTitle }: { pageTitle: string }) {
  const router = useRouter();

  const createMutation = useMutation({
    ...createInquiryMutation,
    onSuccess: () => {
      toast.success('Inquiry logged');
      router.push('/dashboard/inquiries');
    },
    onError: () => {
      toast.error('Failed to log inquiry');
    }
  });

  const form = useAppForm({
    defaultValues: {
      customerName: '',
      customerEmail: '',
      customerCompany: '',
      channel: 'phone',
      subject: '',
      message: '',
      status: 'new',
      priority: 'medium',
      assignee: 'unassigned'
    } as InquiryFormValues,
    validators: { onSubmit: inquirySchema },
    onSubmit: ({ value }) => {
      createMutation.mutate({
        customerName: value.customerName,
        customerEmail: value.customerEmail,
        customerCompany: value.customerCompany || null,
        channel: value.channel,
        subject: value.subject,
        message: value.message,
        status: value.status,
        priority: value.priority,
        assignee: value.assignee === 'unassigned' ? null : value.assignee
      });
    }
  });

  const { FormTextField, FormSelectField, FormTextareaField } =
    useFormFields<InquiryFormValues>();

  return (
    <Card className='mx-auto w-full max-w-3xl'>
      <CardHeader>
        <CardTitle className='text-left text-2xl font-bold'>{pageTitle}</CardTitle>
      </CardHeader>
      <CardContent>
        <form.AppForm>
          <form.Form className='space-y-8'>
            <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
              <FormTextField
                name='customerName'
                label='Customer name'
                required
                placeholder='Jordan Rivera'
                validators={{ onBlur: z.string().min(2, 'Customer name is required.') }}
              />
              <FormTextField
                name='customerEmail'
                label='Customer email'
                required
                type='email'
                placeholder='jordan@example.com'
                validators={{ onBlur: z.string().email('Enter a valid email address.') }}
              />
              <FormTextField
                name='customerCompany'
                label='Company (optional)'
                placeholder='Acme Co.'
              />
              <FormSelectField
                name='channel'
                label='Channel'
                required
                options={CHANNEL_OPTIONS}
                placeholder='How did they reach you?'
              />
            </div>

            <FormTextField
              name='subject'
              label='Subject'
              required
              placeholder='What is this about?'
              validators={{ onBlur: z.string().min(3, 'Add a short subject.') }}
            />

            <FormTextareaField
              name='message'
              label='Message'
              required
              rows={5}
              placeholder='Summarize what the customer needs…'
              validators={{ onBlur: z.string().min(5, 'Add the inquiry details.') }}
            />

            <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
              <FormSelectField name='status' label='Status' required options={STATUS_OPTIONS} />
              <FormSelectField
                name='priority'
                label='Priority'
                required
                options={PRIORITY_OPTIONS}
              />
              <FormSelectField name='assignee' label='Assignee' options={assigneeOptions} />
            </div>

            <div className='flex justify-end gap-2'>
              <Button type='button' variant='outline' onClick={() => router.back()}>
                Cancel
              </Button>
              <form.SubmitButton>Log inquiry</form.SubmitButton>
            </div>
          </form.Form>
        </form.AppForm>
      </CardContent>
    </Card>
  );
}
