const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface SendResumeLinkRequest {
  clientEmail: string;
  clientName: string;
  resumeToken: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const request: SendResumeLinkRequest = await req.json();
    const { clientEmail, clientName, resumeToken } = request;

    const resumeUrl = `${req.headers.get('origin') || 'https://clientiq.com'}/form?token=${resumeToken}`;

    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Resume Your ClientIQ Discovery Form</title>
</head>
<body style="font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #111827; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background-color: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px; padding: 30px; margin-bottom: 30px;">
    <h1 style="font-size: 24px; font-weight: 300; margin: 0 0 10px 0;">Resume Your Discovery Form</h1>
    <p style="color: #6B7280; margin: 0;">Continue where you left off</p>
  </div>

  <div style="background-color: #FFFFFF; border: 1px solid #E5E7EB; border-radius: 8px; padding: 30px; margin-bottom: 30px;">
    <p style="margin: 0 0 20px 0;">Hi ${clientName},</p>
    <p style="margin: 0 0 20px 0;">Your progress has been saved. Click the button below to continue your ClientIQ discovery form:</p>
    
    <div style="text-align: center; margin: 30px 0;">
      <a href="${resumeUrl}" style="display: inline-block; background-color: #3B82F6; color: #FFFFFF; text-decoration: none; padding: 12px 32px; border-radius: 6px; font-weight: 500;">Resume Form</a>
    </div>

    <p style="margin: 20px 0 0 0; color: #6B7280; font-size: 14px;">Or copy and paste this link into your browser:</p>
    <p style="margin: 5px 0 0 0; color: #3B82F6; font-size: 14px; word-break: break-all;">${resumeUrl}</p>
  </div>

  <div style="text-align: center; padding: 20px; color: #6B7280; font-size: 14px;">
    <p>This link will expire in 30 days.</p>
    <p style="margin-top: 10px;">© 2026 ClientIQ</p>
  </div>
</body>
</html>`;

    // In production, this would use a real email service
    console.log('Resume link email would be sent to:', clientEmail);
    console.log('Resume URL:', resumeUrl);

    // Simulate email sending
    // In production, replace with actual email service

    return new Response(
      JSON.stringify({ success: true, message: 'Resume link sent' }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in send-resume-link:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
