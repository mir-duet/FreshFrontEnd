"use client";

import React from "react";
import { useOrganizationCrud } from "@/presentation/hooks/useOrganizationCrud";
import PageHeader from "@/presentation/components/common/CustomPageHeader";
import OrganizationList from "@/presentation/components/admin/Organization/OrganizationList";
import CreateOrganizationForm from "@/presentation/components/admin/Organization/CreateOrganizationForm";
import UpdateOrganizationForm from "@/presentation/components/admin/Organization/UpdateOrganizationForm";
import DeleteOrganizationModal from "@/presentation/components/admin/Organization/DeleteOrganizationModal";

export default function OrganizationPage() {
  const useCrud = useOrganizationCrud();
  const {
    items,
    selectedItem,
    showHeader,
    showList,
    showCreateForm,
    showUpdateForm,
    showDeleteModal,
    viewCreateForm,
    viewUpdateForm,
    handleDeleteSubmit,
    refreshList,
    resetDefault,
  } = useCrud;

  return (
    <div className="container py-4">
      {showHeader && (
        <PageHeader
          title={"Organizations" + "(" + items.length + ")"}
          icon="bi bi-building"
          addLabel="Add Organization"
          onRowCreate={viewCreateForm}
          onRefresh={refreshList}
        />
      )}
      {showList && (
        <OrganizationList
          organizations={items}
          onRowEdit={(id, organization) => {
            viewUpdateForm(id, organization);
          }}
          onRowDelete={(organization) => {
            useCrud.viewDeleteModal(organization);
          }}
        />
      )}
      {showCreateForm && (
        <CreateOrganizationForm
          title="Add New Organization"
          label="Create Organization"
          handleClose={() => resetDefault()}
          onCreate={() => {}}
          onCrud={useCrud}
        />
      )}
      {showUpdateForm && (
        <UpdateOrganizationForm
          title="Update Organization"
          label="Update Organization"
          handleClose={() => resetDefault()}
          onUpdate={() => {}}
          organization={selectedItem ?? undefined}
          onCrud={useCrud}
        />
      )}
      <DeleteOrganizationModal
        title="Delete Organization"
        label="Delete Organization"
        show={showDeleteModal}
        handleClose={() => resetDefault()}
        onConfirm={() => handleDeleteSubmit(selectedItem?.id ?? "")}
        organization={selectedItem ?? undefined}
      />
    </div>
  );
}
