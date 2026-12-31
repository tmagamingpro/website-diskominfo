export interface ContactSubmissionPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export const contactFieldNames = {
  name: "name",
  email: "email",
  phone: "phone",
  subject: "subject",
  message: "message",
} satisfies Record<
  keyof ContactSubmissionPayload,
  keyof ContactSubmissionPayload
>;

export type ContactSubmissionHandler = (
  payload: ContactSubmissionPayload,
) => Promise<void>;
