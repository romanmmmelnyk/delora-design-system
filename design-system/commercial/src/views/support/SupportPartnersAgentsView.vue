<template>
  <SupportArticleLayout
    eyebrow="Support"
    title="Partners &amp; agents"
    lead="“Partners” can mean spotlight collaborations on our marketing site, or the agency workflow inside the product. Agents represent models in Delora — billing and subscriptions stay tied to each model’s account."
  >
    <section class="sup-art-block" aria-labelledby="pa-partners-heading">
      <h2 id="pa-partners-heading" class="sup-art-block__title">Marketing &amp; programme partners</h2>
      <p class="sup-art-block__text">
        We highlight collaborators — events, media, and organisations — who align with how we think about craft and
        clarity. See who we feature on
        <router-link to="/partners" class="sup-art-inline">Partners</router-link>.
      </p>
      <p class="sup-art-block__text">
        If you represent an agency or desk and want co-marketing, onboarding support, or a closer line during busy
        weeks, read the
        <router-link to="/partners/program" class="sup-art-inline">Partners Program</router-link>
        and use
        <router-link to="/partners/apply" class="sup-art-inline">Apply as a partner</router-link>
        to send details by email. For ad-hoc press or media enquiries you can also use
        <router-link to="/support?reason=partnership" class="sup-art-inline">Support → Partnership or press</router-link>.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="pa-agents-heading">
      <h2 id="pa-agents-heading" class="sup-art-block__title">Agent accounts in the product</h2>
      <p class="sup-art-block__text">
        <strong>Agents</strong> sign in to Delora like anyone else, then work across the models they manage — rosters,
        sites, availability, and client-facing links — without juggling separate spreadsheets for every talent.
        Overview and positioning:
        <router-link to="/agents" class="sup-art-inline">Agents</router-link>.
      </p>
      <p class="sup-art-block__text">
        <strong>Subscription and card charges belong to the model</strong>, not the agent login. Open Billing while
        managing the correct profile to see plan context, or switch account type if you are also a Delora customer in
        your own right.
      </p>
      <p class="sup-art-block__text">
        Agent management (inviting reps, permissions, and what they can change) follows your plan — typically a
        <strong>Pro</strong>-level capability where enabled. Check
        <router-link to="/support/plans-subscriptions" class="sup-art-inline">Plans &amp; subscriptions</router-link>
        if something is greyed out unexpectedly.
      </p>
    </section>

    <section class="sup-art-block" aria-labelledby="pa-help-heading">
      <h2 id="pa-help-heading" class="sup-art-block__title">Need help?</h2>
      <p class="sup-art-block__text">
        Product bugs while managing a roster:
        <router-link to="/support?reason=technical_bug" class="sup-art-inline">Bug or technical issue</router-link>.
        Commercial or partnership discussions:
        <router-link to="/support?reason=partnership" class="sup-art-inline">Partnership or press</router-link>.
      </p>
    </section>
  </SupportArticleLayout>
</template>

<script>
import SupportArticleLayout from '../../components/support/SupportArticleLayout.vue';

export default {
  name: 'SupportPartnersAgentsView',
  components: { SupportArticleLayout },
};
</script>
