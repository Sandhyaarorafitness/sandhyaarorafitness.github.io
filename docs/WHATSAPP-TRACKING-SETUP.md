# WhatsApp Click Tracking & Email Alerts Setup

Every public page on `sandhyaarorafitness.com` loads `/scripts/whatsapp-tracker.js`. Whenever a visitor clicks any WhatsApp (`wa.me`) link or button anywhere on the site:

1. **Google Analytics 4 (`G-14SCYX3WLZ`)** records a `whatsapp_click` event (`event_category: 'lead'`, `cta_location`, `event_label`, `page_path`).
2. **Meta Pixel (`1721719362646005`)** records a `Contact` event (`content_name`, `content_category`, `page_path`).
3. **Google Sheets + Instant Email Notification** records the click in a `WhatsApp_Clicks` sheet tab and emails you immediately (once your Apps Script Web App URL is pasted into `/scripts/whatsapp-tracker.js`).

---

## 2-Minute Setup for Instant Email + Google Sheet Count

1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet (for example: `Sandhya Arora Fitness — WhatsApp Clicks`), or open your existing Leads spreadsheet.
2. In the top menu, click **Extensions → Apps Script**.
3. Delete any starter code in `Code.gs` and paste the full contents of [`scripts/google-apps-script-whatsapp-tracker.gs`](../scripts/google-apps-script-whatsapp-tracker.gs).
4. Replace `YOUR_EMAIL@gmail.com` on line 22 with **your** email address (`NOTIFY_EMAIL`).
5. Click **Save**, choose `testWhatsAppAlert` in the function selector, and click **Run**.
   - Approve the Google permissions prompt when asked.
   - Verify that a `WhatsApp_Clicks` tab appears in your Sheet and a test alert arrives in your inbox.
6. Click **Deploy → New deployment**:
   - **Select type:** Web app
   - **Execute as:** Me
   - **Who has access:** Anyone
7. Copy the generated **Web app URL** (it ends in `/exec`).
8. Open [`scripts/whatsapp-tracker.js`](../scripts/whatsapp-tracker.js), paste that URL into `WHATSAPP_TRACKER_URL`, save, and push to GitHub.

### Optional: Daily Summary Email (9 PM IST)
In Apps Script, click the **Triggers** (clock icon) → **Add Trigger**:
- **Function to run:** `sendDailyWhatsAppDigest`
- **Event source:** Time-driven → Day timer → `9pm to 10pm`
