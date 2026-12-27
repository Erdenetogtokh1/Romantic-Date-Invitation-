interface InvitationResponse {
  recipient: string;
  date: string;
  time: string;
  activities: string;
}

export async function sendInvitation(reply: InvitationResponse) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  const post = async (url: string, body: unknown) => {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error('Хүсэлтийг хүлээж авсангүй');
    return response.json();
  };
  try {
    let result = await post('/api/invitation', reply);
    if (typeof result.formId === 'string' && /^[a-f0-9]{32}$/.test(result.formId)) {
      result = await post('https://formsubmit.co/ajax/' + result.formId, result.form);
    }
    if (result.success !== true && result.success !== 'true') {
      throw new Error('Хариуг илгээж чадсангүй');
    }
  } finally {
    clearTimeout(timeout);
  }
}
