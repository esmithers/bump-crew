// Paste your Supabase project's values here (Project Settings > API, or the "Connect" button).
// The publishable/anon key is meant to be public: the database rules in supabase/schema.sql are what keep data private.
// Never put the secret / service_role key in this file.
window.BUMP_CONFIG = {
  url: 'https://YOUR-PROJECT-ID.supabase.co',
  key: 'YOUR-PUBLISHABLE-OR-ANON-KEY',
  // Optional, for notifications (SETUP.md step 6): the PUBLIC VAPID key. Leave '' to skip notifications.
  vapidPublicKey: ''
};
