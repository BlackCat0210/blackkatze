import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { company, person, email, type, budget, message } = body;

    const data = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["paul.seltmann2003@gmail.com"],
      subject: `New BlackKatze Inquiry: ${type}`,
      html: `
        <h2>Neue Anfrage</h2>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Person:</strong> ${person}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Type:</strong> ${type}</p>
        <p><strong>Budget:</strong> ${budget}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    return Response.json(data);

  } catch (error) {
    return Response.json(
      { error: "Mail failed" },
      { status: 500 }
    );
  }
}