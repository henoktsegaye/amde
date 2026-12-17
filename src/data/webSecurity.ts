import { webSecurityOpening, webSecurityProject } from './introductions/webSecurity.ts'
import { introduce } from './introductions/chapter.ts'
import { webSecurityCases } from './practice/webSecurity.ts'
import { withPractice } from './practice/expand.ts'
import type { Subject } from './content'

import { securityCourses } from './securityCourse.ts'

const original: Subject = {
  id: 'web-security',
  title: 'Security Engineering',
  accent: '#075985',
  tint: 'rgba(7,89,133,0.12)',
  description: 'Trace web attacks, secure a multi-tenant app and practice assessment and incident response.',
  nodes: [
    {
      id: 'security',
      title: 'Application and data protection',
      prereqs: [],
      sections: [
        {
          id: 'be-web-security',
          title: 'Web security fundamentals',
          lessons: [
            {
              id: 'owasp-top-10', title: 'OWASP Top 10', minutes: 7,
              screens: [
                {
                  id: 'injection', title: 'Bind query values',
                  blocks: [
                    { type: 'text', body: "Keep SQL structure fixed and bind values through the driver. When a request controls a sort field, map it to one of the columns the application supports. A value parameter cannot represent a column identifier." },
                    { type: 'example', title: 'In practice', body: "A report filter accepts a customer name containing an apostrophe. A bound parameter preserves the full value and leaves the query structure unchanged. Add that ordinary name to a repository test." },
                  ],
                },
                {
                  id: 'broken-access-control', title: 'Every query is tenant-scoped',
                  blocks: [
                    { type: 'text', body: "Authentication identifies the caller. Authorization answers whether that caller may perform this action on this resource. Enforce membership and permissions on every server entry point and deny by default." },
                    { type: 'example', title: 'In practice', body: "A support agent may read orders for shop A. The order query checks both the requested ID and the authorized shop, including for exports and background jobs." },
                  ],
                },
                {
                  id: 'ssrf', title: 'Server-side request forgery',
                  blocks: [
                    { type: 'text', body: "A server that fetches user-selected destinations needs a destination policy. Prefer approved provider identifiers mapped to configured endpoints. Restrict outbound network access and control redirects when they are supported." },
                    { type: 'example', title: 'In practice', body: "For shipping rates, the client selects a carrier ID. The backend maps the ID to a configured carrier endpoint and the egress policy restricts the destinations its worker can reach." },
                  ],
                },
              ],
            },
            {
              id: 'hashing-and-encryption', title: 'Hashing vs encryption', minutes: 5,
              screens: [
                {
                  id: 'when-sha-is-enough', title: 'When a fast hash is enough',
                  blocks: [
                    { type: 'text', body: "Passwords often have low entropy. Store salted password hashes with a purpose-built, expensive password hashing function such as Argon2id using a maintained library. High-entropy random tokens have different guessing resistance and can be looked up by digest." },
                    { type: 'example', title: 'In practice', body: "A service can compare a submitted random API token’s digest to a stored digest. Password verification instead needs its stored salt and configured work factors so guessing costs more." },
                  ],
                },
                {
                  id: 'encrypt-secrets-at-rest', title: 'Encrypting credentials at rest',
                  blocks: [
                    { type: 'text', body: "Use reversible protection for a secret that must later be presented to another service. Keep access to decryption keys separate from database access and design a rotation procedure." },
                    { type: 'example', title: 'In practice', body: "A worker must present a carrier credential to buy a label. Store it in a secret manager or use authenticated encryption with a managed key, and limit decryption to the worker role." },
                  ],
                },
              ],
            },
            {
              id: 'cors-csp', title: 'CORS & CSP', minutes: 5,
              screens: [
                {
                  id: 'cors-preflight', title: 'How a CORS preflight works',
                  blocks: [
                    { type: 'text', body: "For certain cross-origin requests, the browser first sends OPTIONS to ask whether the origin, method and headers are permitted. The server must still authenticate and authorize the actual request. Cookie-authenticated writes also need CSRF defenses." },
                    { type: 'example', title: 'In practice', body: "If a dashboard moves to another origin, review the API’s origin allowlist and CSRF protections. A successful preflight alone does not establish the caller’s identity." },
                  ],
                },
                {
                  id: 'wildcard-and-credentials', title: 'Wildcard origins forbid credentials',
                  blocks: [
                    { type: 'text', body: "For credentialed cross-origin browser access, return an explicitly allowed origin and the appropriate credentials header. Vary by Origin if responses depend on that header. Limit trusted origins to ones you control." },
                    { type: 'example', title: 'In practice', body: "Allow the billing dashboard’s exact origin to read its session-backed API. An unknown origin gets no allow-origin header. Independently check the session and resource on the server." },
                  ],
                },
                {
                  id: 'cors-on-errors', title: 'Errors need CORS headers too',
                  blocks: [
                    { type: 'text', body: "Apply the intended CORS policy consistently to responses, including errors, so an allowed frontend can handle a 401 or 429. Keep response details appropriate for the caller." },
                    { type: 'example', title: 'In practice', body: "The approved dashboard receives a readable session-expired response and prompts for sign-in. Its error response uses the same origin allowlist as its success response." },
                  ],
                },
              ],
            },
            {
              id: 'server-hardening', title: 'Secrets & least privilege', minutes: 4,
              screens: [
                {
                  id: 'secrets-from-env', title: 'Keep secrets out of code',
                  blocks: [
                    { type: 'text', body: "Give each service only the credentials it needs, inject them at runtime, and keep them out of source, images and logs. Use short-lived identities where available and rehearse rotation." },
                    { type: 'example', title: 'In practice', body: "A reporting worker can read order summaries. It has no need for the refund credential. Rotating the reporting identity should leave checkout available." },
                  ],
                },
                {
                  id: 'authenticate-internal-calls', title: 'Authenticate internal callers too',
                  blocks: [
                    { type: 'text', body: "Treat a network location as routing information. Authenticate service identity and authorize the action at the receiving service. Scope identities to individual workloads and audit sensitive operations." },
                    { type: 'example', title: 'In practice', body: "Only the fulfillment worker may request a shipping label. The API verifies the worker identity, its audience and its permission before processing the order." },
                  ],
                },
              ],
            },
          ],
          quiz: { id: 'web-security-quiz', questions: [
            {
              id: 'broken-access-control', type: 'mc', prompt: "An authenticated employee opens an order. What must the backend check?",
              options: ["Permission for that order in its shop", "Only that the employee signed in", "Only that the order ID exists"], answer: 0,
              explanation: "Identity and resource authorization are distinct checks.",
              review: { lessonId: 'owasp-top-10', screenId: 'broken-access-control', title: "Every query is tenant-scoped" },
            },
            {
              id: 'when-sha-is-enough', type: 'mc', prompt: "What should a service store to verify a password?",
              options: ["An unsalted fast digest", "A reversibly encrypted password for normal sign-in", "A salted hash from a password-hashing library"], answer: 2,
              explanation: "A purpose-built password hash makes offline guessing more expensive.",
              review: { lessonId: 'hashing-and-encryption', screenId: 'when-sha-is-enough', title: "When a fast hash is enough" },
            },
            {
              id: 'cors-preflight', type: 'mc', prompt: "A browser preflight succeeded. Which check still belongs in the payment handler?",
              options: ["Authorize the actual action on the order", "Accept whatever shop ID the browser sent", "Treat the origin header as the user identity"], answer: 0,
              explanation: "CORS governs browser cross-origin access. The handler still enforces identity and permission.",
              review: { lessonId: 'cors-csp', screenId: 'cors-preflight', title: "How a CORS preflight works" },
            },
          ] },
        },
      ],
    },

    {
      id: 'browser-defenses', title: 'Browser sessions & request integrity', prereqs: ['security'],
      sections: [{
        id: 'ws-session-boundary', title: 'Protect an authenticated browser session',
        lessons: [{
          id: 'ws-cookie-session', title: 'Protect state-changing requests', minutes: 5,
          screens: [{
            id: 'ws-request-intent', title: 'What proves the user intended this change?',
            blocks: [
              { type: 'text', body: 'A browser may attach session cookies automatically. For a cookie-authenticated state-changing endpoint, use the framework’s CSRF protection, validate the expected origin as appropriate, and choose a SameSite policy compatible with your sign-in flow. Keep GET operations free of side effects.' },
              { type: 'example', title: 'Change a billing address', body: 'The form submits the framework-issued CSRF token along with the update. The server verifies the token and session, checks membership of the billing account, then validates the address. Each check answers a different question.' },
              { type: 'reading-link', title: 'OWASP · CSRF prevention', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html' },
            ],
          }],
        }, {
          id: 'ws-render-content', title: 'Display untrusted text safely', minutes: 4,
          screens: [{
            id: 'ws-comment-text', title: 'Render a customer comment on a receipt',
            blocks: [
              { type: 'text', body: 'Render plain text through the framework’s escaped text binding. If rich HTML is a product requirement, use an appropriate maintained sanitizer and an explicit formatting policy. A restrictive Content Security Policy adds a browser-enforced layer governing resources such as scripts.' },
              { type: 'code', lang: 'tsx', body: 'function ReceiptNote({ note }: { note: string }) {\n  return <p>{note}</p>\n}' },
              { type: 'check', prompt: 'What should happen when a customer types angle brackets into a plain-text note?', answer: 'The receipt should display the characters as text. A regression test can check the text content and confirm the component creates only the expected elements.' },
              { type: 'reading-link', title: 'OWASP · Cross-site scripting prevention', href: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html' },
            ],
          }],
        }],
        quiz: { id: 'ws-session-boundary-quiz', questions: [
          { id: 'intent', type: 'mc', prompt: 'A session cookie identifies a buyer. What protects a billing update against a forged cross-site request?', options: ['Changing the endpoint name', 'Framework CSRF protection on the update', 'Displaying the current balance'], answer: 1, explanation: 'The server must validate the request using its CSRF defense and separately authorize the buyer.', review: { lessonId: 'ws-cookie-session', screenId: 'ws-request-intent', title: 'Protect a billing update' } },
          { id: 'render', type: 'mc', prompt: 'How should a React receipt display a plain-text customer note?', options: ['Use an escaped text binding', 'Insert it as raw HTML', 'Trust any text from a signed-in customer'], answer: 0, explanation: 'A text binding keeps the value in the text context that the product requires.', review: { lessonId: 'ws-render-content', screenId: 'ws-comment-text', title: 'Render a customer note' } },
        ] },
      }],
    },
  ],
}

const nodes = securityCourses()
for (const legacy of original.nodes) {
  const node = nodes.find(item => item.id === legacy.id)!
  if (node.id === 'security') node.sections.push(...legacy.sections)
  else node.sections.unshift(...legacy.sections)
}
const webSecurityBase: Subject = { ...original, nodes }

export const webSecurity = introduce(withPractice(webSecurityBase, webSecurityCases), webSecurityOpening, webSecurityProject)
