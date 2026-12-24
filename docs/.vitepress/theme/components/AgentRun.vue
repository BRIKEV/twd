<script setup>
// A real loop on BRIKEV/twd-backoffice-example with the quantity check removed
// from the order form. The twd-cli lines are its own output, shortened.
const failure = `  Passed: 0 | Failed: 1 | Skipped: 0

  × Order form > Creating an order > should reject a line with quantity 0
    Unable to find an element with the text: At least 1.`
</script>

<template>
  <figure class="run">
    <ol class="run-steps">
      <li class="run-step">
        <p class="run-title">You ask</p>
        <p class="run-ask">The order form accepts a quantity of 0. Write a test for it and fix it.</p>
      </li>
      <li class="run-step">
        <p class="run-title">It writes the test</p>
        <pre tabindex="0"><code><span class="run-add">+ await fillLine(1, 'USB-C dock', '0', '189')</span>
<span class="run-add">+ await userEvent.click(await screenDom.findByRole('button', { name: 'Create order' }))</span>
<span class="run-add">+ twd.should(await screenDom.findByText('At least 1'), 'be.visible')</span></code></pre>
      </li>
      <li class="run-step">
        <p class="run-title">It runs it and reads why it fails</p>
        <pre tabindex="0"><code><span class="run-cmd">$ npx twd-cli run --test "should reject a line with quantity 0"</span>
<span class="run-fail">{{ failure }}</span></code></pre>
      </li>
      <li class="run-step">
        <p class="run-title">It fixes the form</p>
        <pre tabindex="0"><code><span class="run-del">- quantity: z.number({ error: 'Enter a quantity' }).int(),</span>
<span class="run-add">+ quantity: z.number({ error: 'Enter a quantity' }).int().min(1, 'At least 1'),</span></code></pre>
      </li>
      <li class="run-step">
        <p class="run-title">It runs every test of the form</p>
        <pre tabindex="0"><code><span class="run-cmd">$ npx twd-cli run --test "Order form"</span>
<span class="run-pass">  Passed: 8 | Failed: 0 | Skipped: 0</span></code></pre>
      </li>
    </ol>
    <figcaption>twd-cli output from a real run, shortened.</figcaption>
  </figure>
</template>

<style scoped>
.run {
  margin: 0;
  min-width: 0;
}

.run-steps {
  margin: 0;
  padding: 0;
  list-style: none;
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  background: var(--vp-c-bg-soft);
}

.run-step {
  padding: 14px 18px;
}

.run-step + .run-step {
  border-top: 1px solid var(--vp-c-border);
}

.run-title {
  margin: 0 0 6px;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.run-ask {
  margin: 0;
  font-size: 0.9375rem;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.run pre {
  margin: 0;
  overflow-x: auto;
}

.run code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.72rem;
  line-height: 1.7;
  white-space: pre;
  color: var(--vp-c-text-1);
}

.run-add,
.run-pass {
  color: var(--pipeline-green);
}

.run-del,
.run-fail {
  color: var(--vp-c-danger-1);
}

.run figcaption {
  margin-top: 10px;
  font-size: 0.8125rem;
  color: var(--vp-c-text-2);
}
</style>
