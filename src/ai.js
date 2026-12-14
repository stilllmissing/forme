// The AI stylist: calls the Claude API. Each task has a fixed system prompt on the server;
// the browser sends only the task's details and photo.
import Anthropic from '@anthropic-ai/sdk';

const MODEL = process.env.FORME_MODEL || 'claude-opus-5-5';
let client = null;
export const aiEnabled = () => !!(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);

const SYSTEM = {
  tag: 'You catalog clothing for FORME, a wardrobe app. Reply with only the JSON object the user asks for, no prose and no code fences.',
  style: "You are FORME's personal stylist: confident, warm, editorial, concise. You only ever use pieces from the user's own wardrobe list. Reply with only the JSON object the user asks for, no prose and no code fences.",
  inspo: "You are FORME's stylist. You recreate inspiration outfits from the user's own wardrobe. Focus on the clothes; never describe a person's body or identity. Reply with only the JSON object the user asks for, no prose and no code fences.",
};
const EFFORT = { tag: 'low', style: 'medium', inspo: 'medium' };

export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

function firstJson(text) {
  const s = text.indexOf('{'), e = text.lastIndexOf('}');
  if (s < 0 || e <= s) return null;
  try { return JSON.parse(text.slice(s, e + 1)); } catch { return null; }
}

export async function runTask(task, prompt, images = []) {
  if (!SYSTEM[task]) throw new HttpError(404, 'Unknown task.');
  if (!aiEnabled()) throw new HttpError(503, 'The AI stylist is not configured on this server.');
  client ??= new Anthropic();
  const content = [
    ...images.map(({ mime, data }) => ({ type: 'image', source: { type: 'base64', media_type: mime, data } })),
    { type: 'text', text: prompt },
  ];
  let msg;
  try {
    msg = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 8000,
      thinking: { type: 'adaptive' },
      output_config: { effort: EFFORT[task] },
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: SYSTEM[task],
      messages: [{ role: 'user', content }],
    });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) throw new HttpError(429, 'The stylist is busy. Try again shortly.');
    if (e instanceof Anthropic.AuthenticationError) throw new HttpError(503, 'The AI stylist is not configured correctly on this server.');
    if (e instanceof Anthropic.APIError) { console.error('Claude API error', e.status, e.message); throw new HttpError(502, 'The stylist could not answer. Try again.'); }
    throw e;
  }
  if (msg.stop_reason === 'refusal') throw new HttpError(422, 'The stylist cannot help with that photo or request.');
  const text = msg.content.filter(b => b.type === 'text').map(b => b.text).join('');
  const out = firstJson(text);
  if (!out) throw new HttpError(502, 'The stylist answered in an unexpected way. Try again.');
  return out;
}
