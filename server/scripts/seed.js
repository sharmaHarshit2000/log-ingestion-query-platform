const http = require('http');

const generateLog = (i) => {
  const levels = ['info', 'error', 'warning', 'success'];
  return {
    level: levels[i % levels.length],
    message: `Test log message ${i} - checking throughput`,
    resourceId: `server-${1000 + (i % 5)}`,
    timestamp: new Date(Date.now() - Math.floor(Math.random() * 10000000)).toISOString(),
    traceId: `trace-${i}`,
    spanId: `span-${i}`,
    commit: `commit-${Math.floor(Math.random() * 10000).toString(16)}`,
    metadata: {
      parentResourceId: `server-${900 + (i % 5)}`
    }
  };
};

const sendLog = (log) => {
  return new Promise((resolve) => {
    const data = JSON.stringify(log);
    const req = http.request(
      {
        hostname: 'localhost',
        port: 3000,
        path: '/logs',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(data),
        },
      },
      (res) => {
        res.on('data', () => {});
        res.on('end', resolve);
      }
    );
    req.on('error', (e) => {
      console.error(`Problem: ${e.message}`);
      resolve();
    });
    req.write(data);
    req.end();
  });
};

const run = async () => {
  console.log('Sending 1000 logs...');
  const start = Date.now();
  
  const batchSize = 100;
  for (let i = 0; i < 1000; i += batchSize) {
    const promises = [];
    for (let j = 0; j < batchSize; j++) {
      promises.push(sendLog(generateLog(i + j)));
    }
    await Promise.all(promises);
  }
  
  const elapsed = Date.now() - start;
  console.log(`Sent 1000 logs in ${elapsed}ms (${1000 / (elapsed / 1000)} req/s)`);
};

run();
