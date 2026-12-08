const NOTIFICATION_EMAIL = 'system@hitechinfraspace.com';
const PARENT_FOLDER_NAME = 'Website Enquiries';

function doPost(event) {
  try {
    const payload = JSON.parse(event.postData.contents);
    const name = cleanText(payload.name);
    const email = cleanText(payload.email);
    const phone = cleanText(payload.phone || 'Not provided');
    const subject = cleanText(payload.subject);
    const message = cleanText(payload.message);

    if (!name || !email || !subject || !message) {
      return jsonResponse({ ok: false, error: 'Required fields are missing.' });
    }

    const timestamp = new Date();
    const safeName = sanitizeFolderName(name);
    const safeEmail = sanitizeFolderName(email);
    const folderName = `${timestampToFolder(timestamp)} - ${safeName} - ${safeEmail}`;
    const parentFolder = getOrCreateFolder(PARENT_FOLDER_NAME);
    const inquiryFolder = parentFolder.createFolder(folderName);

    const details = [
      `Submitted: ${timestamp.toLocaleString()}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Subject: ${subject}`,
      '',
      'Message:',
      message
    ].join('\n');

    inquiryFolder.createFile(`${safeName}-inquiry.txt`, details, MimeType.PLAIN_TEXT);

    GmailApp.sendEmail(
      NOTIFICATION_EMAIL,
      `[Website Inquiry] ${subject} - ${name}`,
      details,
      {
        name: 'Hi-Tech Infraspace Website',
        replyTo: email
      }
    );

    return jsonResponse({
      ok: true,
      folderName: inquiryFolder.getName(),
      folderUrl: inquiryFolder.getUrl()
    });
  } catch (error) {
    return jsonResponse({ ok: false, error: error.toString() });
  }
}

function getOrCreateFolder(folderName) {
  const matches = DriveApp.getFoldersByName(folderName);
  return matches.hasNext() ? matches.next() : DriveApp.createFolder(folderName);
}

function sanitizeFolderName(value) {
  return cleanText(value)
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80) || 'Anonymous';
}

function timestampToFolder(date) {
  return Utilities.formatDate(date, Session.getScriptTimeZone(), 'yyyy-MM-dd_HHmmss');
}

function cleanText(value) {
  return value == null ? '' : String(value).trim();
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
