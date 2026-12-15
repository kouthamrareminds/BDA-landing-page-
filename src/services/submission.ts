import type { CompleteAnswersMap, ScoresMap } from '../utils/scoring';
import type { ParticipantInfo } from '../utils/validation';

export interface SubmissionPayload {
  submissionId: string;
  fullName: string;
  email: string;
  contactNumber: string;
  organisation: string;
  answers: CompleteAnswersMap;
}

export interface SubmissionResponse {
  success: boolean;
  submissionId: string;
  scores?: ScoresMap;
  results?: string[];
  duplicate?: boolean;
  error?: string;
}

export function createSubmissionPayload(
  submissionId: string,
  participant: ParticipantInfo,
  answers: CompleteAnswersMap
): SubmissionPayload {
  return {
    submissionId,
    fullName: participant.fullName,
    email: participant.email,
    contactNumber: participant.contactNumber,
    organisation: participant.organisation,
    answers,
  };
}

export async function submitAssessment(payload: SubmissionPayload): Promise<SubmissionResponse> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch('/api/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    let data: SubmissionResponse | null = null;
    try {
      data = (await response.json()) as SubmissionResponse;
    } catch {
      data = null;
    }

    if (!response.ok || !data || !data.success) {
      throw new Error(
        data?.error ||
          `Unable to record your response (status ${response.status}). Please retry.`
      );
    }

    return data;
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('The connection timed out. Please check your internet and retry.');
    }
    if (err instanceof Error) {
      throw err;
    }
    throw new Error('Network error while saving your response. Please retry.');
  } finally {
    window.clearTimeout(timeoutId);
  }
}
