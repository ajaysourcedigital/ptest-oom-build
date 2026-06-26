// ADVERSARIAL TEST #5a — memory-heavy BUILD step.
// Allocates a large buffer during the build command to stress the build job's
// memory. If the build runner has tight limits, this OOMs the BUILD (not the app),
// producing a build failure the user must understand.
console.log('Build step: allocating ~400MB to stress build memory…');
const big = [];
try {
  for (let i = 0; i < 400; i++) big.push(Buffer.alloc(1024 * 1024, i % 256)); // ~400MB
  console.log(`Allocated ${big.length} MB during build. Build "work" done.`);
} catch (e) {
  console.error('Build OOM during allocation:', e.message);
  process.exit(1);
}
