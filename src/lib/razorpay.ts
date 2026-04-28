export const PRICES = {
  single: 14900,
  duo: 7500,
  bundle: 34900,
  week: 49900
};

export const initRazorpay = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
};

export const openCheckout = (
  orderId: string, 
  amount: number, 
  phone: string, 
  onSuccess: (res: any) => void, 
  onFail: () => void
) => {
  const options = {
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    order_id: orderId,
    amount,
    currency: 'INR',
    name: 'NestMate',
    description: 'Listing Contact Unlock',
    image: '/logo.png',
    prefill: {
      contact: phone
    },
    theme: {
      color: '#0D9488'
    },
    handler: onSuccess,
    modal: {
      ondismiss: onFail
    }
  };

  const rzp = new (window as any).Razorpay(options);
  rzp.open();
};