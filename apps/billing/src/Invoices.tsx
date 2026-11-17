import { DataTable, Select, OldModal } from '@acme/ds-react';
export function Invoices({ r }: any) {
  return (
    <div>
      <DataTable className="inv" style={{ height: 28 }} rows={r} />
      <DataTable className="inv" style={{ height: 28 }} rows={r} />
      <DataTable className="inv" style={{ height: 28 }} rows={r} />
      <DataTable className="inv" style={{ height: 28 }} rows={r} />
      <DataTable className="inv" style={{ height: 28 }} rows={r} />
      <DataTable rows={r} />
      <Select options={[]} />
      <Select options={['Paid']} />
      <Select options={['Due']} />
      <Select options={['USD']} />
      <Select options={['Net 30']} />
      <OldModal open />
      <OldModal open={false} />
    </div>
  );
}
