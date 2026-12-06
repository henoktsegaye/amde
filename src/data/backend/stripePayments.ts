import type { Node } from '../content'

export const stripePayments: Node = {
  id: 'stripe-payments', title: 'Payment Processing with Stripe', prereqs: ['apis', 'relational-dbs'],
  sections: [{
    id: 'stripe-order-lifecycle', title: 'From Checkout to fulfillment and refunds',
    lessons: [
      {
        id: 'stripe-checkout-session', title: 'Create a Checkout Session for an order', minutes: 5,
        screens: [{
          id: 'stripe-server-price', title: 'The server owns the price', blocks: [
            { type: 'text', body: 'Start with a local order and a checkout attempt. Authenticate the buyer, verify the items and quantities against your catalog, and persist the expected amount and currency. For hosted Checkout, the browser receives a Session URL and Stripe collects payment details.' },
            { type: 'code', lang: 'typescript', body: `// Server-side excerpt. order and attempt are already persisted.
// priceId comes from the trusted catalog for this order.
const session = await stripe.checkout.sessions.create({
  mode: 'payment',
  line_items: [{ price: order.priceId, quantity: order.quantity }],
  client_reference_id: order.id,
  success_url: appOrigin + '/orders/' + order.id,
  cancel_url: appOrigin + '/cart',
}, { idempotencyKey: attempt.id })

await saveStripeSession(attempt.id, session.id)
return { checkoutUrl: session.url }` },
            { type: 'example', title: 'The create request times out', body: 'The response may have been lost after Stripe created the Session. Retry the same attempt with the same idempotency key and parameters. A changed cart calls for re-pricing and a new attempt. Reconcile old attempts before opening another one if payment may already have succeeded.' },
            { type: 'reading-link', title: 'Stripe · Idempotent requests', href: 'https://docs.stripe.com/api/idempotent_requests' },
          ],
        }],
      },
      {
        id: 'stripe-webhook-fulfillment', title: 'Confirm payment and fulfill once', minutes: 7,
        screens: [{
          id: 'stripe-confirmation', title: 'Follow a payment after the tab closes', blocks: [
            { type: 'walkthrough', label: 'A delayed payment arrives twice', frames: [
              { title: 'Checkout completes', body: 'The buyer finishes Checkout and closes the tab. Some payment methods still have an unpaid Session at this point. Keep the local order pending and let the confirmation page read its state.' },
              { title: 'Verify the event', body: 'Use the raw request body, Stripe-Signature header and endpoint signing secret with the Stripe SDK. Reject invalid signatures. Durably enqueue the verified event before returning success so a worker can process it after a restart.' },
              { title: 'Reconcile the order', body: 'For checkout.session.completed and checkout.session.async_payment_succeeded, retrieve the Session server-side. Match it to the local order, validate amount and currency, and require paid status for this paid-product example. Handle async failure as a separate outcome.' },
              { title: 'Deliver once', body: 'In one database transaction, claim a unique fulfillment key for the local order and enqueue its delivery. Two workers can receive valid events for the same purchase. The unique key allows only one claim. Make the external delivery retryable with that same identity.' },
            ] },
            { type: 'code', lang: 'typescript', body: `// Preserve the request bytes before any JSON middleware.
const event = stripe.webhooks.constructEvent(
  rawBody, signatureHeader, endpointSigningSecret
)
// A unique event ID deduplicates deliveries of this event.
await inbox.insertIfAbsent(event.id, event)
return new Response(null, { status: 200 })` },
            { type: 'check', prompt: 'Why keep both an event ID and an order fulfillment key?', answer: 'The event ID handles redelivery of the same event. Several distinct events or Sessions can still refer to the same order. The business key protects the entitlement or shipment. Reconcile any second successful payment separately.' },
            { type: 'reading-link', title: 'Stripe · Checkout fulfillment and delayed payment methods', href: 'https://docs.stripe.com/checkout/fulfillment' },
            { type: 'reading-link', title: 'Stripe · Verify and receive webhook events', href: 'https://docs.stripe.com/webhooks' },
          ],
        }],
      },
      {
        id: 'stripe-refunds', title: 'Track refunds and reconcile failures', minutes: 4,
        screens: [{
          id: 'stripe-refund-state', title: 'Keep a refund record for each adjustment', blocks: [
            { type: 'example', title: 'Return one item', body: 'A customer paid USD 60 and returns a USD 20 item. Keep the original 6,000-cent payment and create a separate 2,000-cent refund request. Authorize the operator, check the remaining refundable amount and use a stable request key for retries.' },
            { type: 'text', body: 'Persist the Stripe refund ID and track its status. A refund request can be pending or fail. Reconcile events against provider state, then update the local refund balance. Updating inventory or revoking access is a separate product decision.' },
            { type: 'check', prompt: 'What should a test-mode run prove?', answer: 'Exercise a successful purchase, a declined payment, repeated webhook delivery and a partial refund. Check the final order state, fulfillment count and refunded amount after each case.' },
            { type: 'reading-link', title: 'Stripe · Refund status and partial refunds', href: 'https://docs.stripe.com/refunds' },
            { type: 'reading-link', title: 'Stripe · Test payments', href: 'https://docs.stripe.com/testing' },
          ],
        }],
      },
    ],
    quiz: { id: 'stripe-order-lifecycle-quiz', questions: [
      { id: 'session-retry', type: 'mc', prompt: 'The Session creation response timed out for an unchanged cart. Which retry belongs to the same attempt?', options: ['A new order and fresh key', 'Identical parameters and the same attempt key', 'Mark the local order paid'], answer: 1, explanation: 'The previous call may already have succeeded. A stable key lets Stripe recognize the same request.', review: { lessonId: 'stripe-checkout-session', screenId: 'stripe-server-price', title: 'Retry one checkout attempt' } },
      { id: 'delayed', type: 'mc', prompt: 'A paid-product Session is complete but still unpaid. What should fulfillment do?', options: ['Ship immediately', 'Ask the browser to confirm payment', 'Keep the order pending and reconcile the later payment result'], answer: 2, explanation: 'A delayed method can finish Checkout before funds are confirmed.', review: { lessonId: 'stripe-webhook-fulfillment', screenId: 'stripe-confirmation', title: 'Follow a delayed payment' } },
      { id: 'refund-balance', type: 'mc', prompt: 'A 2,000-cent refund on a 6,000-cent payment succeeded. How should the ledger represent it?', options: ['Keep the payment and record the separate refund', 'Replace the payment with a 4,000-cent payment', 'Delete the payment and recreate the order'], answer: 0, explanation: 'Separate records preserve what was collected and what was returned.', review: { lessonId: 'stripe-refunds', screenId: 'stripe-refund-state', title: 'Track each adjustment' } },
    ] },
  }],
}
