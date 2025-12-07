import { LearmondPaySheet } from '../src/LearmondPaySheet.js';

// Example usage: show the payment sheet when a button is clicked
async function showPaySheet() {
  const result = await LearmondPaySheet.show({
    publishableKey: 'pk_test_...', // Replace with your Stripe publishable key
    clientSecret: 'pi_..._secret_...', // Replace with your PaymentIntent client secret
    method: 'card', // or 'us_bank', 'eu_bank', 'apple_pay', 'google_pay'
    title: 'Pay $10.00',
  });
  if (result.success) {
    alert('Payment succeeded!');
  } else {
    alert('Payment failed: ' + (result.error || 'Unknown error'));
  }
}

document.getElementById('pay-btn').addEventListener('click', showPaySheet);
