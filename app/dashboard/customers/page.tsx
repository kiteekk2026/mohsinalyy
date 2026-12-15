import { Metadata } from 'next';
import CustomersTable from '@/app/ui/customers/table';
import { fetchFilteredCustomers } from '@/app/lib/data';
import { formatCurrency } from '@/app/lib/utils';

export const metadata: Metadata = {
  title: 'Customers',
};

export default async function Page(props: {
  searchParams?: Promise<{ query?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const customers = (await fetchFilteredCustomers(query)).map((customer) => ({
    ...customer,
    total_invoices: Number(customer.total_invoices),
    total_pending: formatCurrency(Number(customer.total_pending)),
    total_paid: formatCurrency(Number(customer.total_paid)),
  }));

  return <CustomersTable customers={customers} />;
}
