import { httpsCallable } from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-functions.js';
import { functions, configured } from './firebase.js';
import { initCommon, setStatus, formObject } from './common.js';
initCommon();
const form = document.querySelector('#auditForm');
if (form) form.addEventListener('submit', async event => { event.preventDefault(); const status = form.querySelector('.status'); const button = form.querySelector('button[type=submit]'); if (!configured) { setStatus(status, 'Firebase is not configured. Add the web app configuration first.', true); return; } button.disabled = true; setStatus(status, 'Sending securely…'); try { const values = formObject(form); await httpsCallable(functions, 'requestAudit')({ name: values.name, email: values.email, domain: values.domain, service: values.service, authorization: values.authorization === 'on' }); form.reset(); setStatus(status, 'Request received. Do not send secrets or sensitive vulnerability details.'); } catch (error) { setStatus(status, error.message || 'Could not submit request.', true); } finally { button.disabled = false; } });
