import express, { Request, Response } from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { Resend } from 'resend';
import { createServer as createViteServer } from 'vite';

// Load environment variables from .env
dotenv.config();

let resendClient: Resend | null = null;

function getResendClient(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY environment variable is not configured.');
  }
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Standard middleware
  app.use(express.json());

  // Canonical Domain, Protocol & Clean URL Redirection Middleware
  // Resolves Google Search Console's "Alternative page with proper canonical tag" issue:
  // - Enforces https://posterscraft.com as the canonical authority
  // - 301 redirects www.posterscraft.com to posterscraft.com
  // - 301 redirects http:// to https://
  // - 301 redirects trailing /index.html and trailing slashes on sub-paths
  // - 301 redirects local keyword search variants (/digital-marketing-agency-barasat -> /locations/barasat)
  // - 301 redirects brand misspelling variants (/postercraft -> /)
  // - Appends HTTP Link: <https://posterscraft.com/...>; rel="canonical" header
  app.use((req: Request, res: Response, next) => {
    const host = (req.headers.host || '').toLowerCase();
    const isWww = host.startsWith('www.');
    const forwardedProto = req.headers['x-forwarded-proto'];
    const isHttp = forwardedProto === 'http';
    const isProduction = process.env.NODE_ENV === 'production';
    const rawUrl = req.url || '/';
    const [pathname, search] = rawUrl.split('?');
    const queryString = search ? `?${search}` : '';

    const isAssetOrApi =
      pathname.startsWith('/api/') ||
      pathname.startsWith('/assets/') ||
      pathname.startsWith('/@') ||
      pathname.startsWith('/src/');

    if (!isAssetOrApi) {
      // Rule A: 301 redirect www -> non-www
      if (isWww) {
        const nonWwwHost = host.replace(/^www\./, '');
        return res.redirect(301, `https://${nonWwwHost}${rawUrl}`);
      }

      // Rule B: 301 redirect HTTP -> HTTPS for custom domain
      if (isProduction && isHttp && host.includes('posterscraft.com')) {
        return res.redirect(301, `https://${host}${rawUrl}`);
      }

      // Rule C: 301 redirect /index.html -> /
      if (pathname === '/index.html') {
        return res.redirect(301, `/${queryString}`);
      }

      // Rule D: 301 redirect non-root trailing slash
      if (pathname.length > 1 && pathname.endsWith('/')) {
        const cleanPath = pathname.slice(0, -1);
        return res.redirect(301, `${cleanPath}${queryString}`);
      }

      // Rule E: 301 redirect specific keyword & brand queries identified in Search Console
      if (
        pathname === '/digital-marketing-agency-barasat' ||
        pathname === '/digital-marketing-agency-in-barasat'
      ) {
        return res.redirect(301, `/locations/barasat${queryString}`);
      }

      if (pathname === '/postercraft' || pathname === '/posters-craft') {
        return res.redirect(301, `/${queryString}`);
      }

      // Rule F: Set HTTP Link header rel="canonical"
      const cleanPath =
        pathname === '/' ? '/' : pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
      res.setHeader('Link', `<https://posterscraft.com${cleanPath}>; rel="canonical"`);
    }

    next();
  });

  // Health check API
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'PostersCraft Full-Stack Engine',
      resendConfigured: Boolean(process.env.RESEND_API_KEY),
      timestamp: new Date().toISOString(),
    });
  });

  // Explicit machine and SEO file routes for crawlers, AI agents and browser visits
  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    res.type('text/xml');
    res.sendFile(path.resolve(process.cwd(), 'public', 'sitemap.xml'));
  });

  app.get('/robots.txt', (_req: Request, res: Response) => {
    res.type('text/plain');
    res.sendFile(path.resolve(process.cwd(), 'public', 'robots.txt'));
  });

  app.get('/llms.txt', (_req: Request, res: Response) => {
    res.type('text/plain; charset=utf-8');
    res.sendFile(path.resolve(process.cwd(), 'public', 'llms.txt'));
  });

  app.get('/llms-full.txt', (_req: Request, res: Response) => {
    res.type('text/plain; charset=utf-8');
    res.sendFile(path.resolve(process.cwd(), 'public', 'llms-full.txt'));
  });

  // Contact & Project Brief Form Submission API using Resend
  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      const {
        fullName,
        email,
        phone,
        company,
        service,
        budget,
        timeline,
        notes,
      } = req.body;

      // Validation
      if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
        res.status(400).json({ success: false, error: 'Full name is required.' });
        return;
      }

      if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        res.status(400).json({ success: false, error: 'A valid email address is required.' });
        return;
      }

      if (!service || typeof service !== 'string' || !service.trim()) {
        res.status(400).json({ success: false, error: 'Service selection is required.' });
        return;
      }

      const resend = getResendClient();
      const recipientEmail = process.env.CONTACT_EMAIL || 'posterscraft@gmail.com';
      const fromEmail = process.env.RESEND_FROM_EMAIL || 'PostersCraft <onboarding@resend.dev>';

      const safeName = fullName.trim();
      const safeEmail = email.trim();
      const safePhone = phone ? String(phone).trim() : 'Not provided';
      const safeCompany = company ? String(company).trim() : 'Independent / Direct';
      const safeService = service.trim();
      const safeBudget = budget ? String(budget).trim() : 'Not specified';
      const safeTimeline = timeline ? String(timeline).trim() : 'Flexible';
      const safeNotes = notes ? String(notes).trim() : 'No additional notes provided.';

      const formattedDate = new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'full',
        timeStyle: 'medium',
      });

      // Branded HTML email body
      const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Project Inquiry - PostersCraft</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0A0A0A; color: #F5F5F0;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #0A0A0A; padding: 32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 600px; background-color: #141414; border: 1px solid #262626; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);">
          <!-- Header Banner -->
          <tr>
            <td style="padding: 32px 32px 24px 32px; background: linear-gradient(135deg, #1C1C1C 0%, #141414 100%); border-bottom: 1px solid #262626;">
              <table role="presentation" width="100%">
                <tr>
                  <td>
                    <span style="display: inline-block; font-family: monospace; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; color: #F27D26;">
                      PostersCraft Studio Dispatch
                    </span>
                    <h1 style="margin: 8px 0 0 0; font-size: 24px; font-weight: 700; color: #FFFFFF; letter-spacing: -0.5px;">
                      New Project Inquiry Received
                    </h1>
                    <p style="margin: 4px 0 0 0; font-size: 13px; color: #A3A3A3;">
                      Received on ${formattedDate} (IST)
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Content Body -->
          <tr>
            <td style="padding: 32px;">
              <!-- Client Summary Box -->
              <table role="presentation" width="100%" style="background-color: #0F0F0F; border: 1px solid #262626; border-radius: 12px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 20px;">
                    <table role="presentation" width="100%">
                      <tr>
                        <td style="padding-bottom: 12px; width: 35%; font-size: 12px; font-family: monospace; text-transform: uppercase; color: #737373;">
                          Client Name
                        </td>
                        <td style="padding-bottom: 12px; font-size: 14px; font-weight: 600; color: #FFFFFF;">
                          ${safeName}
                        </td>
                      </tr>
                      <tr>
                        <td style="padding-bottom: 12px; font-size: 12px; font-family: monospace; text-transform: uppercase; color: #737373;">
                          Email Address
                        </td>
                        <td style="padding-bottom: 12px; font-size: 14px; color: #F27D26;">
                          <a href="mailto:${safeEmail}" style="color: #F27D26; text-decoration: none; font-weight: 600;">${safeEmail}</a>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding-bottom: 12px; font-size: 12px; font-family: monospace; text-transform: uppercase; color: #737373;">
                          Phone Number
                        </td>
                        <td style="padding-bottom: 12px; font-size: 14px; font-family: monospace; color: #E5E5E5;">
                          ${safePhone}
                        </td>
                      </tr>
                      <tr>
                        <td style="font-size: 12px; font-family: monospace; text-transform: uppercase; color: #737373;">
                          Company / Org
                        </td>
                        <td style="font-size: 14px; color: #E5E5E5;">
                          ${safeCompany}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Project Scope Details -->
              <h2 style="font-size: 14px; font-family: monospace; text-transform: uppercase; letter-spacing: 1px; color: #F27D26; margin: 0 0 16px 0;">
                // Scope Specifications
              </h2>
              <table role="presentation" width="100%" style="margin-bottom: 24px;">
                <tr>
                  <td style="padding: 12px 16px; background-color: #1A1A1A; border-radius: 8px 0 0 8px; border: 1px solid #262626; border-right: none; width: 33%;">
                    <div style="font-size: 10px; font-family: monospace; text-transform: uppercase; color: #737373;">Requested Service</div>
                    <div style="font-size: 13px; font-weight: 700; color: #FFFFFF; margin-top: 4px;">${safeService}</div>
                  </td>
                  <td style="padding: 12px 16px; background-color: #1A1A1A; border: 1px solid #262626; border-right: none; width: 33%;">
                    <div style="font-size: 10px; font-family: monospace; text-transform: uppercase; color: #737373;">Budget Bracket</div>
                    <div style="font-size: 13px; font-weight: 700; color: #10B981; margin-top: 4px;">${safeBudget}</div>
                  </td>
                  <td style="padding: 12px 16px; background-color: #1A1A1A; border-radius: 0 8px 8px 0; border: 1px solid #262626; width: 34%;">
                    <div style="font-size: 10px; font-family: monospace; text-transform: uppercase; color: #737373;">Target Timeline</div>
                    <div style="font-size: 13px; font-weight: 700; color: #FFFFFF; margin-top: 4px;">${safeTimeline}</div>
                  </td>
                </tr>
              </table>

              <!-- Brief / Notes -->
              <h2 style="font-size: 14px; font-family: monospace; text-transform: uppercase; letter-spacing: 1px; color: #F27D26; margin: 0 0 12px 0;">
                // Project Brief &amp; Notes
              </h2>
              <div style="padding: 18px; background-color: #0F0F0F; border: 1px solid #262626; border-radius: 12px; font-size: 14px; line-height: 1.6; color: #E5E5E5; white-space: pre-wrap;">${safeNotes}</div>

              <!-- Action Bar -->
              <div style="margin-top: 32px; padding-top: 24px; border-top: 1px solid #262626; text-align: center;">
                <a href="mailto:${safeEmail}?subject=Re:%20PostersCraft%20Project%20Inquiry%20-%20${encodeURIComponent(safeService)}" style="display: inline-block; padding: 12px 28px; background-color: #F27D26; color: #FFFFFF; font-weight: 700; font-size: 13px; text-decoration: none; border-radius: 9999px; text-transform: uppercase; letter-spacing: 1px; margin-right: 8px;">
                  Reply to Client
                </a>
                <a href="https://wa.me/${safePhone.replace(/[^0-9]/g, '')}" style="display: inline-block; padding: 12px 24px; background-color: #1F1F1F; color: #FFFFFF; font-weight: 600; font-size: 13px; text-decoration: none; border-radius: 9999px; border: 1px solid #333333;">
                  WhatsApp
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 24px 32px; background-color: #0F0F0F; border-top: 1px solid #262626; text-align: center; font-size: 12px; color: #737373;">
              <p style="margin: 0 0 4px 0;">
                PostersCraft Digital Studio — Kolkata (Madhyamgram HQ &amp; Baguiati Production Floor)
              </p>
              <p style="margin: 0; font-family: monospace; font-size: 11px;">
                https://posterscraft.com • +91 8981104129
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `.trim();

      const sendResult = await resend.emails.send({
        from: fromEmail,
        to: recipientEmail,
        replyTo: safeEmail,
        subject: `New Project Inquiry: ${safeName} (${safeService}) [PostersCraft]`,
        html: htmlContent,
      });

      if (sendResult.error) {
        console.error('[Resend Error]', sendResult.error);
        res.status(500).json({
          success: false,
          error: sendResult.error.message || 'Failed to dispatch email via Resend.',
        });
        return;
      }

      console.log('[Resend Success] Dispatched inquiry email ID:', sendResult.data?.id);
      res.json({
        success: true,
        id: sendResult.data?.id,
        message: 'Project brief successfully transmitted to PostersCraft engineering lead.',
      });
    } catch (err: unknown) {
      console.error('[Contact API Exception]', err);
      const errorMessage = err instanceof Error ? err.message : 'Internal Server Error';
      res.status(500).json({
        success: false,
        error: errorMessage,
      });
    }
  });

  // Vite middleware for development vs static build in production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 PostersCraft Full-Stack Server active on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server boot error:', err);
  process.exit(1);
});
