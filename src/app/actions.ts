"use server";

import { createClient } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { checkRateLimit } from "@/lib/rate-limit";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

function getSupabase() {
  return createClient(supabaseUrl, supabaseAnonKey);
}

async function getClientIp(): Promise<string> {
  const h = await headers();
  return (
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "unknown"
  );
}

export type WaitlistResult = {
  success: boolean;
  error?: string;
};

export async function submitAttendeeWaitlist(
  formData: FormData
): Promise<WaitlistResult> {
  const ip = await getClientIp();
  if (!checkRateLimit(ip)) {
    return { success: false, error: "rate_limited" };
  }

  const email = formData.get("email") as string;
  const city = formData.get("city") as string;
  const categoriesRaw = formData.getAll("categories") as string[];

  if (!email || !city) {
    return { success: false, error: "missing_fields" };
  }

  const supabase = getSupabase();

  const { error } = await supabase.from("attendee_waitlist").insert({
    email,
    city,
    interested_categories: categoriesRaw.length > 0 ? categoriesRaw : null,
    utm_source: formData.get("utm_source") as string | null,
    utm_medium: formData.get("utm_medium") as string | null,
    utm_campaign: formData.get("utm_campaign") as string | null,
  });

  if (error) {
    if (error.code === "23505") {
      return { success: false, error: "duplicate" };
    }
    console.error("Attendee waitlist insert error:", error);
    return { success: false, error: "server_error" };
  }

  // Send confirmation email
  try {
    await sendAttendeeEmail(email);
  } catch (e) {
    console.error("Failed to send attendee email:", e);
  }

  return { success: true };
}

export async function submitOrganizerWaitlist(
  formData: FormData
): Promise<WaitlistResult> {
  const ip = await getClientIp();
  if (!checkRateLimit(ip)) {
    return { success: false, error: "rate_limited" };
  }

  const email = formData.get("email") as string;
  const organizerType = formData.get("organizer_type") as string;
  const eventsPerMonth = formData.get("events_per_month") as string;
  const city = formData.get("city") as string;
  const organizationName = formData.get("organization_name") as string | null;
  const wantsCall = formData.get("wants_call") === "on";

  if (!email || !organizerType || !eventsPerMonth || !city) {
    return { success: false, error: "missing_fields" };
  }

  const supabase = getSupabase();

  const { error } = await supabase.from("organizer_waitlist").insert({
    email,
    organizer_type: organizerType,
    events_per_month: eventsPerMonth,
    city,
    organization_name: organizationName || null,
    wants_call: wantsCall,
    utm_source: formData.get("utm_source") as string | null,
    utm_medium: formData.get("utm_medium") as string | null,
    utm_campaign: formData.get("utm_campaign") as string | null,
  });

  if (error) {
    if (error.code === "23505") {
      return { success: false, error: "duplicate" };
    }
    console.error("Organizer waitlist insert error:", error);
    return { success: false, error: "server_error" };
  }

  // Send confirmation email
  try {
    await sendOrganizerEmail(email, organizerType);
  } catch (e) {
    console.error("Failed to send organizer email:", e);
  }

  return { success: true };
}

async function sendAttendeeEmail(email: string) {
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) return;

  const { Resend } = await import("resend");
  const resend = new Resend(resendKey);

  await resend.emails.send({
    from: "Frem <noreply@frem.events>",
    to: email,
    subject: "Tervetuloa Frem-listalle",
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 20px;">
        <h1 style="font-size: 24px; font-weight: 700; margin-bottom: 16px;">Tervetuloa Fremiin!</h1>
        <p style="color: #666; line-height: 1.6;">Kiitos rekisteröitymisestä. Olet nyt Fremin ennakkotietolistalla.</p>
        <p style="color: #666; line-height: 1.6;">Helsinki-beta avataan syksyllä 2026. Saat meiltä viestin ennen lanseerausta.</p>
        <p style="color: #666; line-height: 1.6; margin-top: 24px;">Frem-tiimi</p>
      </div>
    `,
  });
}

async function sendOrganizerEmail(email: string, organizerType: string) {
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) return;

  const { Resend } = await import("resend");
  const resend = new Resend(resendKey);

  await resend.emails.send({
    from: "Frem <noreply@frem.events>",
    to: email,
    subject: "Tervetuloa Frem-järjestäjäjonoon",
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 20px;">
        <h1 style="font-size: 24px; font-weight: 700; margin-bottom: 16px;">Tervetuloa Fremiin, järjestäjä!</h1>
        <p style="color: #666; line-height: 1.6;">Kiitos liittymisestä. Sinun panostuksesi on meille tärkeä.</p>
        <p style="color: #666; line-height: 1.6;">Haluaisimme kuulla lisää siitä, miten voimme auttaa sinun tyyppistäsi järjestäjää (${organizerType}). Jos et vielä varannut keskustelua, tee se täällä:</p>
        <p style="margin-top: 16px;"><a href="https://cal.com/puddlesoy/frem-organizer-chat" style="background: #000; color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; display: inline-block;">Varaa 20 min keskustelu</a></p>
        <p style="color: #666; line-height: 1.6; margin-top: 24px;">Helsinki-beta avataan syksyllä 2026.</p>
        <p style="color: #666; line-height: 1.6;">Frem-tiimi</p>
      </div>
    `,
  });
}
