---
layout: page-modern
title: Your data requests
permalink: /delete-request/
redirect_from: /delete-request.html
description: "Ask SSoulSS to delete, correct, show or export the personal data we hold about you, for any of our products."
---

<section class="page-hero">
  <div class="rosette" data-rosette></div>
  <div class="page-hero-content">
    <h1>Your data requests</h1>
    <p>Ask us to delete, correct, show or export the personal data we hold about you, for this website or any of our products.</p>
  </div>
</section>

<div class="page-content form-layout">
  <form class="form" action="https://formspree.io/f/xanrgpld" method="POST">
    <input type="hidden" name="_subject" value="PRIVACY REQUEST: personal data">
    <div class="form-row">
      <div class="form-group"><label for="req-name">Full name</label><input id="req-name" name="name" autocomplete="name" required></div>
      <div class="form-group"><label for="req-email">Email address</label><input id="req-email" name="email" type="email" autocomplete="email" required></div>
    </div>
    <div class="form-row">
      <div class="form-group"><label for="req-type">What should we do?</label>
        <select id="req-type" name="request_type" required>
          <option value="delete">Delete my data</option>
          <option value="access">Show me my data</option>
          <option value="correct">Correct my data</option>
          <option value="export">Export my data</option>
          <option value="object">Stop or limit how my data is used</option>
        </select>
      </div>
      <div class="form-group"><label for="req-product">Which product?</label>
        <select id="req-product" name="product" required>
          <option value="docaround">DocAround (formerly Souldoc)</option>
          <option value="civic">Civic</option>
          <option value="bqqk">BQQK (formerly Bookly)</option>
          <option value="texa">Texa</option>
          <option value="soulvault">SoulVault</option>
          <option value="soulshs">SoulsHS</option>
          <option value="soulmodel">SoulModel</option>
          <option value="website">This website</option>
          <option value="all">All of them, or not sure</option>
        </select>
      </div>
    </div>
    <div class="form-group"><label for="req-details">Details that help us find your data</label><textarea id="req-details" name="details" rows="5" required aria-describedby="req-hint"></textarea></div>
    <p id="req-hint">For example, the phone number or email you signed up or booked with. Please don't include medical details or ID documents here.</p>
    <button type="submit" class="form-submit">Send request</button>
  </form>
  <aside class="side-notes">
    <div><h2>What happens next</h2><ol><li>We acknowledge your request within 7 days.</li><li>We may ask you to confirm your identity, so nobody else can request your data.</li><li>We complete it within 30 days where possible. If we have to keep something by law, we tell you what and why.</li></ol></div>
    <div><h2>Booked through a clinic or business?</h2><p>They decide how your records are kept, so it is often quickest to ask them directly. If you send the request to us, we'll pass it on and help them act on it.</p></div>
  </aside>
</div>
