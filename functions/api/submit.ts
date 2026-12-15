interface Env {
  APPS_SCRIPT_URL?: string;
  SUBMISSION_SECRET?: string;
}

interface IncomingPayload {
  submissionId?: string;
  fullName?: string;
  email?: string;
  contactNumber?: string;
  organisation?: string;
  answers?: Record<string, string>;
}

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;

  if (!env.APPS_SCRIPT_URL || !env.SUBMISSION_SECRET) {
    return new Response(
      JSON.stringify({
        success: false,
        error: 'Server submission endpoint is not configured.',
      }),
      { status: 500, headers: JSON_HEADERS }
    );
  }

  let body: IncomingPayload;
  try {
    body = (await request.json()) as IncomingPayload;
  } catch {
    return new Response(
      JSON.stringify({
        success: false,
        error: 'Invalid request payload.',
      }),
      { status: 400, headers: JSON_HEADERS }
    );
  }

  if (!body || typeof body.submissionId !== 'string' || !body.submissionId.trim()) {
    return new Response(
      JSON.stringify({
        success: false,
        error: 'Missing submissionId.',
      }),
      { status: 400, headers: JSON_HEADERS }
    );
  }

  try {
    const upstreamResponse = await fetch(env.APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      redirect: 'follow',
      body: JSON.stringify({
        ...body,
        secret: env.SUBMISSION_SECRET,
      }),
    });

    const rawText = await upstreamResponse.text();
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return new Response(
        JSON.stringify({
          success: false,
          error: 'Unexpected response from data storage service. Please retry.',
        }),
        { status: 502, headers: JSON_HEADERS }
      );
    }

    const status = parsed.success === true ? 200 : upstreamResponse.ok ? 400 : upstreamResponse.status;
    return new Response(JSON.stringify(parsed), {
      status,
      headers: JSON_HEADERS,
    });
  } catch {
    return new Response(
      JSON.stringify({
        success: false,
        error: 'Unable to reach data storage service. Please retry.',
      }),
      { status: 502, headers: JSON_HEADERS }
    );
  }
};
