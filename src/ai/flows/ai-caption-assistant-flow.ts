'use server';
/**
 * @fileOverview An AI-powered caption assistant for social media posts.
 *
 * - suggestCaptions - A function that suggests compelling captions, keywords, emojis, and hashtags.
 * - AICaptionAssistantInput - The input type for the suggestCaptions function.
 * - AICaptionAssistantOutput - The return type for the suggestCaptions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AICaptionAssistantInputSchema = z.object({
  postText: z.string().describe('The main text content of the social media post.'),
  mediaDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo or video of the post content, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AICaptionAssistantInput = z.infer<typeof AICaptionAssistantInputSchema>;

const AICaptionAssistantOutputSchema = z.object({
  suggestedCaptions: z.array(z.string()).describe('A list of 3-5 compelling caption suggestions for the post.'),
  keywords: z.array(z.string()).describe('A list of 5-10 relevant keywords related to the post content.'),
  emojis: z.array(z.string()).describe('A list of 3-5 relevant emojis to enhance the post.'),
  hashtags: z.array(z.string()).describe('A list of 3-5 trending and relevant hashtags for the post.'),
});
export type AICaptionAssistantOutput = z.infer<typeof AICaptionAssistantOutputSchema>;

export async function suggestCaptions(input: AICaptionAssistantInput): Promise<AICaptionAssistantOutput> {
  return aiCaptionAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCaptionAssistantPrompt',
  input: { schema: AICaptionAssistantInputSchema },
  output: { schema: AICaptionAssistantOutputSchema },
  prompt: `You are an AI-powered caption assistant for a social media platform called Bharat Vision. Your goal is to help users create compelling posts by suggesting creative captions, relevant keywords, emojis, and trending hashtags based on the provided content.

Analyze the following post content:

Text Content: {{{postText}}}
{{#if mediaDataUri}}
Media: {{media url=mediaDataUri}}
{{/if}}

Provide 3-5 distinct caption suggestions.
Identify 5-10 relevant keywords.
Suggest 3-5 relevant emojis.
Generate 3-5 trending hashtags.

Your output must be a JSON object conforming to the following schema, including only the fields specified in the schema:
{{json output.schema}}`,
});

const aiCaptionAssistantFlow = ai.defineFlow(
  {
    name: 'aiCaptionAssistantFlow',
    inputSchema: AICaptionAssistantInputSchema,
    outputSchema: AICaptionAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
