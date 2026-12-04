/**
 * Google Apps Script — WhatsApp Click Logger & Email Notifier
 * For: sandhyaarorafitness.com (/scripts/whatsapp-tracker.js)
 *
 * HOW TO DEPLOY (2 minutes):
 * 1. Create a new Google Sheet (or open your existing Leads Google Sheet) -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs (replacing the empty myFunction template).
 * 3. Replace 'YOUR_EMAIL@gmail.com' below with YOUR email address.
 * 4. Click Save, then select `testWhatsAppAlert` from the function dropdown and click Run once
 *    to authorize Google Sheets + Gmail permissions and confirm you receive the test email.
 * 5. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 6. Copy the Web App URL (ends with /exec) and paste it into `WHATSAPP_TRACKER_URL`
 *    at the top of /scripts/whatsapp-tracker.js in your website repository.
 *
 * OPTIONAL DAILY DIGEST:
 * - If you also want a 9 PM daily summary email, go to Triggers (clock icon) -> Add Trigger:
 *   Function: `sendDailyWhatsAppDigest`, Event source: Time-driven, Day timer, 9pm to 10pm.
 */

const NOTIFY_EMAIL = 'YOUR_EMAIL@gmail.com';
const SHEET_NAME = 'WhatsApp_Clicks';
const TIMEZONE = 'Asia/Kolkata';
const SEND_INSTANT_EMAIL = true;

const HEADERS = [
  'Timestamp (IST)',
  'Page Title',
  'Page URL',
  'Page Path',
  'Placement',
  'Button / CTA',
  'Pre-filled Message',
  'UTM Source',
  'UTM Medium',
  'UTM Campaign',
  'Referrer',
  'Device',
  'Viewport',
  'WhatsApp Link',
  'Click ID',
];

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: 'Sandhya Arora Fitness WhatsApp Tracker' })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const data = extractPayload_(e);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getOrCreateSheet_(ss);

    const now = new Date();
    const istTime = Utilities.formatDate(now, TIMEZONE, 'yyyy-MM-dd HH:mm:ss');

    const row = [
      istTime,
      data.page_title || '',
      data.page_url || '',
      data.page_path || '',
      data.placement || '',
      data.button_label || '',
      data.wa_message || '',
      data.utm_source || '',
      data.utm_medium || '',
      data.utm_campaign || '',
      data.referrer || '',
      data.device_type || '',
      data.viewport || '',
      data.wa_url || '',
      data.click_id || '',
    ];

    sheet.appendRow(row);

    if (SEND_INSTANT_EMAIL && isValidEmail_(NOTIFY_EMAIL)) {
      sendInstantAlertEmail_(ss.getUrl(), istTime, data, sheet.getLastRow() - 1);
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/**
 * Run this once manually from the Apps Script editor to grant permissions
 * and verify your Google Sheet row + instant email delivery.
 */
function testWhatsAppAlert() {
  const fakeEvent = {
    parameter: {
      event_type: 'whatsapp_click',
      click_id: 'wa_test_' + Date.now(),
      page_title: 'Test Page — Sandhya Arora Fitness',
      page_url: 'https://sandhyaarorafitness.com/pricing/',
      page_path: '/pricing/',
      placement: 'pricing_card',
      button_label: '5 Days a Week — Enquire Now',
      wa_message: 'Hi Sandhya, I am interested in the 5 days a week online training package.',
      utm_source: 'instagram',
      utm_medium: 'bio',
      utm_campaign: 'test_verification',
      referrer: 'https://www.instagram.com/',
      device_type: 'Mobile',
      viewport: '390x844',
      wa_url: 'https://wa.me/918882629003',
    },
  };
  const result = doPost(fakeEvent);
  Logger.log(result.getContent());
}

/**
 * Optional: attach to a daily Time-driven trigger (e.g., 9 PM - 10 PM IST)
 * to receive a summary of all WhatsApp clicks recorded today.
 */
function sendDailyWhatsAppDigest() {
  if (!isValidEmail_(NOTIFY_EMAIL)) return;

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet || sheet.getLastRow() <= 1) return;

  const todayPrefix = Utilities.formatDate(new Date(), TIMEZONE, 'yyyy-MM-dd');
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length).getValues();
  const todayRows = rows.filter(function (r) {
    return String(r[0]).indexOf(todayPrefix) === 0;
  });

  if (todayRows.length === 0) return;

  const byPage = {};
  const bySource = {};
  todayRows.forEach(function (r) {
    const path = r[3] || '/';
    const src = r[7] || r[10] || 'Direct';
    byPage[path] = (byPage[path] || 0) + 1;
    bySource[src] = (bySource[src] || 0) + 1;
  });

  const pageLines = Object.keys(byPage)
    .sort(function (a, b) { return byPage[b] - byPage[a]; })
    .map(function (k) { return '• ' + k + ': ' + byPage[k]; })
    .join('\n');

  const sourceLines = Object.keys(bySource)
    .sort(function (a, b) { return bySource[b] - bySource[a]; })
    .map(function (k) { return '• ' + k + ': ' + bySource[k]; })
    .join('\n');

  const subject = '[SAF Daily Summary] ' + todayRows.length + ' WhatsApp Lead Click(s) on ' + todayPrefix;
  const body =
    'Sandhya Arora Fitness — Daily WhatsApp Click Summary (' + todayPrefix + ')\n\n' +
    'Total WhatsApp clicks today: ' + todayRows.length + '\n' +
    'All-time recorded clicks in Sheet: ' + (sheet.getLastRow() - 1) + '\n\n' +
    'Clicks by Page:\n' + pageLines + '\n\n' +
    'Clicks by Traffic Source:\n' + sourceLines + '\n\n' +
    'Open full tracker sheet:\n' + ss.getUrl();

  MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
}

function extractPayload_(e) {
  if (e && e.parameter && Object.keys(e.parameter).length > 0) {
    return e.parameter;
  }
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_err) {
      return {};
    }
  }
  return {};
}

function getOrCreateSheet_(ss) {
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#0E0E1A');
    headerRange.setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function isValidEmail_(email) {
  return Boolean(
    email &&
      email.indexOf('YOUR_EMAIL') === -1 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  );
}

function escapeHtml_(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sendInstantAlertEmail_(sheetUrl, istTime, data, totalCount) {
  const sourceLabel = data.utm_source
    ? data.utm_source + (data.utm_medium ? ' / ' + data.utm_medium : '') + (data.utm_campaign ? ' (' + data.utm_campaign + ')' : '')
    : data.referrer || 'Direct / None';

  const buttonLabel = data.button_label || 'WhatsApp Button';
  const pagePath = data.page_path || '/';

  const subject = '[SAF WhatsApp Click #' + totalCount + '] ' + buttonLabel + ' — ' + pagePath;

  const plainBody =
    'New WhatsApp Lead Click on Sandhya Arora Fitness\n\n' +
    'Total Clicks Logged: #' + totalCount + '\n' +
    'Time (IST): ' + istTime + '\n' +
    'Page: ' + (data.page_title || pagePath) + '\n' +
    'Page URL: ' + (data.page_url || '') + '\n' +
    'Placement: ' + (data.placement || '') + '\n' +
    'Button Clicked: ' + buttonLabel + '\n' +
    'Pre-filled Message: ' + (data.wa_message || '(none)') + '\n' +
    'Traffic Source: ' + sourceLabel + '\n' +
    'Device: ' + (data.device_type || '') + ' (' + (data.viewport || '') + ')\n\n' +
    'View All Clicks in Google Sheet:\n' + sheetUrl;

  const htmlBody =
    '<div style="font-family:Arial,sans-serif;max-width:600px;color:#0E0E1A;line-height:1.5">' +
    '<div style="background:#0E0E1A;color:#fff;padding:16px 20px;border-radius:10px 10px 0 0">' +
    '<strong style="font-size:16px">New WhatsApp Click Alert (#' + totalCount + ')</strong>' +
    '<div style="font-size:12px;color:#cbd5e1;margin-top:4px">' + escapeHtml_(istTime) + ' IST</div>' +
    '</div>' +
    '<div style="border:1px solid #e2e8f0;border-top:none;padding:18px 20px;border-radius:0 0 10px 10px">' +
    '<table style="width:100%;border-collapse:collapse;font-size:14px">' +
    '<tr><td style="padding:6px 0;color:#64748b;width:145px"><strong>Button / CTA</strong></td><td style="padding:6px 0"><strong>' + escapeHtml_(buttonLabel) + '</strong> (' + escapeHtml_(data.placement || '') + ')</td></tr>' +
    '<tr><td style="padding:6px 0;color:#64748b"><strong>Page</strong></td><td style="padding:6px 0"><a href="' + escapeHtml_(data.page_url || '') + '">' + escapeHtml_(data.page_title || pagePath) + '</a></td></tr>' +
    '<tr><td style="padding:6px 0;color:#64748b"><strong>WhatsApp Message</strong></td><td style="padding:6px 0">' + escapeHtml_(data.wa_message || '(none)') + '</td></tr>' +
    '<tr><td style="padding:6px 0;color:#64748b"><strong>Traffic Source</strong></td><td style="padding:6px 0">' + escapeHtml_(sourceLabel) + '</td></tr>' +
    '<tr><td style="padding:6px 0;color:#64748b"><strong>Device</strong></td><td style="padding:6px 0">' + escapeHtml_(data.device_type || '') + ' (' + escapeHtml_(data.viewport || '') + ')</td></tr>' +
    '</table>' +
    '<div style="margin-top:16px">' +
    '<a href="' + escapeHtml_(sheetUrl) + '" style="display:inline-block;background:#E94560;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px;font-weight:600;font-size:13px">Open Google Sheet Count</a>' +
    '</div>' +
    '</div>' +
    '</div>';

  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
  });
}
