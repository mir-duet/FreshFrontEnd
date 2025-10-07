// OrganizationList.tsx
import React, { Suspense } from "react";
import { IOrganizationGetDto } from "@/domain/organization";
import Loading from "@/app/loading";
import { ColDef } from "ag-grid-community";
import DataGrid from "../../common/DataGrid";
interface OrganizationListProps {
  organizations: IOrganizationGetDto[];
  onRowEdit: (id: string, item: IOrganizationGetDto) => void;
  onRowDelete: (item: IOrganizationGetDto) => void;
}
const OrganizationList: React.FC<OrganizationListProps> = ({
  organizations,
  onRowEdit,
  onRowDelete,
}) => {
  const formatDate = (date: string | Date) =>
    new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  const columnDefs: ColDef[] = [
    { headerName: "Name", field: "name", flex: 2 },
    { headerName: "Code", field: "code", flex: 1 },
    { headerName: "Description", field: "description", flex: 3 },
    {
      headerName: "Status",
      field: "isActive",
      flex: 1,
      valueFormatter: (params) => (params.value ? "Active" : "Inactive"),
    },
    {
      headerName: "Created",
      field: "createdAt",
      flex: 1,
      valueFormatter: (params) => formatDate(params.value),
    },
    {
      headerName: "Updated",
      field: "updatedAt",
      flex: 1,
      valueFormatter: (params) => formatDate(params.value),
    },
    {
      headerName: "Actions",
      field: "actions",
      flex: 1,
      cellRenderer: (params: any) => (
        <div className="btn-group" role="group">
          {params.data && (
            <button
              type="button"
              className="btn btn-sm btn-outline-primary"
              onClick={() => {
                onRowEdit(params.data.id, params.data);
              }}
              title="Edit Organization"
            >
              <i className="bi bi-pencil"></i>
            </button>
          )}
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={() => {
              onRowDelete(params.data);
            }}
            title="Delete Organization"
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>
      ),
      sortable: false,
      filter: false,
    },
  ];

  return (
    <div>
      <Suspense fallback={<Loading />}>
        <DataGrid
          rowData={organizations}
          columnDefs={columnDefs}
          height="500px"
          enableSorting
          enableFiltering
          enablePagination
          paginationPageSize={20}
        />
      </Suspense>
    </div>
  );
};

export default OrganizationList;
