import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const body = await req.json();

  try {
    const result = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "david00david077@gmail.com",
      subject: "Cerere noua de pe site",
      html: `
        <h2>Solicitare noua</h2>
        <p><strong>Nume:</strong> ${body.name}</p>
        <p><strong>Telefon:</strong> ${body.phone}</p>
        <p><strong>Email:</strong> ${body.email}</p>
        <p><strong>Utilizatori:</strong> ${body.users}</p>
        <p><strong>Mesaj:</strong> ${body.message}</p>
      `,
    });

    console.log("RESEND RESULT:", result);
    return Response.json({ success: true });
  } catch (error) {
    console.log("RESEND ERROR:", error);
    return Response.json({ error: "Eroare trimitere" }, { status: 500 });
  }
}