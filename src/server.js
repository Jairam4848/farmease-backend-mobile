import { createApp } from './app.js';
import { port } from './config/env.js';

createApp().listen(port, () => {
  console.log('FarmEase API listening on port %d', port);
});
