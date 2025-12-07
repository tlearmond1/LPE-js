

// Auto-load Stripe.js from CDN in browser if not present
let loadStripe;
if (typeof window !== 'undefined') {
  loadStripe = async (key) => {
    if (!window.Stripe) {
      // Load Stripe.js from CDN
      await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://js.stripe.com/v3/';
        script.onload = resolve;
        script.onerror = () => reject(new Error('Failed to load Stripe.js from CDN'));
        document.head.appendChild(script);
      });
    }
    return window.Stripe(key);
  };
} else {
  try {
    // For bundlers (React/Vue)
    ({ loadStripe } = require('@stripe/stripe-js'));
  } catch (e) {
    throw new Error('Stripe.js not found. Please include Stripe.js or install @stripe/stripe-js.');
  }
}

/**
 * LearmondPaySheet - Show a modal payment sheet for web apps.
 * @param {Object} options
 * @param {string} options.publishableKey - Stripe publishable key
 * @param {string} options.clientSecret - PaymentIntent client secret
 * @param {string} [options.method] - 'card', 'us_bank', 'eu_bank', 'apple_pay', 'google_pay'
 * @param {string} [options.title] - Modal title
 * @param {string} [options.amount] - Display amount
 * @param {string} [options.buttonLabel] - Button label
 * @returns {Promise<{success: boolean, status?: string, paymentIntentId?: string, error?: string, rawResult?: any}>}
 */
class LearmondPaySheet {
  static async show({
    publishableKey,
    clientSecret,
    method = 'card',
    title = 'Pay',
    amount = '',
    buttonLabel = 'Pay',
  }) {
    // Load Stripe.js
    const stripe = await loadStripe(publishableKey);
    if (!stripe) {
      return { success: false, error: 'Failed to load Stripe.js' };
    }

    // Create modal container
    const modal = document.createElement('div');
    modal.id = 'lpe-modal';
    modal.style = 'position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:9999;background:rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;';
    modal.innerHTML = `
      <div style="background:#fff;padding:32px 24px;border-radius:16px;min-width:320px;max-width:95vw;box-shadow:0 4px 24px rgba(0,0,0,0.15);">
        <h2 style="margin-top:0;font-size:1.3em;">${title}</h2>
        <form id="lpe-form">
          <div id="lpe-element"></div>
          <button id="lpe-action" type="submit" style="margin-top:24px;width:100%;padding:12px 0;font-size:1.1em;background:#2196F3;color:#fff;border:none;border-radius:8px;">${buttonLabel}${amount ? ' - ' + amount : ''}</button>
        </form>
        <div id="lpe-out" style="margin-top:12px;font-size:0.95em;color:#d32f2f;"></div>
      </div>
    `;
    document.body.appendChild(modal);

    // Mount Stripe Element
    const elements = stripe.elements({ clientSecret });
    let element;
    if (method === 'card') {
      element = elements.create('card');
    } else if (method === 'us_bank') {
      element = elements.create('iban', { supportedCountries: ['US'] });
    } else if (method === 'eu_bank') {
      element = elements.create('iban', { supportedCountries: ['SEPA'] });
    } else if (method === 'apple_pay' || method === 'google_pay') {
      // For demo: fallback to card (real Apple/Google Pay needs Payment Request Button)
      element = elements.create('card');
    } else {
      element = elements.create('card');
    }
    element.mount('#lpe-element');

    // Handle form submit
    return new Promise((resolve) => {
      document.getElementById('lpe-form').onsubmit = async (e) => {
        e.preventDefault();
        document.getElementById('lpe-action').disabled = true;
        document.getElementById('lpe-out').textContent = 'Processing...';
        let result;
        try {
          result = await stripe.confirmCardPayment(clientSecret, {
            payment_method: { card: element },
          });
        } catch (err) {
          document.getElementById('lpe-out').textContent = err.message;
          document.getElementById('lpe-action').disabled = false;
          return;
        }
        if (result.error) {
          document.getElementById('lpe-out').textContent = result.error.message;
          document.getElementById('lpe-action').disabled = false;
          resolve({ success: false, error: result.error.message, rawResult: result });
        } else if (result.paymentIntent && result.paymentIntent.status === 'succeeded') {
          document.body.removeChild(modal);
          resolve({ success: true, status: result.paymentIntent.status, paymentIntentId: result.paymentIntent.id, rawResult: result });
        } else {
          document.getElementById('lpe-out').textContent = 'Payment not completed.';
          document.getElementById('lpe-action').disabled = false;
          resolve({ success: false, status: result.paymentIntent?.status, paymentIntentId: result.paymentIntent?.id, rawResult: result });
        }
      };
      // Allow modal close on background click
      modal.onclick = (e) => {
        if (e.target === modal) {
          document.body.removeChild(modal);
          resolve({ success: false, error: 'dismissed' });
        }
      };
    });
  }
}

// Expose globally for browser builds
if (typeof window !== 'undefined') {
  window.LearmondPaySheet = LearmondPaySheet;
}
