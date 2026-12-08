/* Pip's voice worker: runs the free Kokoro voice (Apache-2.0) away from the page, so the page never freezes.
   Kokoro normally downloads its files from huggingface.co; here every request is answered from Pip's own site instead. */
const B = new URL('./', self.location.href).href;
const HF = 'https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/';
const MODEL_PARTS = ['model-1.txt', 'model-2.txt', 'model-3.txt', 'model-4.txt'];
const MODEL_BYTES = 114711448; // size of the four parts together
const realFetch = self.fetch.bind(self);
let minGen = 0, tts = null, phonemize = null, voice = 'af_heart', queue = Promise.resolve(), got = 0, last = -1;
/* Kokoro was trained on the "misaki" sound symbols (A for "ay", I for "eye", O for "oh", ʤ for "j", ɜɹ for "er"...).
   kokoro-js sends plain eSpeak symbols instead, which makes some words sound off, so convert them first (misaki's own rules). */
function toMisaki(ps, british) {
  ps = ps.replace(/\u0303/g, '');
  for (const [a, b] of [['ʲo','jo'],['ʲə','jə'],['ʲ',''],['ɚ','əɹ'],['r','ɹ'],['x','k'],['ç','k'],['ɐ','ə'],['ɬ','l'],['eɪ','A'],['aɪ','I'],['aʊ','W'],['ɔɪ','Y'],['dʒ','ʤ'],['tʃ','ʧ']]) ps = ps.split(a).join(b);
  ps = ps.replace(/əl(?=[\s,.!?;:]|$|[^aeiouæɑɔɛɜɪʊʌəAIOWYQˈˌiu])/g, 'ᵊl');
  ps = ps.replace(/(?<![ɑɔ])e(?!ə)/g, 'A');
  if (british) ps = ps.split('eə').join('ɛː').split('iə').join('ɪə').split('əʊ').join('Q');
  else ps = ps.split('oʊ').join('O').split('ɜːɹ').join('ɜɹ').split('ɜː').join('ɜɹ').split('ɪə').join('iə').split('ː').join('').split('ɾ').join('T').split('sˈæTɜɹn').join('sˈæTəɹn');
  return ps.split('o').join('ɔ').replace(/ɹ+/g, 'ɹ');
}

const prog = n => { got += n; const p = Math.min(99, Math.round(got / MODEL_BYTES * 100)); if (p !== last) { last = p; postMessage({ type: 'prog', p }); } };
const fromB64 = u => { const s = atob(new TextDecoder().decode(u).trim()); const o = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) o[i] = s.charCodeAt(i); return o; };
async function getText(name, onProg) {
  const res = await realFetch(B + name);
  if (!res.ok) throw new Error(name + ' ' + res.status);
  if (!res.body || !res.body.getReader) { const u = new Uint8Array(await res.arrayBuffer()); onProg && onProg(u.length); return u; }
  const rd = res.body.getReader(), parts = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onProg && onProg(value.length); }
  const o = new Uint8Array(n); let k = 0; for (const p of parts) { o.set(p, k); k += p.length; } return o;
}
async function local(path) {
  if (path === 'onnx/model_q8f16.onnx' || path === 'onnx/model_quantized.onnx') {
    const parts = await Promise.all(MODEL_PARTS.map(f => getText(f, prog)));
    const all = new Uint8Array(parts.reduce((s, p) => s + p.length, 0)); let k = 0;
    for (const p of parts) { all.set(p, k); k += p.length; }
    return fromB64(all);
  }
  const v = path.match(/^voices\/([a-z_]+)\.bin$/);
  if (v) return fromB64(await getText('voice-' + v[1] + '.txt'));
  if (/^(config|tokenizer|tokenizer_config)\.json$/.test(path)) return new Uint8Array(await (await realFetch(B + path)).arrayBuffer());
  return null;
}
self.fetch = async (input, init) => {
  const url = typeof input === 'string' ? input : (input && input.url) || String(input);
  if (url.startsWith(HF)) {
    const bytes = await local(url.slice(HF.length).split('?')[0]);
    if (bytes) return new Response(bytes, { status: 200, headers: { 'Content-Type': 'application/octet-stream', 'Content-Length': String(bytes.length) } });
    return new Response('not found', { status: 404 });
  }
  return realFetch(input, init);
};
const trim = (a, sr) => { let s = 0, e = a.length - 1; const th = .008; while (s < e && Math.abs(a[s]) < th) s++; while (e > s && Math.abs(a[e]) < th) e--; const pad = Math.round(sr * .02); return a.slice(Math.max(0, s - pad), Math.min(a.length, e + pad)); };
async function synth(text, ls) {
  // exactly the way the Kokoro demo speaks: plain kokoro-js, no extra sound changes
  const sp = Math.max(.5, Math.min(2, 1 / ls));
  let r = await tts.generate(text, { voice, speed: sp });
  // the small model now and then returns broken (NaN) sound: make it again at a hair's different speed
  const bad = a => { for (let i = 0; i < a.length; i += 97) if (!Number.isFinite(a[i])) return true; return false; };
  if (bad(r.audio)) r = await tts.generate(text, { voice, speed: sp * 0.98 });
  if (bad(r.audio)) r = await tts.generate(text, { voice, speed: sp * 1.03 });
  const a = r.audio; for (let i = 0; i < a.length; i++) if (!Number.isFinite(a[i])) a[i] = 0;
  return trim(a, r.sampling_rate);
}
async function init(v) {
  try {
    if (v) voice = v;
    const { KokoroTTS, env, phonemize: ph } = await import(B + 'kokoro.web.js'); phonemize = ph;
    env.wasmPaths = { mjs: B + 'ort-jsep.js', wasm: B + 'ort-wasm-simd-threaded.jsep.wasm' };
    tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'q8', device: 'wasm' });
    await synth('Hi.', 1);
    postMessage({ type: 'ready', cfg: { audio: { sample_rate: 24000 } } });
  } catch (e) { postMessage({ type: 'failed', err: String(e && e.message || e) }); }
}
self.onmessage = e => {
  const m = e.data;
  if (m.type === 'init') init(m.voice);
  else if (m.type === 'voice') voice = m.voice;
  else if (m.type === 'cancel') minGen = Math.max(minGen, m.gen || 0);
  else if (m.type === 'synth') queue = queue.then(async () => {
    /* skip requests for speech that was already interrupted, so Pip never falls behind the screen */
    if ((m.gen || 0) < minGen) { postMessage({ type: 'audio', id: m.id, err: 'cancelled' }); return; }
    if (m.voice) voice = m.voice;
    try { const a = await synth(m.text, m.ls); postMessage({ type: 'audio', id: m.id, a }, [a.buffer]); }
    catch (err) { postMessage({ type: 'audio', id: m.id, err: String(err && err.message || err) }); }
  });
};
