import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { requireAdminSession } from '@/lib/requireAdminSession'

export async function GET(req: NextRequest) {
  const authErr = await requireAdminSession(req)
  if (authErr) return authErr

  const db = supabaseAdmin()
  const { data, error } = await db
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json([], { status: 200 })
  return NextResponse.json(data)
}

export async function PATCH(req: NextRequest) {
  const authErr = await requireAdminSession(req)
  if (authErr) return authErr

  const body = await req.json()
  const { id, status } = body
  if (!id) return NextResponse.json({ error: 'Invalid request' }, { status: 400 })

  const db = supabaseAdmin()
  const update: Record<string, unknown> = {}

  if (status !== undefined) {
    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 })
    }
    update.status = status
  }

  // Link the review to a product (by slug), or unlink with null
  if ('product_id' in body) {
    if (body.product_id === null || body.product_id === '') {
      update.product_id = null
      update.product_name = null
    } else {
      const { data: product } = await db
        .from('products')
        .select('slug, name, name_pt')
        .eq('slug', body.product_id)
        .single()
      if (!product) return NextResponse.json({ error: 'Unknown product' }, { status: 400 })
      update.product_id = product.slug
      update.product_name = (product.name_pt || product.name).trim()
    }
  }

  if (Object.keys(update).length === 0) {
    return NextResponse.json({ error: 'Nothing to update' }, { status: 400 })
  }

  const { error } = await db
    .from('testimonials')
    .update(update)
    .eq('id', id)

  if (error) return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  return NextResponse.json({ ok: true })
}

export async function DELETE(req: NextRequest) {
  const authErr = await requireAdminSession(req)
  if (authErr) return authErr

  const { id } = await req.json()
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

  const db = supabaseAdmin()
  const { error } = await db.from('testimonials').delete().eq('id', id)

  if (error) return NextResponse.json({ error: 'Delete failed' }, { status: 500 })
  return NextResponse.json({ ok: true })
}
