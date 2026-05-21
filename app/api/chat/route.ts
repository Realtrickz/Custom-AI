import { NextResponse } from 'next/server';
import { OpenAI } from 'openai';

// Load your AWS instance IP safely from the environment matrix
const awsIp = process.env.NEXT_PUBLIC_AWS_INFERENCE_IP;

const localEngine = new OpenAI({
  baseURL: `http://${awsIp}/v1`,
  apiKey: 'wayde-corps-secure-token', // Placeholder string to satisfy SDK requirements
});

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    // Fire the inference request straight across the web to Qwen 2.5
    const response = await localEngine.chat.completions.create({
      model: 'Qwen/Qwen2.5-7B-Instruct', // Must match your active script choice
      messages: [
        {
          role: 'system',
          content:
            'You are a professional corporate enterprise AI assistant powered by the secure Wayde Corps cloud matrix infrastructure.',
        },
        ...messages,
      ],
      temperature: 0.5,
    });

    return NextResponse.json({ text: response.choices[0].message.content });
  } catch (error: any) {
    console.error('AI Bridge Failure Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
