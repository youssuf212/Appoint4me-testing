// This is a placeholder for your Stripe publishable key.
// Replace it with your actual key from the Stripe dashboard.
// It's safe to expose this key on the frontend.
const STRIPE_PUBLISHABLE_KEY = 'pk_test_...YOUR_PUBLISHABLE_KEY';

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

    // In a real application, you would create a Checkout Session on your server.
    // However, for this frontend-only demo, we can use client-only Checkout.
    // This is less flexible but doesn't require a backend.

    const { error } = await stripe.redirectToCheckout({
        lineItems: [{ price: priceId, quantity: 1 }],
        mode: 'subscription',
        // These are the URLs where the customer will be redirected after checkout.
        successUrl: `${window.location.origin}/subscribe-success`,
        cancelUrl: `${window.location.origin}/subscribe-cancel`,
    });

    if (error) {
        console.error('Error redirecting to Stripe checkout:', error);
        // Handle the error, e.g., display a message to the user.
        alert(error.message);
    }
};
