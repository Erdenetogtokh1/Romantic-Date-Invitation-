// Хүлээн авах хаягийг зөвхөн серверээс уншина.
export default function invitation(req, res) {
  return handleInvitation(req, res, process.env.INVITATION_EMAIL);
}

export async function handleInvitation(req, res, recipient) {
  const address = recipient?.trim();
  function finish(status, error) {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ success: status === 200, error }));
  }

  if (req.method !== 'POST') return finish(405);
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') return finish(415);
  if (!address || !/^[^@\s/]+@[^@\s/]+\.[^@\s/]+$/.test(address)) return finish(503, 'configuration');

  let data;
  try {
    data = req.body;
    if (data === undefined) {
      let raw = '';
      req.setEncoding('utf8');
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 4096) return finish(413);
      }
      data = JSON.parse(raw);
    }
  } catch {
    return finish(400);
  }

  const fields = ['recipient', 'date', 'time', 'activities'];
  if (!fields.every(key => typeof data?.[key] === 'string' && data[key].length <= 1000)
      || !/^([01]\d|2[0-3]):[0-5]\d$/.test(data.time)
      || !data.recipient.trim() || !data.date.trim() || !data.activities.trim()) return finish(400);

  const message = [
    'Уригдсан хүн — ' + data.recipient,
    'Өдөр — ' + data.date,
    'Уулзах цаг — ' + data.time,
    'Хамт хийх зүйлс — ' + data.activities,
  ].join('\n');

  let origin;
  try {
    origin = new URL(req.headers.origin || req.headers.referer).origin;
  } catch {
    return finish(400, 'origin');
  }

  const form = { _subject: 'Болзооны урилгад хариу ирлээ ❤️', message };
  // Нийтэлсэн урилгын хаягт баталгаажсан нийтийн маягт. Илгээлтийг хөтөч гүйцээнэ.
  if (req.headers.host === 'romantic-date-invitation-mocha.vercel.app') {
    if (origin !== 'https://' + req.headers.host) return finish(400, 'origin');
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ formId: 'b806dde550b262ee6020f6559a2fbc24', form }));
    return;
  }

  try {
    const response = await fetch('https://formsubmit.co/ajax/' + address, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: origin,
        Referer: origin + '/',
      },
      body: JSON.stringify(form),
      signal: AbortSignal.timeout(12000),
    });
    // Үйлчилгээний хариунд хувийн мэдээлэл байж болох тул зөвхөн алдааны төрлийг буцаана.
    if (!response.ok) return finish(502, 'upstream_' + response.status);
    const result = await response.json().catch(() => null);
    if (!result) return finish(502, 'invalid_response');
    if (result.success === true || result.success === 'true') return finish(200);
    if (/activation/i.test(result.message)) return finish(502, 'activation');
    if (/captcha/i.test(result.message)) return finish(502, 'captcha');
    return finish(502, 'rejected');
  } catch (error) {
    if (error.name === 'TimeoutError') return finish(504, 'timeout');
    return finish(502, 'connection');
  }
}
