// This is a placeholder for your Stripe publishable key.
// Replace it with your actual key from the Stripe dashboard.
// It's safe to expose this key on the frontend.
const STRIPE_PUBLISHABLE_KEY = 'pk_test_TYooMQauvdEDq54NiTphI7jx003f4j1gP5';

declare global {
    interface Window {
        Stripe: any;
    }
}

let stripePromise: Promise<any> | null = null;

const getStripe = () => {
    if (!stripePromise) {
        stripePromise = new Promise((resolve) => {
            const stripe = window.Stripe(STRIPE_PUBLISHABLE_KEY);
            resolve(stripe);
        });
    }
    return stripePromise;
};

export const handleSubscription = async (priceId: string) => {
    const stripe = await getStripe();

    const { error } = await stripe.redirectToCheckout({
        lineItems: [{ price: priceId, quantity: 1 }],
        mode: 'subscription',
        // These are the URLs where the customer will be redirected after checkout.
        successUrl: `${window.location.origin}/subscribe-success`,
        cancelUrl: `${window.location.origin}/subscribe-cancel`,
    });

    if (error) {
        console.error('Error redirecting to Stripe checkout:', error);
        alert(error.message);
    }
};
