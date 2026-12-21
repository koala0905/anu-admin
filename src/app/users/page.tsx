import { columns } from "./columns"
import { DataTable } from "./data-table"
import { getUserDetails } from "@/services/user";

interface Props {
  searchParams: Promise<{
    page?: string;
    pageSize?: string;
    search?: string;
    sortBy?: string;
    sortOrder?: string;
  }>;
}

export default async function ProfilesPage({ searchParams }: Props) {
  const { page, pageSize, search, sortBy, sortOrder } = await searchParams;
  const userDetails = await getUserDetails({
    page: parseInt(page || "1"),
    pageSize: parseInt(pageSize || "20"),
    search,
    sortBy,
    sortOrder: sortOrder === "asc" ? "asc" : "desc",
  });
  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={userDetails} pageIndex={parseInt(page || "1") - 1} pageSize={parseInt(pageSize || "20")} />
    </div>
  )
}
