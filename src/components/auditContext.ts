import { createContext, useContext } from "react";

export interface AuditRequest {
  title?: string;
  description?: string;
  /** Pre-selects the service in the form, e.g. "branding-design" */
  service?: string;
}

export const AuditContext = createContext<(req?: AuditRequest) => void>(() => {});

/** Opens the shared audit voucher dialog from anywhere on the site. */
export const useAudit = () => useContext(AuditContext);
