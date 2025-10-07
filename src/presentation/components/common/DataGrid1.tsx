import React from "react";
import { AgGridReact } from "ag-grid-react";
import {
  ColDef,
  GridReadyEvent,
  SelectionChangedEvent,
  ModuleRegistry,
  AllCommunityModule,
} from "ag-grid-community";
import "ag-grid-community/styles/ag-theme-quartz.css";

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

interface DataGridProps {
  rowData: any[];
  columnDefs: ColDef[];
  onSelectionChanged?: (selectedRows: any[]) => void;
  onGridReady?: (event: GridReadyEvent) => void;
  height?: string;
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enablePagination?: boolean;
  paginationPageSize?: number;
  enableSelection?: boolean;
  selectionMode?: "single" | "multiple";
}

const DataGrid: React.FC<DataGridProps> = ({
  rowData,
  columnDefs,
  onSelectionChanged,
  onGridReady,
  height = "400px",
  enableSorting = true,
  enableFiltering = true,
  enablePagination = true,
  paginationPageSize = 20,
  enableSelection = false,
  selectionMode = "single",
}) => {
  const handleSelectionChanged = (event: SelectionChangedEvent) => {
    if (onSelectionChanged) {
      const selectedRows = event.api.getSelectedRows();
      onSelectionChanged(selectedRows);
    }
  };

  const defaultColDef: ColDef = {
    sortable: enableSorting,
    filter: enableFiltering,
    resizable: true,
    flex: 1,
    minWidth: 100,
  };
  console.log("DataGrid rowData:", rowData);
  console.log("DataGrid columnDefs:", columnDefs);

  return (
    <div className="ag-theme-quartz" style={{ height, width: "100%" }}>
      <AgGridReact
        rowData={rowData}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        onGridReady={onGridReady}
        onSelectionChanged={handleSelectionChanged}
        pagination={enablePagination}
        paginationPageSize={paginationPageSize}
        rowSelection={enableSelection ? selectionMode : undefined}
        suppressRowClickSelection={!enableSelection}
        animateRows={true}
        enableCellTextSelection={true}
        suppressMenuHide={true}
        overlayLoadingTemplate='<span class="ag-overlay-loading-center">Loading...</span>'
        overlayNoRowsTemplate='<span class="ag-overlay-no-rows-center">No data to display</span>'
      />
    </div>
  );
};

export default DataGrid;
