import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mogodb';
import {
  buildContactSubmissionDocument,
  CONTACT_SUBMISSION_COLLECTION,
  type ContactSubmissionPayload,
} from '@/lib/contactSubmission';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const payload: ContactSubmissionPayload = await request.json();
    const {
      fullName,
      companyName,
      email,
      whatsapp,
      service,
      budget,
      deadline,
      description,
      hasDesign,
    } = payload;

    const client = await clientPromise;
    const db = client.db("webinnovation");
    const contactCollection = db.collection(CONTACT_SUBMISSION_COLLECTION);

    await contactCollection.insertOne(
      buildContactSubmissionDocument(payload)
    );

    const data = await resend.emails.send({
      from: 'CraftedMart Agency <info@craftedmartagency.com>',
      to: 'developer.shakil.ctg@gmail.com',
      replyTo: email,
      subject: `New Lead: ${fullName} (${service || 'Web Project'})`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e1e1e1; border-radius: 10px; background-color: #ffffff;">
          <h2 style="color: #0d9488; text-align: center; border-bottom: 2px solid #0d9488; padding-bottom: 10px;">New Consultation Request</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr><td style="padding: 10px; border-bottom: 1px solid #eee; background: #f9fafb;"><strong>Full Name:</strong></td><td style="padding: 10px; border-bottom: 1px solid #eee;">${fullName}</td></tr>
            <tr><td style="padding: 10px; border-bottom: 1px solid #eee; background: #f9fafb;"><strong>Company Name:</strong></td><td style="padding: 10px; border-bottom: 1px solid #eee;">${companyName || 'N/A'}</td></tr>
            <tr><td style="padding: 10px; border-bottom: 1px solid #eee; background: #f9fafb;"><strong>Email:</strong></td><td style="padding: 10px; border-bottom: 1px solid #eee;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding: 10px; border-bottom: 1px solid #eee; background: #f9fafb;"><strong>WhatsApp:</strong></td><td style="padding: 10px; border-bottom: 1px solid #eee;"><a href="https://wa.me/${whatsapp}">${whatsapp}</a></td></tr>
            <tr><td style="padding: 10px; border-bottom: 1px solid #eee; background: #f9fafb;"><strong>Service Needed:</strong></td><td style="padding: 10px; border-bottom: 1px solid #eee;">${service}</td></tr>
            <tr><td style="padding: 10px; border-bottom: 1px solid #eee; background: #f9fafb;"><strong>Estimated Budget:</strong></td><td style="padding: 10px; border-bottom: 1px solid #eee;">${budget}</td></tr>
            <tr><td style="padding: 10px; border-bottom: 1px solid #eee; background: #f9fafb;"><strong>Project Deadline:</strong></td><td style="padding: 10px; border-bottom: 1px solid #eee;">${deadline || 'N/A'}</td></tr>
            <tr><td style="padding: 10px; border-bottom: 1px solid #eee; background: #f9fafb;"><strong>Has Design?</strong></td><td style="padding: 10px; border-bottom: 1px solid #eee;">${hasDesign}</td></tr>
            <tr><td style="padding: 10px; border-bottom: 1px solid #eee; background: #f9fafb;"><strong>Project Description:</strong></td><td style="padding: 10px; border-bottom: 1px solid #eee;">${description}</td></tr>
          </table>
          
          <p style="margin-top: 30px; font-size: 12px; color: #888; text-align: center;">Submitted directly from CraftedMart Agency Website</p>
        </div>
      `,
    });

    return NextResponse.json(data);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: 'Failed to send email: ' + errorMessage }, 
      { status: 500 }
    );
  }
}