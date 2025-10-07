"use client";
import { Modal, Button } from "react-bootstrap";
import { IOrganizationGetDto } from "@/domain/organization";

interface DeleteOrganizationModalProps {
  title?: string;
  label?: string;
  show: boolean;
  handleClose: () => void;
  onConfirm: () => void;
  organization?: IOrganizationGetDto; // The organization to delete
}

export default function DeleteOrganizationModal({
  title,
  label,
  show,
  handleClose,
  onConfirm,
  organization,
}: DeleteOrganizationModalProps) {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {organization ? (
          <p className="text-center">
            Are you sure you want to delete the organization <br />
            <strong>{organization.name}</strong>?
          </p>
        ) : (
          <p className="text-center">
            Are you sure you want to delete this organization?
          </p>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          variant="danger"
          onClick={() => {
            onConfirm();
            handleClose();
          }}
        >
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
