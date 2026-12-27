// Хүлээн авах хаягийг зөвхөн серверээс уншина.
export default async function invitation(req, res, address = process.env.INVITATION_EMAIL) {
  function finish(status) {
    res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ success: status === 200 }));
  }

  if (req.method !== 'POST') return finish(405);
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') return finish(415);
  if (!address) return finish(503);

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

  try {
    const origin = new URL(req.headers.origin || req.headers.referer).origin;
    const response = await fetch('https://formsubmit.co/ajax/' + address, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Referer: origin + '/' },
      body: JSON.stringify({ _subject: 'Болзооны урилгад хариу ирлээ ❤️', message }),
      signal: AbortSignal.timeout(12000),
    });
    const result = await response.json();
    return finish(response.ok && (result.success === true || result.success === 'true') ? 200 : 502);
  } catch {
    return finish(502);
  }
}
