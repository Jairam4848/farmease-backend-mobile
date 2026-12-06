import { createServer } from 'node:http';

function sendJson(response, statusCode, body) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(body));
}

export function createApp() {
  return createServer((request, response) => {
    const pathname = request.url?.split('?')[0];

    if (pathname === '/api/v1/health') {
      if (request.method === 'GET') {
        sendJson(response, 200, { status: 'ok' });
      } else {
        response.setHeader('Allow', 'GET');
        sendJson(response, 405, { error: 'Method not allowed' });
      }
      return;
    }

    sendJson(response, 404, { error: 'Route not found' });
  });
}
