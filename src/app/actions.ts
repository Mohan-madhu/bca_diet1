"use server";

import { generateExpertResponse } from "@/ai/flows/generate-expert-response";
import { z } from "zod";

const UserMessageSchema = z.string().min(1, "Message cannot be empty.");

export async function handleUserMessage(userInput: string): Promise<string> {
  try {
    const validatedInput = UserMessageSchema.parse(userInput);

    const result = await generateExpertResponse({ userInput: validatedInput });

    return result.expertResponse;
  } catch (error) {
    console.error("Error in handleUserMessage:", error);
    if (error instanceof z.ZodError) {
      return "Invalid input.";
    }
    // Don't expose internal errors to the client
    return "An unexpected error occurred. Please try again.";
  }
}
