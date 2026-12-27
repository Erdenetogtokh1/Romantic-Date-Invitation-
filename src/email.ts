interface InvitationResponse {
  recipient: string;
  date: string;
  time: string;
  activities: string;
}

export async function sendInvitation(reply: InvitationResponse) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch('/api/invitation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(reply),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error('Хүсэлтийг хүлээж авсангүй');
    const result = await response.json();
    if (result.success !== true && result.success !== 'true') {
      throw new Error('Хариуг илгээж чадсангүй');
    }
  } finally {
    clearTimeout(timeout);
  }
}
