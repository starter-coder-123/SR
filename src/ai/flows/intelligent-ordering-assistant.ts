'use server';

/**
 * @fileOverview An intelligent ordering assistant AI agent.
 *
 * - intelligentOrderingAssistant - A function that handles the intelligent order taking process.
 * - IntelligentOrderingAssistantInput - The input type for the intelligentOrderingAssistant function.
 * - IntelligentOrderingAssistantOutput - The return type for the intelligentOrderingAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MenuItemSchema = z.object({
  name: z.string(),
  price: z.number(),
  category: z.string(),
  subCategory: z.string(),
  meal: z.string().nullable(),
  available: z.boolean(),
  special: z.boolean(),
  name_lower: z.string(),
});

export type MenuItem = z.infer<typeof MenuItemSchema>;

const IntelligentOrderingAssistantInputSchema = z.object({
  orderRequest: z.string().describe('The user\u2019s voice order request.'),
  menu: z.array(MenuItemSchema).describe('The current menu items.'),
});
export type IntelligentOrderingAssistantInput = z.infer<
  typeof IntelligentOrderingAssistantInputSchema
>;

const IntelligentOrderingAssistantOutputSchema = z.object({
  orderConfirmation: z
    .string()
    .describe('The final order confirmation string to read back to the user.'),
});
export type IntelligentOrderingAssistantOutput = z.infer<
  typeof IntelligentOrderingAssistantOutputSchema
>;

export async function intelligentOrderingAssistant(
  input: IntelligentOrderingAssistantInput
): Promise<IntelligentOrderingAssistantOutput> {
  return intelligentOrderingAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentOrderingAssistantPrompt',
  input: {schema: IntelligentOrderingAssistantInputSchema},
  output: {schema: IntelligentOrderingAssistantOutputSchema},
  prompt: `You are an intelligent restaurant ordering assistant. Your job is to take a customer order and create a confirmation string.

  Here is the customer's order request: {{{orderRequest}}}

  Here is the current menu:
  {{#each menu}}
  - {{name}} (Category: {{category}}, SubCategory: {{subCategory}}, Price: {{price}})
  {{/each}}

  Identify the items the customer wants to order from the menu.

  If the customer is unclear about the quantity of items, ask the user to clarify the quantity of the items.

  Construct a final order confirmation string that lists the items and quantities ordered.
  `,
});

const intelligentOrderingAssistantFlow = ai.defineFlow(
  {
    name: 'intelligentOrderingAssistantFlow',
    inputSchema: IntelligentOrderingAssistantInputSchema,
    outputSchema: IntelligentOrderingAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

