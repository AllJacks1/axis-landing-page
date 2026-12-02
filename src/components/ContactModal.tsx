import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import AuditForm from "./AuditForm";
import "../styles/ContactModal.css";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  service?: string;
}

/* The audit voucher, presented in a native dialog (focus trap and Esc for free) */
const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  service,
}) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (isOpen && !dlg.open) dlg.showModal();
    if (!isOpen && dlg.open) dlg.close();
  }, [isOpen]);

  return (
    <dialog
      ref={ref}
      className="audit-dialog"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-label={title}
    >
      {isOpen && (
        <div className="audit-dialog__inner">
          <button className="audit-dialog__close" onClick={onClose} aria-label="Close">
            <X size={22} />
          </button>
          <AuditForm
            variant="full"
            title={title}
            description={description}
            initialService={service}
            serial="V-0002"
          />
          <p className="audit-dialog__alt">
            Prefer email? Reach us directly at{" "}
            <a href="mailto:axismarketing@astragroupph.com">axismarketing@astragroupph.com</a>
          </p>
        </div>
      )}
    </dialog>
  );
};

export default ContactModal;
