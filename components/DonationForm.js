import { useState } from 'react';
import { Elements, useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

// Componente interno que maneja el pago
const CheckoutForm = ({ amount }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    const { error: submitError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/gracias`,
      },
      redirect: 'if_required',
    });

    if (submitError) {
      setError(submitError.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="success-message">
        <h3>¡Gracias por tu donación!</h3>
        <p>Tu apoyo es fundamental para los damnificados.</p>
        <p>Recibirás un correo con tu comprobante.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="donation-form">
      <PaymentElement />
      {error && <div className="error">{error}</div>}
      <button type="submit" disabled={!stripe || loading}>
        {loading ? 'Procesando...' : `Donar $${amount}`}
      </button>
    </form>
  );
};

// Componente principal que obtiene el clientSecret
const DonationForm = ({ amount }) => {
  const [clientSecret, setClientSecret] = useState(null);
  const [loadingSecret, setLoadingSecret] = useState(false);

  const handleDonate = async () => {
    setLoadingSecret(true);
    const res = await fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount, currency: 'usd' }),
    });
    const data = await res.json();
    if (data.clientSecret) {
      setClientSecret(data.clientSecret);
    } else {
      alert('Error al iniciar el pago. Intenta de nuevo.');
    }
    setLoadingSecret(false);
  };

  if (clientSecret) {
    return (
      <Elements stripe={stripePromise} options={{ clientSecret }}>
        <CheckoutForm amount={amount} />
      </Elements>
    );
  }

  return (
    <div className="donation-trigger">
      <button onClick={handleDonate} disabled={loadingSecret}>
        {loadingSecret ? 'Preparando...' : `Donar $${amount}`}
      </button>
    </div>
  );
};

export default DonationForm;