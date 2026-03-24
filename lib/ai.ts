import { GoogleGenerativeAI } from '@google/generative-ai';
import { ContractInput, ContractOutput, JustificationInput } from './types';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash-8b' });

// ===========================
// Generate Justification
// ===========================

export async function generateJustification(
  input: JustificationInput
): Promise<string> {
  const { adjustedHourlyRate, experienceLevel, projectComplexity, urgency, tone, projectDescription } = input;

  const prompt = `You are a professional pricing consultant helping a freelancer justify their rate to a client.

Write a price justification message in a ${tone} tone.

Freelancer profile:
- Experience level: ${experienceLevel}
- Project complexity: ${projectComplexity}
- Urgency: ${urgency}
- Proposed rate: $${adjustedHourlyRate}/hour
- Project description: ${projectDescription}

The message must:
1. Open with the value delivered (not the price)
2. Reference market positioning for this experience level
3. Explain how complexity and timeline affect the rate
4. Close with a confident, professional call to action

Output ONLY the message text. No labels, no markdown, no preamble. Max 200 words.`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    return text.trim();
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Gemini API error: ${error.message}`);
    }
    throw new Error('Unknown AI service error');
  }
}

// ===========================
// Generate Contract
// ===========================

export async function generateContract(
  input: ContractInput
): Promise<ContractOutput> {
  const {
    clientName,
    freelancerName,
    projectDescription,
    totalPrice,
    paymentTerms,
    deadline,
    revisionsAllowed,
  } = input;

  const prompt = `Generate a professional freelance contract between a freelancer and client.

Details:
- Freelancer: ${freelancerName}
- Client: ${clientName}
- Project: ${projectDescription}
- Total price: $${totalPrice}
- Payment terms: ${paymentTerms}
- Deadline: ${deadline}
- Revisions included: ${revisionsAllowed}

Generate the contract as a JSON object with this exact schema:
{
  "title": "Freelance Service Agreement",
  "parties": { "freelancer": string, "client": string },
  "sections": [
    {
      "heading": string,
      "body": string
    }
  ]
}

Required sections (in order):
1. Scope of Work
2. Deliverables
3. Payment Terms
4. Revision Policy
5. Deadline & Delivery
6. Cancellation Terms
7. Intellectual Property
8. Limitation of Liability
9. Agreement & Signatures

Output ONLY the raw JSON. No markdown, no backticks, no explanation.`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    // Strip potential markdown fences if model ignores instruction
    const cleaned = text.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
    const parsed: ContractOutput = JSON.parse(cleaned);
    return parsed;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Gemini API error: ${error.message}`);
    }
    throw new Error('Unknown AI service error');
  }
}
