/**
 * Seed script — run with `bun prisma/seed.ts`.
 *
 * Creates a demo business-owner account (via better-auth so the password hash
 * matches the login flow) plus ~8 weeks of realistic customer inquiries and a
 * task board, so the dashboard and weekly-performance charts have real data.
 */
import { faker } from '@faker-js/faker';
import { PrismaClient } from '@prisma/client';
import { auth } from '../src/lib/auth';

const prisma = new PrismaClient();

faker.seed(20240601);

const DEMO_USER = {
  name: 'Maya Chen',
  email: 'owner@deskly.app',
  password: 'deskly1234'
};

const TEAM = ['Maya Chen', 'Diego Santos', 'Priya Patel', null];
const CHANNELS = ['email', 'email', 'email', 'web', 'web', 'phone', 'walk_in'];
const PRIORITIES = ['low', 'low', 'medium', 'medium', 'medium', 'high'];

const SUBJECTS = [
  'Question about my recent order',
  'Refund request for order #{n}',
  'Catering availability for {month} {day}',
  'Wholesale pricing inquiry',
  'Can I reschedule my appointment?',
  'Damaged item received',
  'Partnership opportunity',
  'Do you ship internationally?',
  'Gift card not working at checkout',
  'Request for a custom quote',
  'Lost my receipt — can you resend it?',
  'Membership renewal question',
  'Allergen information for your menu',
  'Bulk order for a corporate event',
  'Website checkout keeps failing',
  'Following up on my warranty claim',
  'Change of delivery address',
  'Is the {product} back in stock?',
  'Feedback on my last visit',
  'Invoice discrepancy on order #{n}'
];

function pick<T>(arr: T[]): T {
  return arr[faker.number.int({ min: 0, max: arr.length - 1 })];
}

function buildSubject(): string {
  return pick(SUBJECTS)
    .replace('{n}', String(faker.number.int({ min: 1000, max: 9999 })))
    .replace('{month}', faker.date.month())
    .replace('{day}', String(faker.number.int({ min: 1, max: 28 })))
    .replace('{product}', faker.commerce.product());
}

// Status weighted by how old the inquiry is: older ones tend to be resolved.
function statusForAge(daysAgo: number): string {
  const r = faker.number.float({ min: 0, max: 1 });
  if (daysAgo <= 3) return r < 0.55 ? 'new' : r < 0.85 ? 'in_progress' : 'resolved';
  if (daysAgo <= 10) return r < 0.2 ? 'new' : r < 0.5 ? 'in_progress' : r < 0.85 ? 'resolved' : 'closed';
  return r < 0.1 ? 'in_progress' : r < 0.7 ? 'resolved' : 'closed';
}

async function ensureDemoUser() {
  const existing = await prisma.user.findUnique({ where: { email: DEMO_USER.email } });
  if (existing) {
    console.log(`✔ demo user already exists (${DEMO_USER.email})`);
    return;
  }
  await auth.api.signUpEmail({ body: DEMO_USER });
  console.log(`✔ created demo user ${DEMO_USER.email} / ${DEMO_USER.password}`);
}

async function seedInquiries(): Promise<string[]> {
  const ids: string[] = [];
  const COUNT = 84;
  const now = Date.now();

  for (let i = 0; i < COUNT; i++) {
    // Spread across the last 56 days, biased slightly toward recent days.
    const daysAgo = Math.floor(Math.pow(faker.number.float({ min: 0, max: 1 }), 1.3) * 56);
    const created = new Date(now - daysAgo * 24 * 60 * 60 * 1000);
    created.setHours(faker.number.int({ min: 7, max: 20 }), faker.number.int({ min: 0, max: 59 }));

    const status = statusForAge(daysAgo);
    const resolved = status === 'resolved' || status === 'closed';
    const resolvedAt = resolved
      ? new Date(created.getTime() + faker.number.int({ min: 1, max: 72 }) * 60 * 60 * 1000)
      : null;

    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();

    const inquiry = await prisma.inquiry.create({
      data: {
        customerName: `${firstName} ${lastName}`,
        customerEmail: faker.internet.email({ firstName, lastName }).toLowerCase(),
        customerCompany: faker.datatype.boolean({ probability: 0.4 }) ? faker.company.name() : null,
        channel: pick(CHANNELS),
        subject: buildSubject(),
        message: faker.lorem.paragraph(),
        status,
        priority: pick(PRIORITIES),
        assignee: status === 'new' ? null : pick(TEAM),
        createdAt: created,
        updatedAt: resolvedAt ?? created,
        resolvedAt
      }
    });
    ids.push(inquiry.id);
  }
  console.log(`✔ created ${COUNT} inquiries`);
  return ids;
}

async function seedTasks(inquiryIds: string[]) {
  const TASKS: { title: string; status: string; priority: string; linked?: boolean }[] = [
    { title: 'Reply to wholesale pricing requests', status: 'todo', priority: 'high', linked: true },
    { title: 'Restock best-selling items', status: 'todo', priority: 'medium' },
    { title: 'Draft the July newsletter', status: 'todo', priority: 'low' },
    { title: 'Follow up on overdue invoices', status: 'todo', priority: 'high' },
    { title: 'Update FAQ with shipping info', status: 'todo', priority: 'low' },
    { title: 'Process pending refund requests', status: 'in_progress', priority: 'high', linked: true },
    { title: 'Onboard new part-time staff', status: 'in_progress', priority: 'medium' },
    { title: 'Fix checkout payment error', status: 'in_progress', priority: 'high', linked: true },
    { title: 'Plan the weekend promotion', status: 'in_progress', priority: 'medium' },
    { title: 'Renew business insurance', status: 'done', priority: 'medium' },
    { title: 'Reconcile last month’s books', status: 'done', priority: 'high' },
    { title: 'Reply to catering inquiry', status: 'done', priority: 'medium', linked: true },
    { title: 'Order new packaging supplies', status: 'done', priority: 'low' },
    { title: 'Schedule equipment maintenance', status: 'done', priority: 'low' }
  ];

  const orderByStatus: Record<string, number> = { todo: 0, in_progress: 0, done: 0 };

  for (const t of TASKS) {
    await prisma.task.create({
      data: {
        title: t.title,
        description: faker.datatype.boolean({ probability: 0.5 }) ? faker.lorem.sentence() : null,
        status: t.status,
        priority: t.priority,
        order: orderByStatus[t.status]++,
        dueDate:
          t.status !== 'done' && faker.datatype.boolean({ probability: 0.6 })
            ? faker.date.soon({ days: 14 })
            : null,
        inquiryId: t.linked && inquiryIds.length ? pick(inquiryIds) : null
      }
    });
  }
  console.log(`✔ created ${TASKS.length} tasks`);
}

async function main() {
  console.log('Seeding Deskly…');
  await ensureDemoUser();

  // Reset domain data so re-running the seed is idempotent.
  await prisma.task.deleteMany();
  await prisma.inquiry.deleteMany();

  const inquiryIds = await seedInquiries();
  await seedTasks(inquiryIds);

  console.log('\n✅ Seed complete.');
  console.log(`   Login: ${DEMO_USER.email} / ${DEMO_USER.password}`);
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
