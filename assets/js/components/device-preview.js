import {
  DASHBOARD_SCREEN, DEVICE_STEPS, FIRST_STEP, RECEIVER_SCREENS, SENDER_SCREENS,
} from '../data/chat-demo.js';
import { html } from '../utils/html.js';
import { screenshotImage } from './screenshot-image.js';

/** Shown width: narrow screens first, then the two-column layout. */
const DASHBOARD_SIZES = '(max-width: 60rem) 80vw, 45vw';
const PHONE_SIZES = '(max-width: 60rem) 25vw, 14vw';

const phoneScreen = ({ screenshot, steps }) => {
  const hidden = steps.includes(FIRST_STEP) ? '' : 'hidden';
  return screenshotImage({
    group: 'app',
    id: screenshot,
    sizes: PHONE_SIZES,
    attributes: `data-steps="${steps.join(' ')}" ${hidden}`,
  });
};

const device = (modifier, steps, content) => {
  const active = steps.includes(FIRST_STEP) ? ' is-active' : '';
  return html`
    <div class="device device--${modifier}${active}" data-active-steps="${steps.join(' ')}">
      ${content}
    </div>
  `;
};

const dashboardScreen = () => screenshotImage({
  group: 'dashboard',
  id: DASHBOARD_SCREEN,
  sizes: DASHBOARD_SIZES,
});

/** The dashboard and the two phones that the chat demo brings into focus. */
export function devicePreview() {
  return html`
    <div class="devices" id="chat-demo-devices" aria-hidden="true">
      ${device('browser', DEVICE_STEPS.dashboard, dashboardScreen())}
      ${device('phone', DEVICE_STEPS.sender, SENDER_SCREENS.map(phoneScreen))}
      ${device('phone device--phone-second', DEVICE_STEPS.receiver, RECEIVER_SCREENS.map(phoneScreen))}
    </div>
  `;
}
