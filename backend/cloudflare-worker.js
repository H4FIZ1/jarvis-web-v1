// Cloudflare Worker backend template for Jarvis Web V1.
// Required secret: OPENAI_API_KEY
// Endpoint: POST /api/jarvis
export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return cors(new Response(null, { status: 204 }));
    if (request.method !== 'POST') return cors(Response.json({ error: 'POST required' }, { status: 405 }));
    const body = await request.json();
    const model = body.model || 'gpt-5.5';
    const prompt = buildPrompt(body);
    const input = [{ role: 'system', content: prompt.system }, { role: 'user', content: prompt.user }];
    if (body.image) input.push({ role: 'user', content: [{ type: 'input_text', text: body.command || 'Bu görüntüyü analiz et.' }, { type: 'input_image', image_url: body.image }] });
    const openai = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, input, reasoning: { effort: body.mode === 'agent' ? 'medium' : 'low' }, text: { verbosity: 'low' } })
    });
    const data = await openai.json();
    if (!openai.ok) return cors(Response.json({ error: data.error?.message || 'OpenAI error' }, { status: openai.status }));
    return cors(Response.json({ answer: data.output_text || 'Cevap üretilemedi.', actions: [] }));
  }
};
function buildPrompt(body) {
  return {
    system: `Sen Jarvis AI'sın. Türkçe konuş. Model hedefi GPT-5.5. Kullanıcıya yardımcı ol, ekran görüntülerini yorumla, ama cihazda geri döndürülemez işlem yapmadan önce açık onay iste. Web PWA'nın iOS'ta Fotoğraflar uygulamasından dosya silemeyeceğini dürüstçe söyle. Sadece uygulama içi güvenli aksiyonları actions olarak öner.`,
    user: JSON.stringify({ mode: body.mode, command: body.command || body.message, memories: body.memories || [], safety: body.safety || 'confirm' })
  };
}
function cors(response) { response.headers.set('Access-Control-Allow-Origin', '*'); response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization'); response.headers.set('Access-Control-Allow-Methods', 'POST, OPTIONS'); return response; }
