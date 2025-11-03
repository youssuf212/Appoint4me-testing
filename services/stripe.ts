// IMPORTANT: Using the user's provided Stripe TEST Publishable Key.
const STRIPE_PUBLISHABLE_KEY = 'pk_test_51OYocfEkGVDtzf9lmCpqiZmX0DfsBTJsjoI7oq2LA5JXw5RxqmRJfcOPERy5zjgq7Nmzpk8RnuWxdYDUbMAb11lG000t51WZZc';

// Declare Stripe on the window object for TypeScript
declare global {
    interface Window {
        Stripe: any;
    }
}

// Singleton promise to ensure Stripe is only loaded and initialized once.
let stripePromise: Promise<any> | null = null;

const getStripe = (): Promise<any> => {
    if (!stripePromise) {
        stripePromise = new Promise((resolve, reject) => {
            // Check if the Stripe script has already loaded and the object is available
            if (window.Stripe) {
                resolve(window.Stripe(STRIPE_PUBLISHABLE_KEY));
                return;
            }

            // Find the Stripe script tag on the page
            const script = document.querySelector('script[src^="https://js.stripe.com"]');
            
            if (script) {
                // If the script is found, add an event listener for when it finishes loading
                script.addEventListener('load', () => {
                    // Once loaded, initialize Stripe and resolve the promise
                    if (window.Stripe) {
                        resolve(window.Stripe(STRIPE_PUBLISHABLE_KEY));
                    } else {
                        reject(new Error('Stripe.js loaded but window.Stripe is not available.'));
                    }
                });

                // Add an error handler in case the script fails to load
                script.addEventListener('error', () => {
                    reject(new Error('Failed to load Stripe.js script.'));
                });
            } else {
                // If the script tag isn't found in the DOM, reject the promise
                reject(new Error('Stripe.js script not found. Make sure it is included in your HTML.'));
            }
        });
    }
    return stripePromise;
};

/**
 * Handles redirecting the user to Stripe Checkout for a given priceId.
 * This function now robustly waits for the Stripe.js script to be fully loaded
 * before attempting to perform any actions.
 */
export const handleSubscription = async (priceId: string) => {
    try {
        // Wait for our robust loader to provide the initialized Stripe object
        const stripe = await getStripe();

        if (!stripe) {
            throw new Error('Stripe object could not be initialized.');
        }

        // Redirect to Stripe Checkout.
        const { error } = await stripe.redirectToCheckout({
            lineItems: [{ price: priceId, quantity: 1 }],
            mode: 'subscription',
            // These are the URLs where the customer will be redirected after checkout.
            successUrl: `${window.location.origin}/subscribe-success`,
            cancelUrl: `${window.location.origin}/subscribe-cancel`,
        });

        // This code block will only be executed if there's an immediate client-side error 
        // preventing the redirect from even starting.
        if (error) {
            console.error('Error redirecting to Stripe checkout:', error);
            alert(`Payment Error: ${error.message}`);
        }
    } catch (e: any) {
        console.error('An unexpected error occurred during the subscription process:', e);
        alert(`An unexpected error occurred: ${e.message || 'Please try again.'}`);
    }
};