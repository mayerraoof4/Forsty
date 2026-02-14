import path from 'path';
import { createUserContent, createPartFromUri } from '@google/genai';
import { gemini, geminiModel } from '../config/gemini';
import { AIEvaluationResult, Job } from '../types';

// Helper to get MIME type from file path
function getMimeType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  const mimeTypes: Record<string, string> = {
    '.pdf': 'application/pdf',
    '.doc': 'application/msword',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    '.txt': 'text/plain',
  };
  return mimeTypes[ext] || 'application/octet-stream';
}

export class GeminiService {
  /**
   * Upload resume file to Gemini Files API
   */
  static async uploadFile(filePath: string): Promise<string> {
    if (!gemini) {
      throw new Error('Gemini client not initialized. Please set GEMINI_API_KEY in your .env file.');
    }

    try {
      const mimeType = getMimeType(filePath);
      const file = await gemini.files.upload({
        file: filePath,
        config: { mimeType },
      });

      // Use URI for referencing in generateContent (prefer uri, fallback to name)
      const fileRef = file.uri || file.name;
      if (!fileRef) {
        throw new Error('Gemini file upload did not return a URI or name');
      }
      return fileRef;
    } catch (error) {
      console.error('Gemini file upload error details:', JSON.stringify(error, null, 2));
      throw new Error(`Failed to upload file to Gemini: ${error instanceof Error ? error.message : String(error)}`);
    }
  }

  /**
   * Evaluate resume against job requirements using the uploaded file reference
   */
  static async evaluateResume(
    fileRef: string,
    job: Job
  ): Promise<AIEvaluationResult> {
    if (!gemini) {
      throw new Error('Gemini client not initialized. Please set GEMINI_API_KEY in your .env file.');
    }

    try {
      const prompt = `Evaluate this candidate's resume against the following job requirements:

Job Title: ${job.title}
Requirements: ${job.requirements}
Description: ${job.description}
Location: ${job.location}

Please provide:
1. A score from 1-10 (10 being perfect match)
2. Brief feedback (2-3 sentences) explaining the score

Focus on:
- Relevant skills and experience
- Education background
- Cultural fit indicators
- Years of experience match

Format your response as JSON only, no other text:
{
  "score": <number>,
  "feedback": "<string>"
}`;

      const response = await gemini.models.generateContent({
        model: geminiModel,
        contents: createUserContent([
          createPartFromUri(fileRef, 'application/pdf'),
          prompt,
        ]),
        config: {
          temperature: 0.3,
          responseMimeType: 'application/json',
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Empty response from Gemini');
      }

      const result = JSON.parse(responseText) as AIEvaluationResult;

      // Validate score is between 1-10
      if (result.score < 1 || result.score > 10) {
        result.score = Math.max(1, Math.min(10, result.score));
      }

      return result;
    } catch (error) {
      console.error('Gemini evaluation error:', error);
      throw new Error('Failed to evaluate resume');
    }
  }
}
