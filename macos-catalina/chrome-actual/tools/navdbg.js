// Navega una pestaña nueva y muestra los eventos de red/página (diagnóstico)
(async () => {
  const port = process.env.PORT || 9334, url = process.argv[2];
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(t.webSocketDebuggerUrl); let id = 0; const pend = {};
  const send = (m, p = {}) => new Promise(r => { pend[++id] = r; ws.send(JSON.stringify({ id, method: m, params: p })); });
  ws.onmessage = e => { const m = JSON.parse(e.data); if (pend[m.id]) pend[m.id](m); else if (/Network.(requestWillBeSent|responseReceived|loadingFailed)|Page.(frameNavigated|loadEventFired|frameStartedLoading)|Inspector/.test(m.method)) console.log(m.method, JSON.stringify(m.params).slice(0, 200)); };
  await new Promise(r => ws.onopen = r);
  await send('Network.enable'); await send('Page.enable');
  send('Page.navigate', { url }).then(r => console.log('navigate ->', JSON.stringify(r).slice(0, 300)));
  setTimeout(() => process.exit(0), 15000);
})();
