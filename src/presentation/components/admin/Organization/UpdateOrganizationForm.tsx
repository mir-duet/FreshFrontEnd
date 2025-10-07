"use client";
import React, { useEffect } from "react";
import {
  IOrganizationGetDto,
  IOrganizationPutDto,
} from "@/domain/organization";
import { useOrganizationCrud } from "@/presentation/hooks/useOrganizationCrud";
import { useInputHandler } from "@/presentation/hooks/useInputHandler";
import { OrganizationSchema } from "@/application/validation/organizationSchema";
import z from "zod";
interface OrganizationFormProps {
  title?: string;
  label?: string;
  handleClose: () => void;
  onUpdate: (id: string, item: IOrganizationGetDto) => void;
  organization?: IOrganizationGetDto;
  onCrud: ReturnType<typeof useOrganizationCrud>;
}
const UpdateOrganizationForm: React.FC<OrganizationFormProps> = ({
  title,
  label,
  handleClose,
  onUpdate,
  organization,
  onCrud,
}) => {
  const {
    error,
    loading,
    isSubmitting,
    formData,
    setFormData,
    handleUpdateSubmit,
    validationErrors,
  } = onCrud;

  useEffect(() => {
    if (organization) {
      setFormData(organization);
    }
  }, [organization, setFormData]);

  const onInputChange = useInputHandler<IOrganizationGetDto>({
    setFormData: setFormData as React.Dispatch<
      React.SetStateAction<IOrganizationGetDto>
    >,
    validationSchema: OrganizationSchema as z.ZodType<IOrganizationGetDto>,
    setValidationErrors: onCrud.setValidationErrors,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (organization && organization.id) {
      // Update existing
      const updated = await handleUpdateSubmit(
        organization.id,
        formData as IOrganizationPutDto
      );
      if (updated) {
        onUpdate(organization.id, updated as unknown as IOrganizationGetDto);
      }
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h5 className="card-title mb-0">{title}</h5>
      </div>
      <div className="card-body">
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-8 mb-3">
              <label htmlFor="name" className="form-label">
                Organization Name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData?.name ?? ""}
                onChange={(e) => onInputChange(e, { capitalize: true })}
                onBlur={onInputChange}
                className={`form-control ${
                  validationErrors.name ? "is-invalid" : ""
                }`}
                required
                placeholder="Enter organization name"
              />
              {validationErrors.name && (
                <div className="invalid-feedback">{validationErrors.name}</div>
              )}
            </div>
            <div className="col-md-4 mb-3">
              <label htmlFor="code" className="form-label">
                Organization Code <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                id="code"
                name="code"
                value={formData?.code ?? ""}
                onChange={(e) => onInputChange(e, { uppercase: true })}
                onBlur={onInputChange}
                className={`form-control ${
                  validationErrors.code ? "is-invalid" : ""
                }`}
                required
                placeholder="Enter organization code"
              />
              {validationErrors.code && (
                <div className="invalid-feedback">{validationErrors.code}</div>
              )}
            </div>
          </div>
          <div className="row">
            <div className="col-md-12 mb-3">
              <label htmlFor="description" className="form-label">
                Description <span className="text-danger">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                value={formData?.description ?? ""}
                onChange={onInputChange}
                onBlur={onInputChange}
                className={`form-control ${
                  validationErrors.description ? "is-invalid" : ""
                }`}
                required
                placeholder="Enter organization description"
              />
              {validationErrors.description && (
                <div className="invalid-feedback">
                  {validationErrors.description}
                </div>
              )}
            </div>
          </div>
          <div className="row">
            <div className="col-md-12 form-switch mb-1 ml-3">
              <input
                type="checkbox"
                id="isActive"
                name="isActive"
                value={"true"}
                checked={!!formData?.isActive} // ✅ ensures boolean (true/false)
                onChange={onInputChange}
                className="form-check-input"
              />
              <label className="ml-2" htmlFor="isActive">
                {formData?.isActive ? "Active" : "Inactive"}
              </label>
            </div>
            <div className="col-md-12 mb-1">
              <label htmlFor="isActive" className="form-label">
                {formData?.isActive
                  ? "This is currently active and can be assigned"
                  : "This is inactive and cannot be assigned."}
              </label>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12 d-flex gap-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={
                  loading ||
                  isSubmitting ||
                  Object.keys(validationErrors).length > 0 ||
                  !formData?.name ||
                  !formData?.code ||
                  !formData?.description
                }
              >
                {loading ? "Saving..." : label}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleClose}
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateOrganizationForm;
