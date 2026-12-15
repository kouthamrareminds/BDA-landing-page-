/**
 * ANTARDRISTI — Leadership Experience Backend (Google Apps Script)
 *
 * Required Script Properties (Project Settings -> Script Properties):
 *   - SPREADSHEET_ID: The Google Spreadsheet ID for "ANTARDRISTI – Leadership Experience 2026"
 *   - SUBMISSION_SECRET: Shared secret matching Cloudflare Pages env var SUBMISSION_SECRET
 */

const SHEET_NAME = 'Participant Responses';

const HEADERS = [
  'Submission ID',
  'Submitted At',
  'Full Name',
  'Email Address',
  'Contact Number',
  'Organisation Name',
  'Question 1',
  'Question 2',
  'Question 3',
  'Question 4',
  'Question 5',
  'Listener Score',
  'Clarifier Score',
  'Connector Score',
  'Mobiliser Score',
  'Leadership Result',
  'Completion Status',
];

const SCORING_MAP = {
  1: { A: 'listener', B: 'clarifier', C: 'connector', D: 'mobiliser' },
  2: { A: 'mobiliser', B: 'listener', C: 'clarifier', D: 'connector' },
  3: { A: 'connector', B: 'mobiliser', C: 'clarifier', D: 'listener' },
  4: { A: 'clarifier', B: 'listener', C: 'mobiliser', D: 'connector' },
  5: { A: 'listener', B: 'connector', C: 'mobiliser', D: 'clarifier' },
};

const IDENTITY_NAMES = {
  listener: 'The Listener',
  clarifier: 'The Clarifier',
  connector: 'The Connector',
  mobiliser: 'The Mobiliser',
};

const IDENTITY_ORDER = ['listener', 'clarifier', 'connector', 'mobiliser'];

/**
 * One-time setup helper: run manually from the Apps Script editor to
 * create and format the "Participant Responses" worksheet.
 */
function setupSheet() {
  const ss = getSpreadsheet_();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#0B1424');
  headerRange.setFontColor('#F1D9A7');
  headerRange.setHorizontalAlignment('left');

  sheet.setFrozenRows(1);
  if (!sheet.getFilter()) {
    sheet.getRange(1, 1, 1, HEADERS.length).createFilter();
  }

  // Format Contact Number column (Column E) as plain text
  sheet.getRange('E:E').setNumberFormat('@');
  sheet.autoResizeColumns(1, HEADERS.length);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
  } catch (_lockErr) {
    return jsonResponse_({
      success: false,
      error: 'Server is busy handling concurrent submissions. Please retry.',
    });
  }

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ success: false, error: 'Empty request body.' });
    }

    let payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (_parseErr) {
      return jsonResponse_({ success: false, error: 'Invalid JSON payload.' });
    }

    const props = PropertiesService.getScriptProperties();
    const expectedSecret = props.getProperty('SUBMISSION_SECRET');
    if (!expectedSecret || payload.secret !== expectedSecret) {
      return jsonResponse_({ success: false, error: 'Unauthorized request.' });
    }

    const validation = validatePayload_(payload);
    if (!validation.valid) {
      return jsonResponse_({ success: false, error: validation.error });
    }

    const clean = validation.data;
    const scoreResult = calculateScores_(clean.answers);

    const ss = getSpreadsheet_();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      setupSheet();
      sheet = ss.getSheetByName(SHEET_NAME);
    }

    // Check for duplicate submissionId in Column A
    const lastRow = sheet.getLastRow();
    if (lastRow >= 2) {
      const existingIds = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (let i = 0; i < existingIds.length; i++) {
        if (String(existingIds[i][0]).trim() === clean.submissionId) {
          return jsonResponse_({
            success: true,
            duplicate: true,
            submissionId: clean.submissionId,
            scores: scoreResult.scores,
            results: scoreResult.results,
          });
        }
      }
    }

    const submittedAt = Utilities.formatDate(
      new Date(),
      'Asia/Kolkata',
      'yyyy-MM-dd HH:mm:ss'
    );

    const rowValues = [
      clean.submissionId,
      submittedAt,
      sanitizeFormula_(clean.fullName),
      sanitizeFormula_(clean.email),
      clean.contactNumber,
      sanitizeFormula_(clean.organisation),
      clean.answers['1'],
      clean.answers['2'],
      clean.answers['3'],
      clean.answers['4'],
      clean.answers['5'],
      scoreResult.scores.listener,
      scoreResult.scores.clarifier,
      scoreResult.scores.connector,
      scoreResult.scores.mobiliser,
      scoreResult.results.join(' & '),
      'Completed',
    ];

    const targetRow = lastRow + 1;
    const rowRange = sheet.getRange(targetRow, 1, 1, HEADERS.length);
    // Ensure Contact Number cell (col 5) is plain text before writing "+91..."
    sheet.getRange(targetRow, 5).setNumberFormat('@');
    rowRange.setValues([rowValues]);

    return jsonResponse_({
      success: true,
      submissionId: clean.submissionId,
      scores: scoreResult.scores,
      results: scoreResult.results,
    });
  } catch (_err) {
    return jsonResponse_({
      success: false,
      error: 'Failed to store response. Please retry.',
    });
  } finally {
    lock.releaseLock();
  }
}

function getSpreadsheet_() {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!spreadsheetId) {
    throw new Error('SPREADSHEET_ID script property is not configured.');
  }
  return SpreadsheetApp.openById(spreadsheetId);
}

function validatePayload_(payload) {
  if (!payload || typeof payload !== 'object') {
    return { valid: false, error: 'Invalid payload.' };
  }

  const submissionId = String(payload.submissionId || '').trim();
  if (!submissionId || submissionId.length > 64) {
    return { valid: false, error: 'Invalid submissionId.' };
  }

  const fullName = String(payload.fullName || '').trim().replace(/\s+/g, ' ');
  if (fullName.length < 2 || fullName.length > 120) {
    return { valid: false, error: 'Invalid full name.' };
  }

  const email = String(payload.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { valid: false, error: 'Invalid email address.' };
  }

  const contactNumber = String(payload.contactNumber || '').replace(/[\s()-]/g, '').trim();
  const isIndian = /^\+91[6-9]\d{9}$/.test(contactNumber);
  const isIntl = /^\+[1-9]\d{7,14}$/.test(contactNumber);
  if (!isIndian && !isIntl) {
    return { valid: false, error: 'Invalid contact number.' };
  }

  const organisation = String(payload.organisation || '').trim().replace(/\s+/g, ' ');
  if (organisation.length < 2 || organisation.length > 160) {
    return { valid: false, error: 'Invalid organisation name.' };
  }

  const answers = payload.answers;
  if (!answers || typeof answers !== 'object') {
    return { valid: false, error: 'Missing answers.' };
  }

  const cleanAnswers = {};
  const validOptions = ['A', 'B', 'C', 'D'];
  for (let q = 1; q <= 5; q++) {
    const key = String(q);
    const val = String(answers[key] || '').trim().toUpperCase();
    if (validOptions.indexOf(val) === -1) {
      return { valid: false, error: 'Invalid or missing answer for Question ' + key + '.' };
    }
    cleanAnswers[key] = val;
  }

  return {
    valid: true,
    data: {
      submissionId: submissionId,
      fullName: fullName,
      email: email,
      contactNumber: contactNumber,
      organisation: organisation,
      answers: cleanAnswers,
    },
  };
}

function calculateScores_(answers) {
  const scores = {
    listener: 0,
    clarifier: 0,
    connector: 0,
    mobiliser: 0,
  };

  for (let q = 1; q <= 5; q++) {
    const option = answers[String(q)];
    const identity = SCORING_MAP[q][option];
    scores[identity] += 1;
  }

  let maxScore = 0;
  for (let i = 0; i < IDENTITY_ORDER.length; i++) {
    const k = IDENTITY_ORDER[i];
    if (scores[k] > maxScore) {
      maxScore = scores[k];
    }
  }

  const results = [];
  for (let i = 0; i < IDENTITY_ORDER.length; i++) {
    const k = IDENTITY_ORDER[i];
    if (scores[k] === maxScore) {
      results.push(IDENTITY_NAMES[k]);
    }
  }

  return { scores: scores, results: results };
}

function sanitizeFormula_(value) {
  const str = String(value || '');
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
