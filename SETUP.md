# Bump Crew: setup

About 30 minutes, all free. You need three things:

- **Supabase** stores the data and handles sign-in.
- **An email sender** delivers the sign-in codes.
- **GitHub Pages** hosts the app at a web address.

## How the security works

- **Invite-only.** Only emails on the crew list can sign in. Anyone else gets "not on the crew list" and is never sent a code.
- **No passwords.** People sign in with a 6-digit code sent to their email. They stay signed in on that device until they tap Sign out.
- **The database enforces the rules,** not just the app. Even if someone found your project URL and key, row-level security returns nothing to people who aren't on the list.
- **Two levels of access.**
  - **Admins** (you, and probably mom and her partner) can edit the pregnancy details, invite people and remove people.
  - **Crew** can view, post, delete their own posts and make one baby-pool guess.
- **Kept out of search.** Search engines are told not to index the site, and a strict content security policy limits what the page can load or send.
- **Public code, private data.** GitHub's free plan only hosts public repositories, so anyone could read the app's code and the Supabase URL and publishable key in `config.js`. That's expected: the key is designed to be public, and the database rules above still keep every post, guess and name private.

## 1. Create the database (Supabase)

1. Sign up at https://supabase.com and click **New project**. Use any name, a strong database password (save it somewhere) and the region closest to you.
2. When it's ready, open **SQL Editor**, then **New query**.
3. Open `supabase/schema.sql` from this folder.
   1. Scroll to the bottom and change `you@example.com` to the email you'll sign in with, all lowercase.
   2. Paste the whole file into the editor and click **Run**. You should see "Success."
4. Go to **Project Settings → API** (or click **Connect**). Copy:
   - the **Project URL**
   - the **publishable key** (older projects call it the **anon public** key)
5. Open `config.js` in this folder and paste both values in place of the placeholders.

   Never use the **secret** or **service_role** key. It bypasses all the security rules.

## 2. Let it email codes to anyone

Supabase's built-in email only delivers to members of your Supabase team, so family wouldn't get their codes. Connect your own sender instead. The easiest option is a Gmail account:

1. Turn on 2-Step Verification for the Google account, then create an **App password** at https://myaccount.google.com/apppasswords.
2. In Supabase, go to **Authentication → Emails → SMTP Settings** and turn on **Custom SMTP**. Fill in:
   - Host: `smtp.gmail.com`
   - Port: `587`
   - Username: your Gmail address
   - Password: the app password from step 1
   - Sender email: your Gmail address
   - Sender name: `Bump Crew`
3. Click **Save**.

Brevo's free plan also works if you'd rather not use Gmail. Supabase lists other providers on the same screen.

## 3. Make the emails show a code

By default, Supabase emails a link. The app needs a 6-digit code instead, because codes also work inside the installed phone app.

Go to **Authentication → Emails → Templates**. In both the **Magic Link** and **Confirm signup** templates:

- Set the subject to `Your Bump Crew code`
- Set the body to:

```html
<h2>Your Bump Crew code</h2>
<p>Enter this code in the app to sign in:</p>
<p style="font-size:28px;font-weight:bold;letter-spacing:4px">{{ .Token }}</p>
<p>It expires soon. If you didn't ask for it, you can ignore this email.</p>
```

## 4. Put it online (GitHub Pages)

Do step 1 first, so `config.js` has your real values. Then, from inside the `bump-app` folder:

```bash
git init -b main
git add .
git commit -m "Bump Crew"
gh repo create bump-crew --public --source=. --push
gh api -X POST "repos/{owner}/{repo}/pages" -f "source[branch]=main" -f "source[path]=/"
```

After a minute or two, the app is live at `https://YOUR-GITHUB-USERNAME.github.io/bump-crew/`. Run `gh browse` and open **Settings → Pages** to see the exact address.

To update the app later:

```bash
git add . && git commit -m "Update" && git push
```

## 5. Sign in and invite the crew

The app has five tabs along the bottom: **Home**, **Updates**, **Photos**, **Lists** and **Crew**. Everything below lives in the **Crew** tab.

1. Open your new address, enter your email, and type in the code you receive.
2. Enter the due date and the other details. Then tap **Add photo** on the polaroid at the top of Home to put up a picture of Laura and Max. Add the pets under **Fur siblings** as `Duncan (dog), Stan (cat), Leo (cat)`.
3. In the **Crew** tab, add each person's email and name.
   - For **Who are they to mom?**, set dad to **Her partner**, mom to **Mom herself**, and everyone else to **Family or friend**.
   - Make mom and dad **Admins**.

   This setting decides which "How can I support her this week?" ideas each person sees. Dad gets his own list, and family and friends get theirs. Either group can switch tabs to see the other list. You can change anyone's setting later from the crew list.
4. Text them the link.
   - **iPhone:** open it in Safari, tap **Share → Add to Home Screen**.
   - **Android:** open it in Chrome and tap **Install app**.

## 6. Notifications (optional, about 20 minutes)

The app works fine without this. Do it when you're ready.

**How the rules work**

- **Each person chooses their own.** In the **Crew** tab, everyone picks what they want: new posts, new photos, appointment reminders the day before, and a note when a new week starts.
- **Laura and Max set the family rules.** In the same place, admins can turn off photo alerts or appointment reminders for everyone in "Family & friends."
- **Each post has its own setting.** Whoever posts can choose who gets notified: Everyone, Just Laura & Max, or No one.

**Setup**

1. Make your notification keys. In a terminal, run:
   ```bash
   npx web-push generate-vapid-keys
   ```
   It prints a public key and a private key. Keep both.

2. Install the Supabase command-line tool and connect it to your project:
   ```bash
   brew install supabase/tap/supabase
   supabase login
   cd bump-app
   supabase link --project-ref YOUR-PROJECT-ID
   ```

3. Store the keys and a shared secret on Supabase. For the secret, use any long random string; `openssl rand -hex 24` makes one.
   ```bash
   supabase secrets set VAPID_PUBLIC_KEY=... VAPID_PRIVATE_KEY=... VAPID_SUBJECT=mailto:you@example.com NOTIFY_SECRET=... BUMP_TIMEZONE=America/Chicago
   ```

4. Deploy the notification function:
   ```bash
   supabase functions deploy notify --no-verify-jwt
   ```
   The `--no-verify-jwt` flag is needed because the function checks its own secret instead.

5. Send new posts and photos to it. In the dashboard, go to **Database → Webhooks → Create a new hook**. Make two hooks:
   - One with table `posts` and event **Insert**.
   - One with table `photos` and event **Insert**.

   For each hook:
   - Set the type to **Supabase Edge Functions**, then pick `notify`.
   - Add an HTTP header named `x-bump-secret`, with your secret as the value.

6. Turn on the daily reminders. Open `supabase/daily-reminders.sql` and fill in your project ID and secret. Then run it in the SQL Editor.

7. Put the **public** key in `config.js` as `vapidPublicKey`, then push the update:
   ```bash
   git add . && git commit -m "Notifications" && git push
   ```

8. Each person turns notifications on in the **Crew** tab.

   iPhones need iOS 16.4 or newer. The app also has to be added to the Home Screen and opened from there first; Apple only allows notifications for installed web apps.

**Good to know about notifications:** A notification shows the first part of the post on the lock screen. If Laura shares something private, she can set that post to **No one**.

## Updating an existing setup

If you already ran `schema.sql` with an earlier version, run the new one again. It's safe to re-run. It adds the newer pieces without touching your data: reactions, photos, private photo storage, name ideas, the to-do list and registry, and notification settings. Your email line at the bottom only needs changing the first time.

## When the baby arrives

In **Crew → Pregnancy details**, fill in **Born on**, plus the name, time, weight and length if you'd like. Then tap **Add photo** on the announcement at the top of Home.

Filling in **Born on** does three things at once:
- Home turns into the birth announcement.
- The baby pool picks its winner: closest birth date first, then closest weight.
- Every letter to the baby opens for the whole crew.

## Good to know

- **Bump photos are private.** They go into a private storage bucket that only people on the crew list can read. The app shrinks each photo before uploading, and the links it uses expire after an hour.
- **The weekly songs.** Each week has a song with the week number in the title, plus a book where one fits. These are titles and Spotify links only, with no lyrics. Laura's and Max's favorites are tagged as their picks. To change a song, edit `fun.js`.

- **Live updates.** Posts, reactions, photos and guesses show up for everyone right away, and the countdown rolls over at midnight.
- **Removing someone.** Once you remove someone from the crew list, the database stops showing them anything the next time their app checks in.
- **Inactive projects pause.** Free Supabase projects can pause after about a week with no activity. If the app stops loading, open the Supabase dashboard and click **Restore**.
- **Your data.** The data lives in your Supabase project. You can see or export every table under **Table Editor**.
