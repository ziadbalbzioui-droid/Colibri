import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Authorization, Content-Type, apikey",
};

async function assertAdmin(req: Request): Promise<{ userId: string; email: string }> {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) throw new Error("Non autorisé");

  const jwt = authHeader.slice(7);
  const caller = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
  );
  const { data: { user }, error } = await caller.auth.getUser(jwt);
  if (error || !user) throw new Error("Token invalide");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") throw new Error("Accès refusé : rôle admin requis");
  return { userId: user.id, email: user.email! };
}

async function sha256(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405, headers: CORS_HEADERS });
  }

  try {
    const { userId, email } = await assertAdmin(req);

    // Nettoie les anciens OTP de cet admin
    await supabase
      .from("dispatch_otp")
      .update({ used: true })
      .eq("admin_id", userId)
      .eq("used", false);

    // Génère un code 6 chiffres
    const code = String(Math.floor(100000 + Math.random() * 900000));
    const codeHash = await sha256(code);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString();

    const { error: insertError } = await supabase.from("dispatch_otp").insert({
      admin_id: userId,
      code_hash: codeHash,
      expires_at: expiresAt,
    });
    if (insertError) throw new Error(`Stockage OTP : ${insertError.message}`);

    // Envoie l'email via Brevo
    const brevoRes = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": Deno.env.get("BREVO_API_KEY")!,
      },
      body: JSON.stringify({
        sender: { name: "Colibri", email: "contact@colibri-soutien.fr" },
        to: [{ email }],
        subject: "Code de validation virement — Colibri",
        htmlContent: `
          <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:480px;margin:0 auto;padding:40px 24px;background:#fff;">
            <div style="margin-bottom:32px;">
              <span style="font-size:20px;font-weight:700;color:#0f172a;">Colibri</span>
            </div>
            <h2 style="font-size:18px;font-weight:700;color:#0f172a;margin:0 0 8px;">Code de validation virement</h2>
            <p style="font-size:14px;color:#64748b;margin:0 0 28px;line-height:1.6;">
              Une demande de dispatch des paiements a été initiée depuis le dashboard admin.<br>
              Entre ce code pour confirmer l'opération&nbsp;:
            </p>
            <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:28px;text-align:center;margin-bottom:28px;">
              <span style="font-size:48px;font-weight:800;letter-spacing:14px;font-family:monospace;color:#0f172a;">${code}</span>
            </div>
            <p style="font-size:13px;color:#94a3b8;margin:0 0 6px;">⏱ Ce code est valable <strong>10 minutes</strong>.</p>
            <p style="font-size:13px;color:#94a3b8;margin:0;">Si tu n'es pas à l'origine de cette demande, ignore cet email et sécurise ton compte.</p>
          </div>
        `,
      }),
    });

    if (!brevoRes.ok) {
      const brevoErr = await brevoRes.json().catch(() => ({}));
      throw new Error(`Brevo : ${JSON.stringify(brevoErr)}`);
    }

    return new Response(JSON.stringify({ sent: true }), {
      status: 200,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("send-dispatch-otp error:", msg);
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  }
});
