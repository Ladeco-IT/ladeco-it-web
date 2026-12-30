// Shared by the contact form and app/api/contact/route.ts.
export const contactFieldLimits = {
  name: 100,
  email: 254,
  subject: 200,
  message: 5000,
};

export const contactHoneypotField = "contactReference";
