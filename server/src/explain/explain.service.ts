import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class ExplainService {
  private client: OpenAI;

  constructor() {
    this.client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  async explainCode(code: string, language = 'javascript') {
    const prompt = `You are a helpful assistant that explains code. Language: ${language}.
Explain the following code snippet clearly for a beginner (short paragraphs, bullet points if needed):

\`\`\`${language}
${code}
\`\`\``;

    const response = await this.client.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are a helpful code explainer.' },
        { role: 'user', content: prompt },
      ],
      max_tokens: 800,
    });

    const text = response.choices?.[0]?.message?.content ?? '';
    return text;
  }
}
