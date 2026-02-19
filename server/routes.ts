import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import sgMail from "@sendgrid/mail";

if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

const NOTIFICATION_EMAIL = "tidytransformations2023@gmail.com";

async function sendNominationNotification(nomination: {
  teacherName: string;
  schoolName: string;
  nominatorName: string;
  nominatorEmail: string;
  nominatorPhone?: string | null;
  reason: string;
}) {
  if (!process.env.SENDGRID_API_KEY) {
    console.log("SendGrid API key not configured, skipping email notification");
    return;
  }

  const msg = {
    to: NOTIFICATION_EMAIL,
    from: NOTIFICATION_EMAIL,
    subject: `New Teacher Nomination: ${nomination.teacherName}`,
    html: `
      <h2>New Teacher Nomination Received!</h2>
      <p>A new teacher has been nominated for the Tower Garden giveaway.</p>
      
      <h3>Teacher Information</h3>
      <ul>
        <li><strong>Teacher Name:</strong> ${nomination.teacherName}</li>
        <li><strong>School:</strong> ${nomination.schoolName}</li>
      </ul>
      
      <h3>Nominator Information</h3>
      <ul>
        <li><strong>Name:</strong> ${nomination.nominatorName}</li>
        <li><strong>Email:</strong> ${nomination.nominatorEmail}</li>
        ${nomination.nominatorPhone ? `<li><strong>Phone:</strong> ${nomination.nominatorPhone}</li>` : ''}
      </ul>
      
      <h3>Reason for Nomination</h3>
      <p>${nomination.reason}</p>
      
      <hr>
      <p style="color: #666; font-size: 12px;">This notification was sent from the Nominate a Teacher campaign website.</p>
    `,
  };

  try {
    await sgMail.send(msg);
    console.log(`Notification email sent for nomination of ${nomination.teacherName}`);
  } catch (error) {
    console.error("Failed to send notification email:", error);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.nominations.create.path, async (req, res) => {
    try {
      const input = api.nominations.create.input.parse(req.body);
      const nomination = await storage.createNomination(input);
      
      await sendNominationNotification(input);
      
      res.status(201).json(nomination);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.nominations.list.path, async (_req, res) => {
    const nominations = await storage.listNominations();
    res.json(nominations);
  });

  app.delete("/api/nominations/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid nomination ID" });
    }
    const deleted = await storage.deleteNomination(id);
    if (!deleted) {
      return res.status(404).json({ message: "Nomination not found" });
    }
    res.json({ message: "Nomination deleted" });
  });

  app.post("/api/nominations/:id/vote", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid nomination ID" });
    }
    const nomination = await storage.voteForNomination(id);
    if (!nomination) {
      return res.status(404).json({ message: "Nomination not found" });
    }
    res.json(nomination);
  });

  return httpServer;
}
