// Uso: node cdp.js eval '<js>' | node cdp.js shot out.png  (habla con --remote-debugging-port=9333)
const [cmd, arg] = process.argv.slice(2);
(async () => {
  const pages = await (await fetch('http://127.0.0.1:' + (process.env.PORT || 9333) + '/json')).json();
  const p = pages.find(x => x.type === 'page' && x.url.includes(process.env.PAGE || 'workbench'));
  const ws = new WebSocket(p.webSocketDebuggerUrl); let id = 0; const pend = {};
  const send = (method, params = {}) => new Promise(r => { pend[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  ws.onmessage = e => { const m = JSON.parse(e.data); if (pend[m.id]) pend[m.id](m); };
  await new Promise(r => ws.onopen = r);
  if (cmd === 'nav') { await send('Page.navigate', { url: arg }); await new Promise(r => setTimeout(r, 6000)); console.log('nav', arg); }
  else if (cmd === 'shot') { const r = await send('Page.captureScreenshot', { format: 'png' }); require('fs').writeFileSync(arg, Buffer.from(r.result.data, 'base64')); console.log('ok', arg); }
  else if (cmd === 'enter') { await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: '\r', unmodifiedText: '\r' }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13 }); console.log('enter'); }
  else if (cmd === 'type') { await send('Input.insertText', { text: arg }); console.log('typed'); }
  else if (cmd === 'key') { // arg: "mod+code+key"  mod: 0 none, 2 ctrl, 4 meta, 8 shift
    const [mod, code, key, kc] = arg.split('+');
    for (const type of ['rawKeyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, modifiers: +mod, code, key, windowsVirtualKeyCode: +kc, nativeVirtualKeyCode: +kc });
    console.log('key', arg); }
  else { const r = await send('Runtime.evaluate', { expression: arg, awaitPromise: true, returnByValue: true }); console.log(JSON.stringify(r.result.result.value ?? r.result)); }
  ws.close();
})();
