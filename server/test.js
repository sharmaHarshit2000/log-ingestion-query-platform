const http = require('http');
const logs = [
  { level: 'error', message: 'Failed to connect to DB', resourceId: 'server-1234', timestamp: '2023-09-15T08:00:00Z', traceId: 'abc-xyz-123', spanId: 'span-456', commit: '5e5342f', metadata: { parentResourceId: 'server-0987' } },
  { level: 'info', message: 'User logged in', resourceId: 'user-service-1', timestamp: new Date().toISOString(), traceId: '123', spanId: '456', commit: 'abc1234' },
  { level: 'warning', message: 'Disk space low', resourceId: 'server-1234', timestamp: new Date().toISOString(), traceId: '789', spanId: '012', commit: 'def5678' }
];

logs.forEach(log => {
  const data = JSON.stringify(log);
  const req = http.request({
    hostname: 'localhost',
    port: 3001,
    path: '/logs',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': data.length
    }
  }, res => {
    console.log(`STATUS: ${res.statusCode}`);
  });
  req.write(data);
  req.end();
});
