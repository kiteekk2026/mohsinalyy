import postgres from 'postgres';
import {
  CustomerField,
  CustomersTableType,
  InvoiceForm,
  InvoicesTable,
  LatestInvoiceRaw,
  Revenue,
  User,
} from './definitions';
import { formatCurrency } from './utils';
import {
  customers as demoCustomers,
  invoices as demoInvoiceRows,
  revenue as demoRevenue,
  users as demoUsers,
} from './placeholder-data';

// Use the real database when it is configured and reachable.
// If POSTGRES_URL is missing (for example on a fresh Vercel deployment),
// fall back to placeholder demo data so the app still builds and runs online.
const sql = process.env.POSTGRES_URL
  ? postgres(process.env.POSTGRES_URL, { ssl: 'require' })
  : null;

const demoInvoices = demoInvoiceRows.map((invoice, index) => ({
  id: `demo-invoice-${index + 1}`,
  customer_id: invoice.customer_id,
  amount: invoice.amount,
  status: invoice.status as 'pending' | 'paid',
  date: invoice.date,
}));

function demoJoinedInvoices(): InvoicesTable[] {
  return demoInvoices
    .map((invoice) => {
      const customer = demoCustomers.find(
        (item) => item.id === invoice.customer_id,
      );
      return {
        id: invoice.id,
        customer_id: invoice.customer_id,
        name: customer?.name ?? 'Demo Customer',
        email: customer?.email ?? 'demo@example.com',
        image_url: customer?.image_url ?? '/customers/amy-burns.png',
        date: invoice.date,
        amount: invoice.amount,
        status: invoice.status,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

function filterDemoInvoices(query: string): InvoicesTable[] {
  const text = query.toLowerCase();
  return demoJoinedInvoices().filter((invoice) =>
    [invoice.name, invoice.email, String(invoice.amount), invoice.date, invoice.status]
      .join(' ')
      .toLowerCase()
      .includes(text),
  );
}

export async function fetchRevenue(): Promise<Revenue[]> {
  if (!sql) return demoRevenue;
  try {
    return await sql<Revenue[]>`
      SELECT month, revenue FROM revenue
      ORDER BY CASE month
        WHEN 'Jan' THEN 1 WHEN 'Feb' THEN 2 WHEN 'Mar' THEN 3
        WHEN 'Apr' THEN 4 WHEN 'May' THEN 5 WHEN 'Jun' THEN 6
        WHEN 'Jul' THEN 7 WHEN 'Aug' THEN 8 WHEN 'Sep' THEN 9
        WHEN 'Oct' THEN 10 WHEN 'Nov' THEN 11 WHEN 'Dec' THEN 12
      END
    `;
  } catch (error) {
    console.error('Database unavailable, using demo revenue data:', error);
    return demoRevenue;
  }
}

export async function fetchLatestInvoices() {
  const demo = demoJoinedInvoices()
    .slice(0, 5)
    .map((invoice) => ({ ...invoice, amount: formatCurrency(invoice.amount) }));
  if (!sql) return demo;
  try {
    const data = await sql<LatestInvoiceRaw[]>`
      SELECT invoices.amount, customers.name, customers.image_url,
             customers.email, invoices.id
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      ORDER BY invoices.date DESC
      LIMIT 5
    `;
    return data.map((invoice) => ({
      ...invoice,
      amount: formatCurrency(invoice.amount),
    }));
  } catch (error) {
    console.error('Database unavailable, using demo invoices:', error);
    return demo;
  }
}

export async function fetchCardData() {
  const demo = {
    numberOfCustomers: demoCustomers.length,
    numberOfInvoices: demoInvoices.length,
    totalPaidInvoices: formatCurrency(
      demoInvoices
        .filter((invoice) => invoice.status === 'paid')
        .reduce((sum, invoice) => sum + invoice.amount, 0),
    ),
    totalPendingInvoices: formatCurrency(
      demoInvoices
        .filter((invoice) => invoice.status === 'pending')
        .reduce((sum, invoice) => sum + invoice.amount, 0),
    ),
  };
  if (!sql) return demo;
  try {
    const data = await Promise.all([
      sql`SELECT COUNT(*) FROM invoices`,
      sql`SELECT COUNT(*) FROM customers`,
      sql`
        SELECT
          SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS "paid",
          SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) AS "pending"
        FROM invoices
      `,
    ]);
    return {
      numberOfInvoices: Number(data[0][0].count ?? '0'),
      numberOfCustomers: Number(data[1][0].count ?? '0'),
      totalPaidInvoices: formatCurrency(data[2][0].paid ?? '0'),
      totalPendingInvoices: formatCurrency(data[2][0].pending ?? '0'),
    };
  } catch (error) {
    console.error('Database unavailable, using demo card data:', error);
    return demo;
  }
}

const ITEMS_PER_PAGE = 6;

export async function fetchFilteredInvoices(query: string, currentPage: number) {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;
  if (!sql) return filterDemoInvoices(query).slice(offset, offset + ITEMS_PER_PAGE);
  try {
    return await sql<InvoicesTable[]>`
      SELECT invoices.id, invoices.amount, invoices.date, invoices.status,
             customers.name, customers.email, customers.image_url
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      WHERE customers.name ILIKE ${`%${query}%`}
         OR customers.email ILIKE ${`%${query}%`}
         OR invoices.amount::text ILIKE ${`%${query}%`}
         OR invoices.date::text ILIKE ${`%${query}%`}
         OR invoices.status ILIKE ${`%${query}%`}
      ORDER BY invoices.date DESC
      LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
    `;
  } catch (error) {
    console.error('Database unavailable, using demo invoices:', error);
    return filterDemoInvoices(query).slice(offset, offset + ITEMS_PER_PAGE);
  }
}

export async function fetchInvoicesPages(query: string) {
  if (!sql) {
    return Math.max(1, Math.ceil(filterDemoInvoices(query).length / ITEMS_PER_PAGE));
  }
  try {
    const data = await sql`
      SELECT COUNT(*) FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      WHERE customers.name ILIKE ${`%${query}%`}
         OR customers.email ILIKE ${`%${query}%`}
         OR invoices.amount::text ILIKE ${`%${query}%`}
         OR invoices.date::text ILIKE ${`%${query}%`}
         OR invoices.status ILIKE ${`%${query}%`}
    `;
    return Math.ceil(Number(data[0].count) / ITEMS_PER_PAGE);
  } catch (error) {
    console.error('Database unavailable, using demo invoice pages:', error);
    return Math.max(1, Math.ceil(filterDemoInvoices(query).length / ITEMS_PER_PAGE));
  }
}

export async function fetchInvoiceById(id: string): Promise<InvoiceForm> {
  const demoInvoice =
    demoInvoices.find((invoice) => invoice.id === id) ?? demoInvoices[0];
  const demo: InvoiceForm = {
    id: demoInvoice.id,
    customer_id: demoInvoice.customer_id,
    amount: demoInvoice.amount / 100,
    status: demoInvoice.status,
  };
  if (!sql) return demo;
  try {
    const data = await sql<InvoiceForm[]>`
      SELECT invoices.id, invoices.customer_id, invoices.amount, invoices.status
      FROM invoices WHERE invoices.id = ${id}
    `;
    const invoice = data.map((item) => ({ ...item, amount: item.amount / 100 }));
    return invoice[0] ?? demo;
  } catch (error) {
    console.error('Database unavailable, using demo invoice:', error);
    return demo;
  }
}

export async function fetchCustomers(): Promise<CustomerField[]> {
  const demo = demoCustomers.map((customer) => ({
    id: customer.id,
    name: customer.name,
  }));
  if (!sql) return demo;
  try {
    return await sql<CustomerField[]>`
      SELECT id, name FROM customers ORDER BY name ASC
    `;
  } catch (error) {
    console.error('Database unavailable, using demo customers:', error);
    return demo;
  }
}

export async function fetchFilteredCustomers(query: string) {
  const text = query.toLowerCase();
  const demo: CustomersTableType[] = demoCustomers
    .filter(
      (customer) =>
        customer.name.toLowerCase().includes(text) ||
        customer.email.toLowerCase().includes(text),
    )
    .map((customer) => {
      const customerInvoices = demoInvoices.filter(
        (invoice) => invoice.customer_id === customer.id,
      );
      return {
        id: customer.id,
        name: customer.name,
        email: customer.email,
        image_url: customer.image_url,
        total_invoices: customerInvoices.length,
        total_pending: customerInvoices
          .filter((invoice) => invoice.status === 'pending')
          .reduce((sum, invoice) => sum + invoice.amount, 0),
        total_paid: customerInvoices
          .filter((invoice) => invoice.status === 'paid')
          .reduce((sum, invoice) => sum + invoice.amount, 0),
      };
    });
  if (!sql) return demo;
  try {
    return await sql<CustomersTableType[]>`
      SELECT customers.id, customers.name, customers.email, customers.image_url,
             COUNT(invoices.id) AS total_invoices,
             SUM(CASE WHEN invoices.status = 'pending' THEN invoices.amount ELSE 0 END) AS total_pending,
             SUM(CASE WHEN invoices.status = 'paid' THEN invoices.amount ELSE 0 END) AS total_paid
      FROM customers
      LEFT JOIN invoices ON customers.id = invoices.customer_id
      WHERE customers.name ILIKE ${`%${query}%`}
         OR customers.email ILIKE ${`%${query}%`}
      GROUP BY customers.id, customers.name, customers.email, customers.image_url
      ORDER BY customers.name ASC
    `;
  } catch (error) {
    console.error('Database unavailable, using demo customers:', error);
    return demo;
  }
}

export async function getUser(email: string): Promise<User | undefined> {
  const demoUser = demoUsers.find((user) => user.email === email);
  if (!sql) return demoUser;
  try {
    const user = await sql<User[]>`
      SELECT * FROM users WHERE email = ${email}
    `;
    return user[0] ?? demoUser;
  } catch (error) {
    console.error('Database unavailable, using demo user lookup:', error);
    return demoUser;
  }
}
