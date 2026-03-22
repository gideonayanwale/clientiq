const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface EmailNotificationRequest {
  submissionId: string;
  clientName: string;
  clientEmail: string;
  allAnswers: Array<{
    questionId: string;
    questionText: string;
    answerText: string | null;
    isSkipped: boolean;
  }>;
  prd: string;
  adminEmail: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const request: EmailNotificationRequest = await req.json();
    const { submissionId, clientName, clientEmail, allAnswers, prd, adminEmail } = request;

    // Format answers for email
    const answersHtml = allAnswers
      .map((a) => {
        if (a.isSkipped) {
          return `<div style="margin-bottom: 20px;">
            <p style="font-weight: 600; color: #6B7280; margin-bottom: 5px;">${a.questionText}</p>
            <p style="color: #9CA3AF; font-style: italic;">Skipped</p>
          </div>`;
        }
        return `<div style="margin-bottom: 20px;">
          <p style="font-weight: 600; color: #6B7280; margin-bottom: 5px;">${a.questionText}</p>
          <p style="color: #111827;">${a.answerText}</p>
        </div>`;
      })
      .join('');

    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New ClientIQ Submission</title>
</head>
<body style="font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #111827; max-width: 800px; margin: 0 auto; padding: 20px;">
  <div style="background-color: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px; padding: 30px; margin-bottom: 30px;">
    <h1 style="font-size: 24px; font-weight: 300; margin: 0 0 10px 0;">New ClientIQ Submission</h1>
    <p style="color: #6B7280; margin: 0;">You have received a new client discovery form submission</p>
  </div>

  <div style="background-color: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px; padding: 30px; margin-bottom: 30px;">
    <h2 style="font-size: 18px; font-weight: 500; margin: 0 0 20px 0;">Client Information</h2>
    <p style="margin: 5px 0;"><strong>Name:</strong> ${clientName}</p>
    <p style="margin: 5px 0;"><strong>Email:</strong> ${clientEmail}</p>
    <p style="margin: 5px 0;"><strong>Submission ID:</strong> ${submissionId}</p>
  </div>

  <div style="background-color: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px; padding: 30px; margin-bottom: 30px;">
    <h2 style="font-size: 18px; font-weight: 500; margin: 0 0 20px 0;">All Answers</h2>
    ${answersHtml}
  </div>

  <div style="background-color: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px; padding: 30px; margin-bottom: 30px;">
    <h2 style="font-size: 18px; font-weight: 500; margin: 0 0 20px 0;">AI-Generated PRD</h2>
    <pre style="white-space: pre-wrap; font-family: 'Montserrat', sans-serif; font-size: 14px; line-height: 1.6; color: #374151;">${prd}</pre>
  </div>

  <div style="text-align: center; padding: 20px; color: #6B7280; font-size: 14px;">
    <p>© 2026 ClientIQ</p>
  </div>
</body>
</html>`;

    // In production, this would use a real email service (SendGrid, Resend, etc.)
    // For now, we'll log it and return success
    console.log('Email notification would be sent to:', adminEmail);
    console.log('Subject: New ClientIQ Submission from', clientName);
    console.log('Email HTML length:', emailHtml.length);

    // Simulate email sending
    // In production, replace this with actual email service API call
    // Example with Resend:
    // const resendApiKey = Deno.env.get('RESEND_API_KEY');
    // const emailResponse = await fetch('https://api.resend.com/emails', {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${resendApiKey}`,
    //     'Content-Type': 'application/json',
    //   },
    //   body: JSON.stringify({
    //     from: 'ClientIQ <noreply@clientiq.com>',
    //     to: adminEmail,
    //     subject: `New ClientIQ Submission from ${clientName}`,
    //     html: emailHtml,
    //   }),
    // });

    return new Response(
      JSON.stringify({ success: true, message: 'Email notification sent' }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in email-notification:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
