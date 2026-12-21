import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const demoRequestSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  storeName: z.string().trim().min(2).max(120),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().max(1000).optional(),
  trap: z.string().max(0).optional().or(z.literal("")),
});

export const submitDemoRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => demoRequestSchema.parse(data))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("demo_requests").insert({
      id,
      name: data.name,
      email: data.email,
      store_name: data.storeName,
      phone: data.phone || null,
      message: data.message || null,
    });
    if (error) return { ok: false as const, emailSent: false };
    if (data.trap) return { ok: true as const, emailSent: false };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "New FITTORA demo request",
        text: `Name: ${data.name}\nStore: ${data.storeName}\nEmail: ${data.email}\nPhone: ${data.phone || "Not provided"}\n\n${data.message || "No additional message"}`,
        replyTo: data.email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `fittora-demo-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const, emailSent: result.sent };
  });
