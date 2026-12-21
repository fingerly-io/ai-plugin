---
name: add-fingerly
description: Add Fingerly device fingerprinting and fraud detection to a web, mobile or server app. Use when the user wants to install or configure Fingerly, identify visitors or devices, or protect sign-up, login, checkout or promotions from bots, VPNs, multiple accounts and other abuse with Fingerly.
---

# Add Fingerly to an app

Fingerly identifies the device behind a session and scores how suspicious it is.

## Rules

- Do not read or print `.env` files, and never ask the user to paste a secret key into the chat. Add the variable name, and let the user fill in the value.
- The public key (`fly_pk_...`) belongs in the client. The secret key (`fly_sk_...`) stays on the server, never in client code or in a variable the bundler exposes.
- The browser and mobile SDKs collect nothing until consent is `granted`. Do not decide this for the user: ask whether the app has a consent banner to connect to, or whether they have established that no consent is needed.
- Never trust a result the client reports. The client sends only a request ID, and the server reads the result with the secret key.
- Take code from the linked guide, not from memory.

## Step 1: Look at the project

Find the framework, the package manager and the server language. If a Fingerly SDK is already installed, say what you found and ask before changing anything. If the directory has no app, ask the user which one they mean.

## Step 2: Agree on what to protect

Ask which action to start with if the user has not said: sign-up, login, checkout or a promotion. Start with one. Recipes for each: https://docs.fingerly.io/docs/use-cases.md

## Step 3: Read the guide for the stack

| Stack | Client package | Guide |
| --- | --- | --- |
| Next.js | `@fingerly/next` | https://docs.fingerly.io/docs/device-fingerprinting-nextjs.md |
| React | `@fingerly/react` | https://docs.fingerly.io/docs/device-fingerprinting-react.md |
| Nuxt | `@fingerly/nuxt` | https://docs.fingerly.io/docs/device-fingerprinting-vue-nuxt.md |
| Vue | `@fingerly/vue` | https://docs.fingerly.io/docs/device-fingerprinting-vue-nuxt.md |
| Svelte, SvelteKit | `@fingerly/svelte` | https://docs.fingerly.io/docs/device-fingerprinting-svelte.md |
| Angular | `@fingerly/angular` | https://docs.fingerly.io/docs/device-fingerprinting-angular.md |
| Any other web page | `@fingerly/web-js` | https://docs.fingerly.io/docs/quick-start.md |
| iOS | Swift package | https://docs.fingerly.io/docs/device-fingerprinting-ios.md |
| Android | Maven dependency | https://docs.fingerly.io/docs/device-fingerprinting-android.md |
| React Native | `@fingerly/react-native` | https://docs.fingerly.io/docs/device-fingerprinting-react-native.md |
| Flutter | `fingerly_flutter` | https://docs.fingerly.io/docs/device-fingerprinting-flutter.md |
| Lynx | `@fingerly/lynx` | https://docs.fingerly.io/docs/sdks/lynx.md |

On the server, use `@fingerly/node` for Node.js. For Python, Go, Java, .NET, PHP, Ruby and Rust, see https://docs.fingerly.io/docs/server-side-verification.md

## Step 4: Have the user create the keys

This part is the user's, in the dashboard at https://dashboard.fingerly.io:

1. Sign in and create a project.
2. Under **Integration > SDK keys**, create a **public** key in the **development** environment. For a web app, add the exact origin it runs on, such as `http://localhost:3000`. A public key with no allowed origins refuses every browser request. For a mobile app, add its Android package name or its Apple app ID.
3. Create a **secret** key in the same environment and store it as `FINGERLY_SECRET_KEY`. It is shown once.

Development keys are free. Write the code while the user does this.

## Step 5: Add it to the app

1. Install the packages with the project's own package manager.
2. Set the SDK up once, at the root of the app, with the public key and the consent answer.
3. Identify when the visitor acts (on submit, not on page load) with a tag that names the action, such as `signup`, and send the `requestId` with the request the app already makes.
4. On the server, call `events.verify` with the request ID, a maximum age and the same tag, before the action is carried out.

Handle every answer on the server:

- **Pending**: the result is not recorded yet. Retry after the seconds it names. This is not a verdict.
- **No usable identification**, not scored, or no request ID: missing evidence, not proof of fraud. Ask for one more check. Do not block.
- **Refused**, because the request ID is unknown, too old, carries another tag or was already used: it does not prove this action. Do not carry the action out on it. Ask for a new check.
- **Verified**: read `event.risk.level`. Log what you would have done before enforcing it, and agree the policy with the user.

If Fingerly cannot be reached from the client, the app's own request must still go through, without a request ID.

## Step 6: Check it

Run the project's type check and tests. Then start the app, carry out the action once and confirm that the server reads the event and that it appears in the dashboard. If it does not: https://docs.fingerly.io/docs/troubleshooting.md

Finish by telling the user what you changed, which action is covered, and what is left for them, such as production keys.

## More

- Privacy and consent: https://docs.fingerly.io/docs/privacy-and-consent.md
- Testing: https://docs.fingerly.io/docs/testing.md
- Serving Fingerly from the app's own domain: https://docs.fingerly.io/docs/proxy-integrations.md
- Every docs page, for agents: https://docs.fingerly.io/llms.txt
