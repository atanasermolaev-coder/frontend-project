import './index.css';

// (если есть свои модули)
import { onReady } from './scripts/dom-ready.js';
import { initHeader } from './scripts/header.js';
import { initServicePage } from './scripts/service.js';

onReady(() => {
  initHeader();
  initServicePage();
});
