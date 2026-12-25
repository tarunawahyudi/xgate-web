// Dimuat ke server Next lewat NODE_OPTIONS saat tes: menggantikan Turnstile dan Resend,
// sekaligus memeriksa bentuk permintaan yang dikirim.
const realFetch = globalThis.fetch;

globalThis.fetch = async (input, init) => {
  const url = String(input?.url ?? input);

  if (url === "https://challenges.cloudflare.com/turnstile/v0/siteverify") {
    const form = new URLSearchParams(init.body);
    const success = form.get("secret") === "test-secret" && form.get("response") === "token-valid";
    return Response.json({ success, "error-codes": success ? [] : ["invalid-input-response"] });
  }

  if (url === "https://api.resend.com/emails") {
    const mail = JSON.parse(init.body);
    const valid =
      init.headers.Authorization === "Bearer re_test" &&
      mail.from === "XGATE <formulir@example.com>" &&
      mail.to.join() === "satu@example.com,dua@example.com" &&
      mail.text.includes("WhatsApp: +6281234567890") &&
      !mail.subject.includes("RESEND-GAGAL");
    return valid ? Response.json({ id: "test" }) : Response.json({ message: "ditolak" }, { status: 422 });
  }

  return realFetch(input, init);
};
