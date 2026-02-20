import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { concept, context } = body;

        // In a real app, this would call OpenAI/Anthropic via LangChain.
        // For the hackathon MVP, we mock the latency and response.

        // Simulate AI thinking time
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Simple heuristc branching
        let explanation = "";
        if (context === "failed_quiz") {
            explanation = `Let's look at ${concept} differently. Imagine it's like a factory assembly line. If one machine breaks down, the whole line stops.`;
        } else {
            explanation = `Based on your high mastery, let's explore advanced applications of ${concept}.`;
        }

        return NextResponse.json({
            success: true,
            data: {
                concept,
                explanation,
                analogy: "The vending machine analogy (breaking down a larger bill).",
                follow_up_question: `If you understand ${concept}, how would you apply it to a new scenario?`
            }
        });

    } catch (_error) {
        return NextResponse.json({ success: false, error: 'Failed to generate explanation' }, { status: 500 });
    }
}
