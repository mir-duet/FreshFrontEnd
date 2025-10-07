import React from "react";
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { ModuleRegistry } from "ag-grid-community";
import { AllCommunityModule } from "ag-grid-community";
// Register all community modules (recommended for starters)
ModuleRegistry.registerModules([AllCommunityModule]);

interface Props {
  rowData: any[];
  columnDefs: ColDef[];
  height?: string;
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enablePagination?: boolean;
  paginationPageSize?: number;
}

const DataGrid: React.FC<Props> = ({
  rowData,
  columnDefs,
  height = "500px",
  enableSorting = true,
  enableFiltering = true,
  enablePagination = true,
  paginationPageSize = 25,
}) => {
  return (
    <div className="ag-theme-alpine" style={{ height }}>
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        pagination={enablePagination}
        paginationPageSize={paginationPageSize}
        suppressCellFocus={true}
      />
    </div>
  );
};

export default DataGrid;
