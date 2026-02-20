import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { userId, action, data } = body;

        // For the MVP, simply log the interaction and return highly tailored mock feedback.
        console.log(`[EVENT STORED] User: ${userId} | Action: ${action} | Data:`, data);

        let feedback = "";
        if (action === "quiz_attempt" && data.is_correct === false) {
            if (data.time_spent_seconds < 5) {
                feedback = "You answered very quickly! Take a moment to read the question carefully.";
            } else {
                feedback = "This is a tricky concept. Let's trigger the Adaptive Modal.";
            }
        }

        return NextResponse.json({
            success: true,
            status: "logged",
            instant_feedback: feedback
        });

    } catch (_error) {
        return NextResponse.json({ success: false, error: 'Failed to log interaction' }, { status: 500 });
    }
}
