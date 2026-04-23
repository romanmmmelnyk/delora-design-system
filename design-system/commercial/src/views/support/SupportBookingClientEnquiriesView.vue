<template>
  <SupportArticleLayout
    eyebrow="Support"
    title="Booking &amp; client enquiries"
    lead="Booking in Delora is built into your workspace: you control availability, time off, and how new requests reach you — then you respond from the same dashboard thread."
  >
    <section class="sup-art-block" aria-labelledby="bc-inproduct-heading">
      <h2 id="bc-inproduct-heading" class="sup-art-block__title">What you manage in the product</h2>
      <p class="sup-art-block__text">
        From the dashboard you can set <strong>working hours</strong>, mark <strong>holidays or time off</strong> when
        your plan includes those tools, and tune how <strong>online booking</strong> behaves — buffers, what is shown
        publicly, and the link you share when you want clients to propose a time. Incoming items show up as
        <strong>requests</strong> you can confirm, adjust, or turn down without losing context in a separate inbox.
      </p>
      <p class="sup-art-block__text">
        Your public site and booking entry points stay consistent with the rest of Delora: one profile, one thread, one
        place to see what was agreed.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="bc-clients-heading">
      <h2 id="bc-clients-heading" class="sup-art-block__title">Client enquiries</h2>
      <p class="sup-art-block__text">
        “Client enquiries” means messages or booking flows that arrive through Delora — not email forwarding we operate
        for unrelated addresses. If someone contacts you outside the app, you can still log outcomes in your own
        workflow; Delora support cannot see third-party inboxes.
      </p>
      <p class="sup-art-block__text">
        If a message or request feels abusive, fraudulent, or unsafe, stop engaging and use
        <router-link to="/support/trust-safety-impersonation" class="sup-art-inline">Trust, safety &amp; impersonation</router-link>
        so the right queue can review it.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="bc-more-heading">
      <h2 id="bc-more-heading" class="sup-art-block__title">Product overview</h2>
      <p class="sup-art-block__text">
        The marketing
        <router-link to="/product/booking" class="sup-art-inline">Booking</router-link>
        page walks through availability, the dashboard flow, and what clients see. Plan limits (for example whether
        booking features apply to your tier) follow
        <router-link to="/support/plans-subscriptions" class="sup-art-inline">Plans &amp; subscriptions</router-link>.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="bc-help-heading">
      <h2 id="bc-help-heading" class="sup-art-block__title">Something broken or confusing?</h2>
      <p class="sup-art-block__text">
        Use
        <router-link to="/support?reason=technical_bug" class="sup-art-inline">Support → Bug or technical issue</router-link>
        with steps, URLs, and what you expected vs what happened — for example a request stuck “pending”, a missing
        slot, or a calendar that will not save.
      </p>
    </section>
  </SupportArticleLayout>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';

export default {
  name: 'SupportBookingClientEnquiriesView',
  components: { SupportArticleLayout },
};
</script>
