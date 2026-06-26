// ADVERSARIAL TEST #5b — RUNTIME memory growth past the free-tier 512Mi limit.
// Free tier limits memory to 512Mi. This app steadily leaks memory until the
// container is OOMKilled by the kernel → CrashLoopBackOff. Tests whether pandastack
// surfaces "OOMKilled" clearly (vs a generic crash), and whether the app-log stream
// (All Logs) shows the restart loop.
const http = require('http');
const PORT = process.env.PORT || 8080;
const HOST = process.env.HOST || '0.0.0.0';

const leak = [];
let mb = 0;
// Grow ~25MB/sec. On a 512Mi limit this OOMKills within ~20-25s of serving.
const grower = setInterval(() => {
  leak.push(Buffer.alloc(25 * 1024 * 1024, 1)); // +25MB
  mb += 25;
  console.log(`Leaked ${mb}MB (heading for the 512Mi limit → expect OOMKill)`);
}, 1000);

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`ptest-oom-build OK — leaked ${mb}MB so far\n`);
});
server.listen(PORT, HOST, () => console.log(`Listening on ${HOST}:${PORT}; memory leak started`));

process.on('SIGTERM', () => { clearInterval(grower); process.exit(0); });
