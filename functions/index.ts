import * as admin from "firebase-admin";
import {
  onDocumentCreated,
  onDocumentWritten,
} from "firebase-functions/v2/firestore";
import { defineSecret } from "firebase-functions/params";
import * as logger from "firebase-functions/logger";
import fetch from "cross-fetch";
import sgMail from "@sendgrid/mail";

admin.initializeApp();

const sendgridKey = defineSecret("SENDGRID_API_KEY");
const revalidateSecret = defineSecret("REVALIDATE_SECRET");
const revalidateUrl = defineSecret("SITE_REVALIDATE_URL");

const TO_EMAIL = process.env.TO_EMAIL;
const FROM_EMAIL = process.env.FROM_EMAIL || "portfolio@example.com";
const SLACK_WEBHOOK_URL = process.env.SLACK_WEBHOOK_URL;

async function revalidate(paths: string[]) {
  const siteUrl = revalidateUrl.value();
  const secret = revalidateSecret.value();
  if (!siteUrl || !secret) {
    logger.warn("Revalidation skipped, missing env.");
    return;
  }

  await fetch(siteUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ paths, secret }),
  });
}

export const sendContactEmail = onDocumentCreated(
  "contacts/{contactId}",
  { secrets: [sendgridKey, revalidateSecret, revalidateUrl] },
  async (event) => {
    const data = event.data?.data();
    if (!data) return;
    const message = `
New contact from ${data.name} (${data.email})

${data.message}
`;

    if (sendgridKey.value() && TO_EMAIL) {
      sgMail.setApiKey(sendgridKey.value());
      await sgMail.send({
        to: TO_EMAIL,
        from: FROM_EMAIL,
        subject: `New portfolio contact - ${data.name}`,
        text: message,
      });
    }

    if (SLACK_WEBHOOK_URL) {
      await fetch(SLACK_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `New contact from *${data.name}* (${data.email})\n${data.message}`,
        }),
      });
    }
  },
);

export const onWriteProject = onDocumentWritten(
  "projects/{projectId}",
  { secrets: [revalidateSecret, revalidateUrl] },
  async (event) => {
    const slug = (event.data?.after?.data()?.slug ||
      event.data?.before?.data()?.slug) as string;
    const paths = new Set(["/", "/projects"]);
    if (slug) paths.add(`/projects/${slug}`);
    await revalidate([...paths]);
  },
);

export const onWriteSettings = onDocumentWritten(
  "settings/{settingId}",
  { secrets: [revalidateSecret, revalidateUrl] },
  async () => {
    await revalidate(["/"]);
  },
);
