/** The four steps of one message. Text: route.<id>.title and route.<id>.text */
export const CHAT_STEPS = ['send', 'notify', 'read', 'team'];

export const FIRST_STEP = 1;

/** The steps during which each device is in focus. */
export const DEVICE_STEPS = {
  sender: [1, 3],
  receiver: [2, 3],
  dashboard: [4],
};

/** What each phone shows during each step (screenshots of the app group). */
export const SENDER_SCREENS = [
  { screenshot: 'conversation', steps: [1, 2] },
  { screenshot: 'conversation-read', steps: [3, 4] },
];

export const RECEIVER_SCREENS = [
  { screenshot: 'notification', steps: [1, 2] },
  { screenshot: 'conversation-lina', steps: [3, 4] },
];

export const DASHBOARD_SCREEN = 'analytics';
