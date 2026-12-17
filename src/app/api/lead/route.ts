import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const rateLimit = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 5;

function escapeHtml(val: unknown): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHref(val: unknown): string {
  const str = String(val ?? '').trim();
  if (/^https?:\/\//i.test(str)) return escapeHtml(str);
  return '#';
}

function getTransporter() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.hostinger.com',
    port: parseInt(process.env.SMTP_PORT || '465', 10),
    secure: process.env.SMTP_SECURE !== 'false',
    auth: { user, pass },
  });
}

function renderAdminEmail({
  header,
  badge,
  highlight,
  fields,
  utmHtml = '',
  footer,
}: {
  header: string;
  badge?: string;
  highlight?: { title: string; value: string; note?: string };
  fields: Array<{ label: string; value: string; isHtml?: boolean }>;
  utmHtml?: string;
  footer: string;
}): string {
  const rows = fields
    .map(
      (f, idx) => `
      <div class="item" ${idx === fields.length - 1 ? 'style="border: none;"' : ''}>
        <div class="label">${escapeHtml(f.label)}</div>
        <div class="value">${f.isHtml ? f.value : escapeHtml(f.value)}</div>
      </div>`,
    )
    .join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f4f6f8; margin: 0; padding: 20px; color: #1e293b; }
        .card { background: #ffffff; border-radius: 12px; padding: 32px; max-width: 600px; margin: 0 auto; box-shadow: 0 4px 12px rgba(0,0,0,0.05); border-top: 5px solid #0036AB; }
        .badge { display: inline-block; background: rgba(0,54,171,0.08); color: #0036AB; font-weight: 700; font-size: 11px; padding: 4px 10px; border-radius: 20px; margin-bottom: 12px; text-transform: uppercase; }
        .header { font-size: 18px; font-weight: 800; color: #0036AB; margin-bottom: 24px; text-transform: uppercase; letter-spacing: 0.05em; }
        .item { margin-bottom: 16px; border-bottom: 1px solid #f1f5f9; padding-bottom: 12px; }
        .label { font-size: 11px; text-transform: uppercase; font-weight: 700; color: #64748b; margin-bottom: 4px; letter-spacing: 0.05em; }
        .value { font-size: 15px; color: #0f172a; line-height: 1.5; font-weight: 500; }
        .highlight-box { background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 12px; margin-bottom: 16px; }
        .highlight-title { font-size: 12px; font-weight: 800; color: #166534; text-transform: uppercase; }
        .highlight-val { font-size: 16px; font-weight: 800; color: #15803d; }
        .footer { margin-top: 32px; font-size: 12px; color: #94a3b8; text-align: center; border-top: 1px dashed #e2e8f0; padding-top: 16px; }
      </style>
    </head>
    <body>
      <div class="card">
        ${badge ? `<div class="badge">${escapeHtml(badge)}</div>` : ''}
        <div class="header">${escapeHtml(header)}</div>
        ${
          highlight
            ? `<div class="highlight-box">
                <div class="highlight-title">${escapeHtml(highlight.title)}</div>
                <div class="highlight-val">${escapeHtml(highlight.value)}</div>
                ${highlight.note ? `<div style="font-size: 13px; color: #166534; margin-top: 4px;">${escapeHtml(highlight.note)}</div>` : ''}
              </div>`
            : ''
        }
        ${rows}
        ${utmHtml}
        <div class="footer">${escapeHtml(footer)}</div>
      </div>
    </body>
    </html>
  `;
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anonymous';
    const now = Date.now();

    // Prune stale rate-limit windows to avoid unbounded Map growth
    if (rateLimit.size > 500) {
      for (const [k, v] of rateLimit.entries()) {
        if (now - v.timestamp >= RATE_LIMIT_WINDOW) rateLimit.delete(k);
      }
    }

    const requestData = rateLimit.get(ip);
    if (requestData && now - requestData.timestamp < RATE_LIMIT_WINDOW) {
      if (requestData.count >= MAX_REQUESTS) {
        return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
      }
      requestData.count++;
    } else {
      rateLimit.set(ip, { count: 1, timestamp: now });
    }

    const body = await req.json();

    // Honeypot validation
    if (body.website_url_honeypot || body.honeypot || body._honey) {
      return NextResponse.json({ success: true, message: 'Processed successfully.' }, { status: 200 });
    }

    const type = String(body.type || '').trim();
    const name = String(body.name || '').trim().slice(0, 150);
    const email = String(body.email || '').trim().slice(0, 255);
    const utmData = body.utmData;

    if (!type || !name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Missing or invalid required fields' }, { status: 400 });
    }

    const utmHtml = utmData
      ? `
      <div class="item" style="background-color: #f1f5f9; padding: 12px; border-radius: 8px; margin-top: 16px;">
        <div class="label" style="color: #0036AB; font-weight: bold;">Campaign Attribution (UTM)</div>
        <div class="value" style="font-size: 13px; margin-top: 4px;">
          <div><strong>Source:</strong> ${escapeHtml(utmData.source || 'direct')} | <strong>Medium:</strong> ${escapeHtml(utmData.medium || 'organic/none')}</div>
          <div><strong>Campaign:</strong> ${escapeHtml(utmData.campaign || 'N/A')}${utmData.term ? ` | <strong>Term:</strong> ${escapeHtml(utmData.term)}` : ''}${utmData.content ? ` | <strong>Content:</strong> ${escapeHtml(utmData.content)}` : ''}</div>
          <div style="font-size: 11px; color: #64748b; margin-top: 4px;">Captured: ${escapeHtml(utmData.timestamp || new Date().toISOString())}</div>
        </div>
      </div>
    `
      : '';

    let emailSubject = '';
    let emailHtml = '';

    if (type === 'contact') {
      emailSubject = `[Contact] New Strategy Call Inquiry: ${name}`;
      emailHtml = renderAdminEmail({
        header: 'New Contact Inquiry',
        fields: [
          { label: 'Full Name', value: name },
          { label: 'Work Email', value: email },
          { label: 'Company / Organization', value: body.company || 'Not Specified' },
          { label: 'Primary Objective', value: body.objective || 'Not Specified' },
          { label: 'Challenge Context', value: body.challenge || 'Not Specified' },
        ],
        utmHtml,
        footer: 'Sent automatically from NetBots Platform Core API',
      });
    } else if (type === 'training') {
      emailSubject = `[Admission] New Academy Application: ${name}`;
      emailHtml = renderAdminEmail({
        header: 'New Course / Mentorship Admission',
        fields: [
          { label: 'Student Name', value: name },
          { label: 'Email Address', value: email },
          { label: 'Selected Program', value: body.program || 'Not Specified' },
          { label: 'Background & Learning Goals', value: body.background || 'Not Specified' },
        ],
        utmHtml,
        footer: 'Sent automatically from NetBots Academy API',
      });
    } else if (type === 'hotelsync') {
      emailSubject = `[HotelSync] New Trial Request: ${String(body.hotelName || name).slice(0, 120)}`;
      emailHtml = renderAdminEmail({
        header: 'New HotelSync Trial & Demo Request',
        fields: [
          { label: 'Contact Name', value: name },
          { label: 'Email Address', value: email },
          { label: 'Phone Number', value: body.phone || 'Not Provided' },
          { label: 'Hotel Name', value: body.hotelName || 'Not Provided' },
          { label: 'Property Size', value: body.propertySize || 'Not Provided' },
          { label: 'Requirements / Message', value: body.message || 'None' },
        ],
        utmHtml,
        footer: 'Sent automatically from NetBots SaaS Pipeline',
      });
    } else if (type === 'demo') {
      emailSubject = `[Demo] New Platform Walkthrough Request: ${name}`;
      emailHtml = renderAdminEmail({
        header: 'Product Demo Request',
        fields: [
          { label: 'Contact Name', value: name },
          { label: 'Work Email', value: email },
          { label: 'Phone / WhatsApp', value: body.phone || 'Not Specified' },
          { label: 'Company Name', value: body.company || 'Not Specified' },
          { label: 'Requested SaaS Platform', value: body.product || 'Not Specified' },
          { label: 'Scale of Deployment', value: body.usersCount || 'Not Specified' },
          { label: 'Custom Requirements', value: body.requirements || 'Not Specified' },
        ],
        utmHtml,
        footer: 'Sent automatically from NetBots SaaS Pipeline API',
      });
    } else if (type === 'audit') {
      emailSubject = `[Audit] New Architecture Review Request: ${name}`;
      emailHtml = renderAdminEmail({
        header: 'Technical Architecture Audit Request',
        fields: [
          { label: 'Full Name', value: name },
          { label: 'Work Email', value: email },
          { label: 'Phone / WhatsApp', value: body.phone || 'Not Specified' },
          { label: 'Company / Organization', value: body.company || 'Not Specified' },
          { label: 'Primary Focus', value: body.projectFocus || 'Not Specified' },
          { label: 'Budget Range', value: body.budget || 'Not Specified' },
          { label: 'Desired Timeline', value: body.timeline || 'Not Specified' },
          { label: 'Context / Challenges', value: body.context || 'Not Specified' },
        ],
        utmHtml,
        footer: 'Sent automatically from NetBots Audit Capture API',
      });
    } else if (type === 'career') {
      const safeResume = sanitizeHref(body.resumeLink);
      emailSubject = `[Careers] New Job Application: ${String(body.roleTitle || 'Applicant').slice(0, 100)} - ${name}`;
      emailHtml = renderAdminEmail({
        header: 'New Job Application Received',
        fields: [
          { label: 'Applied Position', value: body.roleTitle || 'Not Specified' },
          { label: 'Candidate Name', value: name },
          { label: 'Email Address', value: email },
          { label: 'Phone / WhatsApp', value: body.phone || 'Not Provided' },
          { label: 'Experience Level', value: body.experience || 'Not Specified' },
          { label: 'Portfolio Link', value: body.portfolio || 'None' },
          {
            label: 'Resume Link',
            value:
              safeResume !== '#'
                ? `<a href="${safeResume}" target="_blank" rel="noopener noreferrer">${escapeHtml(body.resumeLink)}</a>`
                : escapeHtml(body.resumeLink || 'None'),
            isHtml: true,
          },
          { label: 'Cover Letter / Notes', value: body.coverLetter || 'None' },
        ],
        utmHtml,
        footer: 'Sent automatically from NetBots HR Gateway API',
      });
    } else if (type === 'founder-lab') {
      const interestsStr = Array.isArray(body.interests)
        ? body.interests.join(', ')
        : body.interests || 'None selected';

      emailSubject = `[The Founder Lab] Application: ${name} (${String(body.plan || 'PKR 5,000').slice(0, 60)})`;
      emailHtml = renderAdminEmail({
        badge: 'The Founder Lab • 21-Day Masterclass',
        header: 'New Candidate Application Received',
        highlight: {
          title: 'Track & Pricing Selected',
          value: String(body.plan || 'Group Cohort (PKR 5,000)'),
          note: `Attendance Mode: ${body.mode || 'Online / On-site'}`,
        },
        fields: [
          { label: 'Candidate Name', value: name },
          { label: 'Email Address', value: email },
          { label: 'WhatsApp / Phone Number', value: body.phone || 'Not Provided' },
          { label: 'University / Institution', value: body.university || 'Not Specified' },
          { label: 'Major / Field of Study', value: body.major || 'Not Specified' },
          { label: 'Current Semester / Stage', value: body.stage || 'Not Specified' },
          {
            label: 'Primary Learning Focus',
            value: `<span style="color: #0036AB; font-weight: 700;">${escapeHtml(interestsStr)}</span>`,
            isHtml: true,
          },
          { label: 'Why Join The Founder Lab', value: body.motivation || body.notes || 'Not Provided' },
        ],
        utmHtml,
        footer: 'Sent automatically from The Founder Lab Masterclass Portal',
      });
    } else {
      return NextResponse.json({ error: 'Unsupported type' }, { status: 400 });
    }

    // 1. Push copy of lead to CRM only when explicitly configured via env vars
    const crmApiUrl = process.env.CRM_API_URL?.replace(/\/+$/, '');
    const crmWebhookKey = process.env.CRM_WEBHOOK_API_KEY;
    let crmDelivered = false;
    if (crmApiUrl && crmWebhookKey) {
      try {
        let notes = `Website Form: ${type.toUpperCase()}\n`;
        if (type === 'contact') {
          notes += `Objective: ${body.objective || 'Not Specified'}\nChallenge Context: ${body.challenge || 'Not Specified'}`;
        } else if (type === 'training') {
          notes += `Selected Program: ${body.program || 'Not Specified'}\nBackground & Learning Goals: ${body.background || 'Not Specified'}`;
        } else if (type === 'founder-lab') {
          const interestsStr = Array.isArray(body.interests) ? body.interests.join(', ') : body.interests || 'None';
          notes += `Program: The Founder Lab\nPlan: ${body.plan || 'PKR 5,000'}\nMode: ${body.mode || 'Online/On-site'}\nInterests: ${interestsStr}\nUniversity: ${body.university || 'Not Specified'}\nMajor: ${body.major || 'Not Specified'}\nStage: ${body.stage || 'Not Specified'}\nMotivation: ${body.motivation || 'Not Provided'}`;
        } else if (type === 'demo') {
          notes += `Requested SaaS: ${body.product || 'Not Specified'}\nDeployment Scale: ${body.usersCount || 'Not Specified'}\nCustom Requirements: ${body.requirements || 'Not Specified'}`;
        } else if (type === 'hotelsync') {
          notes += `Hotel Name: ${body.hotelName || 'Not Specified'}\nProperty Size: ${body.propertySize || 'Not Specified'}\nMessage: ${body.message || 'None'}`;
        } else if (type === 'audit') {
          notes += `Project Focus: ${body.projectFocus || 'Not Specified'}\nBudget Range: ${body.budget || 'Not Specified'}\nTimeline: ${body.timeline || 'Not Specified'}\nContext/Challenges: ${body.context || 'Not Specified'}`;
        } else if (type === 'career') {
          notes += `Position Applied: ${body.roleTitle || 'Not Specified'}\nExperience: ${body.experience || 'Not Specified'}\nPortfolio: ${body.portfolio || 'None'}\nResume Link: ${body.resumeLink || 'None'}\nCover Letter/Notes: ${body.coverLetter || 'None'}`;
        }

        let targetService: string[] = [];
        if (type === 'audit') targetService = ['website_seo'];
        if (type === 'hotelsync') targetService = ['saas_product'];
        if (type === 'founder-lab') targetService = ['training_masterclass'];
        if (type === 'demo' && String(body.product || '').toLowerCase().includes('sync')) targetService = ['saas_product'];

        const crmRes = await fetch(`${crmApiUrl}/leads/public-webhook`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-API-KEY': crmWebhookKey,
          },
          body: JSON.stringify({
            companyName: body.hotelName || body.company || name,
            contactName: name,
            email,
            phone: body.phone || '',
            notes,
            priority: 'high',
            channel: 'Website',
            website: body.website || '',
            targetService,
          }),
          signal: AbortSignal.timeout(5000),
        });

        if (crmRes.ok) {
          crmDelivered = true;
        } else {
          console.warn(`[CRM Lead push failed] HTTP ${crmRes.status} from ${crmApiUrl}`);
        }
      } catch (crmErr) {
        const errCode = (crmErr as { cause?: { code?: string }; name?: string })?.cause?.code;
        const errName = (crmErr as { name?: string })?.name;
        if (errCode === 'ECONNREFUSED' || errName === 'TimeoutError') {
          console.warn(`[CRM Lead push skipped] CRM service unreachable at ${crmApiUrl} (${errCode ?? errName}). Continuing with email delivery.`);
        } else {
          console.error('[CRM Lead push failed]', crmErr);
        }
      }
    }

    // 2. Deliver email via configured SMTP transport
    const transporter = getTransporter();
    if (!transporter) {
      if (!crmDelivered) {
        return NextResponse.json({ error: 'Lead delivery is not configured on the server.' }, { status: 503 });
      }
      return NextResponse.json({ success: true, message: 'Message recorded.' }, { status: 200 });
    }

    let emailDelivered = false;
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || `"NetBots Leads" <${process.env.SMTP_USER}>`,
        to: process.env.EMAIL_TO || 'info@netbots.io',
        subject: emailSubject,
        html: emailHtml,
      });
      emailDelivered = true;
    } catch (mailErr) {
      console.error('[Nodemailer API] Email delivery failed:', mailErr);
    }

    if (!crmDelivered && !emailDelivered) {
      return NextResponse.json({ error: 'Unable to deliver your message right now. Please try again shortly.' }, { status: 502 });
    }

    // 3. Send escaped confirmation email for The Founder Lab
    if (type === 'founder-lab' && email) {
      try {
        const interestsFormatted =
          Array.isArray(body.interests) && body.interests.length > 0
            ? body.interests.join(', ')
            : body.interests || 'Full Curriculum Overview';

        const studentSubject = 'Registration Received: The Founder Lab (21-Day Masterclass) | NetBots';
        const studentHtml = `
          <!DOCTYPE html>
          <html>
          <head>
            <style>
              body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 24px 12px; color: #1e293b; }
              .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); border: 1px solid #e2e8f0; }
              .header { background: #0036AB; padding: 36px 28px; text-align: center; color: #ffffff; }
              .header-badge { display: inline-block; background: rgba(255,255,255,0.2); color: #ffffff; font-weight: 700; font-size: 11px; padding: 4px 12px; border-radius: 20px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px; }
              .header h1 { margin: 0 0 8px 0; font-size: 26px; font-weight: 900; letter-spacing: -0.03em; }
              .header p { margin: 0; font-size: 13px; opacity: 0.9; font-weight: 600; }
              .content { padding: 32px 28px; font-size: 15px; line-height: 1.6; color: #334155; }
              .greeting { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 12px; }
              .success-banner { background: #ecfdf5; border: 1.5px solid #a7f3d0; border-radius: 12px; padding: 16px 20px; margin: 20px 0; }
              .success-banner-title { font-size: 13px; font-weight: 800; color: #065f46; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 4px; }
              .success-banner-text { font-size: 14px; color: #047857; margin: 0; line-height: 1.5; }
              .card-info { width: 100%; border-collapse: collapse; margin: 24px 0; background: #f8fafc; border-radius: 10px; overflow: hidden; border: 1px solid #e2e8f0; }
              .card-info td { padding: 12px 16px; font-size: 14px; border-bottom: 1px solid #e2e8f0; }
              .card-info tr:last-child td { border-bottom: none; }
              .info-label { font-weight: 700; color: #64748b; text-transform: uppercase; font-size: 11px; width: 40%; letter-spacing: 0.05em; }
              .info-val { font-weight: 700; color: #0f172a; }
              .next-steps-card { background: rgba(0,54,171,0.06); border-left: 4px solid #0036AB; padding: 16px 20px; border-radius: 0 12px 12px 0; margin: 24px 0; }
              .next-steps-title { font-weight: 800; color: #0036AB; font-size: 14px; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.04em; }
              .next-steps-list { margin: 0; padding-left: 18px; font-size: 13.5px; color: #334155; }
              .next-steps-list li { margin-bottom: 6px; }
              .whatsapp-btn { display: inline-block; background: #25d366; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 10px; font-weight: 800; font-size: 14px; margin-top: 14px; }
              .founder-note { margin-top: 32px; padding-top: 24px; border-top: 1px solid #f1f5f9; }
              .founder-name { font-weight: 800; color: #0f172a; font-size: 15px; }
              .founder-title { color: #64748b; font-size: 13px; }
              .footer { background: #f8fafc; padding: 20px 28px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #f1f5f9; line-height: 1.5; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <div class="header-badge">Net Bots (SMC-Private) Limited</div>
                <h1>THE FOUNDER LAB</h1>
                <p>21-DAY MASTERCLASS • BUILD THE COMPANY. NOT JUST THE RESUME.</p>
              </div>
              <div class="content">
                <div class="greeting">Assalam-o-Alaikum ${escapeHtml(name)},</div>
                <p>Aapki <strong>The Founder Lab: 21-Day Masterclass</strong> ki registration successfully receive ho chuki hai.</p>
                <div class="success-banner">
                  <div class="success-banner-title">Registration Confirmed &amp; Under Review</div>
                  <p class="success-banner-text">Syed Saqlain Abbas aur NetBots admissions team aapki application review kar rahi hai, aur aapko jald WhatsApp / Call par contact karein gy.</p>
                </div>
                <table class="card-info">
                  <tr><td class="info-label">Candidate Name</td><td class="info-val">${escapeHtml(name)}</td></tr>
                  <tr><td class="info-label">Selected Track</td><td class="info-val" style="color: #0036AB;">${escapeHtml(body.plan || 'Group Cohort (PKR 5,000)')}</td></tr>
                  <tr><td class="info-label">Attendance Mode</td><td class="info-val">${escapeHtml(body.mode || 'Online / On-site')}</td></tr>
                  <tr><td class="info-label">University / College</td><td class="info-val">${escapeHtml(body.university || 'Not Specified')}</td></tr>
                  <tr><td class="info-label">Focus Areas</td><td class="info-val">${escapeHtml(interestsFormatted)}</td></tr>
                </table>
                <div class="next-steps-card">
                  <div class="next-steps-title">What Happens Next</div>
                  <ul class="next-steps-list">
                    <li>Hamari admissions team aap se WhatsApp / Phone par onboarding aur schedule share kare gi.</li>
                    <li>Fee payment details (Bank Transfer, JazzCash, EasyPaisa) share ki jayein gi.</li>
                  </ul>
                  <a href="https://wa.me/923475484803?text=Hi%20NetBots%2C%20I%20have%20registered%20for%20The%20Founder%20Lab%20Masterclass%20as%20${encodeURIComponent(name)}." class="whatsapp-btn" target="_blank" rel="noopener noreferrer">
                    Connect on WhatsApp (+92 347 5484803)
                  </a>
                </div>
                <div class="founder-note">
                  <div class="founder-name">Syed Saqlain Abbas</div>
                  <div class="founder-title">Founder &amp; CEO, Net Bots (SMC-Private) Limited</div>
                </div>
              </div>
              <div class="footer">
                Net Bots (SMC-Private) Limited • 2nd Floor, Shah Plaza, Skardu, Pakistan<br>
                Inquiries: info@netbots.io | +92 343 3757372
              </div>
            </div>
          </body>
          </html>
        `;

        await transporter.sendMail({
          from: process.env.EMAIL_FROM || `"Syed Saqlain Abbas - NetBots" <${process.env.SMTP_USER}>`,
          to: email,
          subject: studentSubject,
          html: studentHtml,
        });
      } catch (studentMailErr) {
        console.error('[Student Confirmation Email Failed]:', studentMailErr);
      }
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully.' }, { status: 200 });
  } catch (error) {
    console.error('[General API] Error details:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
