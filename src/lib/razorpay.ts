// RAZORPAY INTEGRATION (Phase 6)
// Add this script to your layout or use the Razorpay npm package

// Frontend Logic Example
export const handlePayment = (amount: number, userEmail: string) => {
  const options = {
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
    amount: amount * 100, // Amount in paise
    currency: "INR",
    name: "Digital Heroes Golf",
    description: "Monthly Subscription",
    image: "/logo.png",
    handler: function (response: any) {
      // Send response.razorpay_payment_id to your backend
      // Update Supabase profiles set subscription_status = 'active'
      console.log("Payment Successful", response.razorpay_payment_id);
    },
    prefill: {
      email: userEmail
    },
    theme: {
      color: "#10b981"
    }
  };

  const rzp = new (window as any).Razorpay(options);
  rzp.open();
}

// Backend Webhook Implementation (API Route: /api/webhooks/razorpay)
/*
import { createClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  const body = await req.json()
  const supabase = createClient()
  
  if (body.event === 'subscription.activated') {
    const user_id = body.payload.subscription.entity.notes.user_id
    await supabase.from('profiles').update({ subscription_status: 'active' }).eq('id', user_id)
  }
  
  return new Response("OK", { status: 200 })
}
*/
