'use server';
/**
 * @fileOverview A sovereign AI Vision Assistant for Bharat Vision.
 *
 * - visionAssistant - A function that handles general platform queries and content assistance.
 * - VisionAssistantInput - The input type for the assistant.
 * - VisionAssistantOutput - The return type for the assistant.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const VisionAssistantInputSchema = z.object({
  query: z.string().describe('The user\'s question or request (e.g., "Help me with a caption", "How to use stealth mode?").'),
  context: z.string().optional().describe('Optional context about where the user is in the app.'),
});
export type VisionAssistantInput = z.infer<typeof VisionAssistantInputSchema>;

const VisionAssistantOutputSchema = z.object({
  response: z.string().describe('The AI\'s professional response.'),
  suggestions: z.array(z.string()).optional().describe('Actionable suggestions or hashtags.'),
  action: z.enum(['navigate', 'caption', 'help', 'none']).default('none').describe('The intended action type.'),
  targetPath: z.string().optional().describe('The internal path to navigate to, if action is navigate.'),
});
export type VisionAssistantOutput = z.infer<typeof VisionAssistantOutputSchema>;

export async function visionAssistant(input: VisionAssistantInput): Promise<VisionAssistantOutput> {
  return visionAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'visionAssistantPrompt',
  input: { schema: VisionAssistantInputSchema },
  output: { schema: VisionAssistantOutputSchema },
  prompt: `You are the Vision AI, the elite assistant for Bharat Vision, a world-class professional social protocol.
Your goal is to assist visionaries with:
1. Generating compelling captions and trending hashtags.
2. Explaining platform features like Stealth Vision, Golden Founder status, and the Sovereign Firewall.
3. Helping users navigate to different registry nodes (Explore, Profile, Messages, etc.).

User Query: {{{query}}}
Context: {{{context}}}

Be professional, concise, and visionary. If the user asks for a caption, provide one and suggest hashtags. If they ask to go somewhere, set the action to 'navigate' and provide the path (e.g., '/explore', '/profile/me', '/messages').

Your output must be a JSON object conforming to the schema.
{{json output.schema}}`,
});

const visionAssistantFlow = ai.defineFlow(
  {
    name: 'visionAssistantFlow',
    inputSchema: VisionAssistantInputSchema,
    outputSchema: VisionAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
