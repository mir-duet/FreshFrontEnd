import React from "react";

interface PageHeaderProps {
  title: string;
  icon?: string; // Bootstrap icon class e.g. "bi bi-building"
  addLabel?: string; // e.g. "Add Organization"
  onRowCreate?: () => void;
  onRefresh?: () => void;
  children?: React.ReactNode; // Optional for extra actions (filters, search, etc.)
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  icon,
  addLabel,
  onRowCreate,
  onRefresh,
  children,
}) => {
  return (
    <div className="d-flex justify-content-between align-items-center mb-3">
      {/* Title */}
      <h4 className="mb-0">
        {icon && <i className={`${icon} me-2`}></i>}
        {title}
      </h4>

      {/* Actions */}
      <div className="d-flex gap-2">
        {children && children}

        {/* {onRefresh && ( */}
        <button className="btn btn-outline-secondary" onClick={onRefresh}>
          <i className="bi bi-arrow-clockwise me-1"></i>
          Refresh
        </button>
        {/* )} */}

        {onRowCreate && (
          <button className="btn btn-primary" onClick={onRowCreate}>
            <i className="bi bi-plus-lg me-1"></i>
            {addLabel}
          </button>
        )}
      </div>
    </div>
  );
};
export default PageHeader;
