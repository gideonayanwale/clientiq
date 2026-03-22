const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface PRDGenerationRequest {
  submissionId: string;
  clientName: string;
  clientEmail: string;
  allAnswers: Array<{
    questionId: string;
    questionText: string;
    answerText: string | null;
    isSkipped: boolean;
    isAiGenerated: boolean;
  }>;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const request: PRDGenerationRequest = await req.json();
    const { clientName, allAnswers } = request;

    // Build comprehensive context from all answers
    const answeredQuestions = allAnswers
      .filter((a) => !a.isSkipped && a.answerText)
      .map((a) => `Q: ${a.questionText}\nA: ${a.answerText}`)
      .join('\n\n');

    const skippedCount = allAnswers.filter((a) => a.isSkipped).length;

    const prompt = `You are an expert product manager creating a comprehensive Product Requirements Document (PRD) based on a client discovery interview.

Client Name: ${clientName}

Discovery Interview Responses:
${answeredQuestions}

Note: ${skippedCount} questions were skipped by the client.

Generate a detailed, professional PRD that includes:

1. PROJECT OVERVIEW
   - Business name and description
   - Problem statement
   - Target users
   - Value proposition

2. GOALS & SUCCESS METRICS
   - Short-term goals (3-6 months)
   - Long-term goals (1-2 years)
   - Success criteria

3. PRODUCT VISION
   - Product type (website/web app/platform)
   - Core features (must-haves)
   - Nice-to-have features
   - User types and personas

4. USER EXPERIENCE
   - Main user journeys
   - Key screens/pages
   - Onboarding requirements
   - Critical user actions

5. DESIGN & BRANDING
   - Design style and preferences
   - Brand guidelines status
   - Visual references

6. TECHNICAL REQUIREMENTS
   - Authentication needs
   - Core functionality
   - Data requirements
   - Integrations
   - Performance expectations
   - Mobile responsiveness

7. BUSINESS REQUIREMENTS
   - Monetization model
   - Timeline and deadlines
   - Budget considerations
   - MVP vs full product scope

8. RISKS & CONSIDERATIONS
   - Identified risks
   - Technical challenges
   - Business constraints

9. RECOMMENDED NEXT STEPS
   - Immediate actions
   - Phase 1 priorities
   - Long-term roadmap

Format the PRD in clear, professional markdown. Be specific and actionable. If information is missing, note it as "To be determined" rather than making assumptions.`;

    const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
    if (!openaiApiKey) {
      throw new Error('OpenAI API key not configured');
    }

    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          {
            role: 'system',
            content: 'You are an expert product manager who creates comprehensive, actionable PRDs.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 3000,
      }),
    });

    if (!openaiResponse.ok) {
      const error = await openaiResponse.text();
      console.error('OpenAI API error:', error);
      throw new Error(`OpenAI API error: ${error}`);
    }

    const openaiData = await openaiResponse.json();
    const prd = openaiData.choices[0].message.content;

    return new Response(
      JSON.stringify({ prd }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in prd-generator:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
