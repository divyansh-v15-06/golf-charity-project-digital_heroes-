import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'

export async function POST(req: NextRequest) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET || 'your_secret'
  const signature = req.headers.get('x-razorpay-signature')
  
  const body = await req.json()
  const shasum = crypto.createHmac('sha256', secret)
  shasum.update(JSON.stringify(body))
  const digest = shasum.digest('hex')

  if (signature === digest) {
    console.log('Razorpay Webhook Verified:', body.event)
    
    // PRD: Update user subscription status in Supabase
    // const { event, payload } = body
    // if (event === 'subscription.activated') { ... }

    return NextResponse.json({ status: 'ok' })
  } else {
    return NextResponse.json({ status: 'invalid signature' }, { status: 400 })
  }
}
