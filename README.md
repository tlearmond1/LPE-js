# LPE (Learmond Pay Element)

A reusable Flutter package for Stripe payment sheets, providing a simple modal interface for card, bank, Apple Pay, and Google Pay payments.

## Features
- Stripe Payment Sheet integration
- Card, US bank, EU bank, Apple Pay, Google Pay support
- Modal bottom sheet UI
- Easy API for payment confirmation and result handling

## Installation
Install via npm:
```bash
npm install learmond-pay-element
```

## Framework-specific Usage
```js
import { LearmondPaySheet } from 'learmond-pay-element';

const result = await LearmondPaySheet.show({
  publishableKey: 'pk_test_...',
  clientSecret: 'pi_..._secret_...',
  method: 'card', // or 'us_bank', 'eu_bank', 'apple_pay', 'google_pay'
  title: 'Pay $10.00',
});
if (result.success) {
  // Payment succeeded
}
```

### React
```js
import { LearmondPaySheet } from 'learmond-pay-element';

async function handlePay() {
  const result = await LearmondPaySheet.show({
    publishableKey: 'pk_test_...',
    clientSecret: 'pi_..._secret_...',
    method: 'card',
    title: 'Pay $10.00',
  });
  if (result.success) {
    // Payment succeeded
  }
}
```

### Vue
```js
import { LearmondPaySheet } from 'learmond-pay-element';

export default {
  methods: {
    async handlePay() {
      const result = await LearmondPaySheet.show({
        publishableKey: 'pk_test_...',
        clientSecret: 'pi_..._secret_...',
        method: 'card',
        title: 'Pay $10.00',
      });
      if (result.success) {
        // Payment succeeded
      }
    }
  }
}
```

### Vanilla JS
```html
<script src="/path/to/LearmondPaySheet.js"></script>
<script>
  async function handlePay() {
    const result = await window.LearmondPaySheet.show({
      publishableKey: 'pk_test_...',
      clientSecret: 'pi_..._secret_...',
      method: 'card',
      title: 'Pay $10.00',
    });
    if (result.success) {
      // Payment succeeded
    }
  }
</script>
```

## API
- `LearmondPaySheet.show({...})` — Shows the payment sheet and returns a result object: `{ success, status, paymentIntentId, error, rawResult }`.
- Supports custom titles, amounts, and button labels.

## Example
See `example/` for a full integration example.

## License
MIT

## Author
The Learmond Corporation