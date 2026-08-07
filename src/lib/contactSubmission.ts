export interface ContactSubmissionPayload {
  fullName: string;
  companyName?: string | null;
  email: string;
  whatsapp: string;
  service?: string | null;
  budget?: string | null;
  deadline?: string | null;
  description: string;
  hasDesign?: string | null;
}

export interface ContactSubmissionDocument extends ContactSubmissionPayload {
  source: string;
  status: "new";
  createdAt: Date;
  updatedAt: Date;
}

export const CONTACT_SUBMISSION_COLLECTION = "contact_submissions";

export function buildContactSubmissionDocument(
  payload: ContactSubmissionPayload,
  source = "contact-section"
): ContactSubmissionDocument {
  const now = new Date();

  return {
    ...payload,
    source,
    status: "new",
    createdAt: now,
    updatedAt: now,
  };
}
