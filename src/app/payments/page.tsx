import { payments } from "@/lib/data";
import { TPayment } from "@/lib/types";
import { DataTable } from "./data-table";
import { columns } from "./columns";

const getData = async (payments: TPayment[]): Promise<TPayment[]> => {
  return payments;
};

const PaymentsPage = async () => {
  const data = await getData(payments);
  return (
    <div className="">
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Payments</h1>
      </div>
      {/* data-table.tsx */}
      <DataTable columns={columns} data={data} />
    </div>
  );
};

export default PaymentsPage;
