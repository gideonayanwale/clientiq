import { createClient } from 'jsr:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface AIQuestionRequest {
  sessionId: string;
  currentPhase: number;
  previousAnswers: Array<{
    questionId: string;
    questionText: string;
    answerText: string | null;
    isSkipped: boolean;
    isAiGenerated: boolean;
  }>;
  lastAnswer: {
    questionId: string;
    questionText: string;
    answerText: string | null;
    isSkipped: boolean;
  };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const request: AIQuestionRequest = await req.json();
    const { lastAnswer, previousAnswers, currentPhase } = request;

    // If the last answer was skipped, don't generate follow-up
    if (lastAnswer.isSkipped || !lastAnswer.answerText) {
      return new Response(
        JSON.stringify({
          hasFollowUp: false,
          shouldSkipToNext: false,
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    // Call OpenAI to determine if follow-up is needed
    const openaiApiKey = Deno.env.get('OPENAI_API_KEY');
    if (!openaiApiKey) {
      throw new Error('OpenAI API key not configured');
    }

    // Build context from previous answers
    const context = previousAnswers
      .filter((a) => !a.isSkipped && a.answerText)
      .map((a) => `Q: ${a.questionText}\nA: ${a.answerText}`)
      .join('\n\n');

    const prompt = `You are an expert business analyst conducting a client discovery interview. 

Context from previous answers:
${context}

Latest question and answer:
Q: ${lastAnswer.questionText}
A: ${lastAnswer.answerText}

Current phase: ${currentPhase} (1=Business & Vision, 2=Deep Dive, 3=Scoping & Proposal)

Based on this answer, determine if a follow-up question would help gather more valuable information. Follow-up questions should:
1. Clarify ambiguous or vague responses
2. Dig deeper into interesting details
3. Explore implications or consequences
4. Be conversational and natural
5. Maximum 1 follow-up per answer (don't over-question)

Respond in JSON format:
{
  "hasFollowUp": boolean,
  "followUpQuestion": {
    "text": "the follow-up question",
    "type": "text" or "textarea"
  } or null
}

Only generate a follow-up if it would genuinely add value. If the answer is clear and complete, return hasFollowUp: false.`;

    const openaiResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant that generates follow-up questions for client discovery. Always respond with valid JSON.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 300,
      }),
    });

    if (!openaiResponse.ok) {
      const error = await openaiResponse.text();
      console.error('OpenAI API error:', error);
      // Return no follow-up on error
      return new Response(
        JSON.stringify({
          hasFollowUp: false,
          shouldSkipToNext: false,
        }),
        {
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const openaiData = await openaiResponse.json();
    const aiResponse = JSON.parse(openaiData.choices[0].message.content);

    // Generate unique ID for AI question
    if (aiResponse.hasFollowUp && aiResponse.followUpQuestion) {
      aiResponse.followUpQuestion.id = `${lastAnswer.questionId}_ai_${Date.now()}`;
    }

    return new Response(
      JSON.stringify({
        hasFollowUp: aiResponse.hasFollowUp,
        followUpQuestion: aiResponse.followUpQuestion,
        shouldSkipToNext: false,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error in ai-question-generator:', error);
    return new Response(
      JSON.stringify({
        hasFollowUp: false,
        shouldSkipToNext: false,
        error: error.message,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
