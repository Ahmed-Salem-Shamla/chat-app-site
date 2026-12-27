/**
 * Every screenshot, in gallery order.
 * File: assets/images/<group>/<id>.webp    Text: shot.<group>.<id>
 * Phones get assets/images/<group>/small/<id>.webp, which is `smallWidth` wide.
 * `demoIds` are used by the chat demo only, not shown in the gallery, and have no text.
 */
export const SCREENSHOTS = {
  app: {
    width: 720,
    height: 1600,
    smallWidth: 360,
    ids: [
      'splash', 'onboarding', 'signup', 'login', 'otp', 'chats', 'conversation', 'notification',
      'search', 'contact', 'profile', 'edit-profile', 'settings', 'blocked', 'account-blocked',
    ],
    demoIds: ['conversation-read', 'conversation-lina'],
  },
  dashboard: {
    width: 1600,
    height: 651,
    smallWidth: 800,
    ids: ['analytics', 'users', 'user-details', 'admins', 'people', 'legal'],
    demoIds: [],
  },
};
