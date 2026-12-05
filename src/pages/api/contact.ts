import type { NextApiRequest, NextApiResponse } from 'next'
import { z } from 'zod'
import { getDatabase } from '../../lib/mongodb'
import {
  contactFormSchema,
  type ContactApiResponse,
  type ContactSubmission,
} from '../../types/contact'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ContactApiResponse>
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ success: false, message: 'Method not allowed.' })
  }

  const body: unknown = req.body

  // Honeypot: real people never see this field. Pretend success, store nothing.
  if (
    body &&
    typeof body === 'object' &&
    'website' in body &&
    typeof (body as { website: unknown }).website === 'string' &&
    (body as { website: string }).website.trim() !== ''
  ) {
    return res.status(200).json({ success: true, message: 'Thanks.' })
  }

  try {
    const data = contactFormSchema.parse(body)
    const db = await getDatabase()
    const submission: ContactSubmission = {
      ...data,
      createdAt: new Date(),
      status: 'new',
      source: 'website',
    }
    await db.collection<ContactSubmission>('contact').insertOne(submission)

    return res.status(201).json({
      success: true,
      message: "Thanks. You'll get a reply within 24 hours, usually sooner.",
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Please check the highlighted fields.',
        fieldErrors: z.flattenError(error).fieldErrors,
      })
    }

    console.error('Contact form submission error:', error)
    return res.status(500).json({
      success: false,
      message: 'The brief could not be saved just now.',
    })
  }
}
