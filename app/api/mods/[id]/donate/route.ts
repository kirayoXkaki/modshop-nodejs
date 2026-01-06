import { NextResponse } from 'next/server'
import { getModById, addDonation } from '@/lib/mockData'
import { publishModDonated } from '@/lib/events/producers'

/**
 * 处理 Mod 打赏请求
 * POST /api/mods/[id]/donate
 */
export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const mod = getModById(id)

    if (!mod) {
      return NextResponse.json({ error: 'Mod not found' }, { status: 404 })
    }

    const body = await request.json()
    const { amount, anonymous = false, message } = body

    // 验证必填字段
    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid donation amount' },
        { status: 400 }
      )
    }

    // 验证金额范围（例如：最小 $0.01，最大 $1000）
    if (amount < 0.01 || amount > 1000) {
      return NextResponse.json(
        { error: 'Donation amount must be between $0.01 and $1000' },
        { status: 400 }
      )
    }

    // 创建打赏记录（直接写入数据库，确保强一致性）
    const donation = addDonation(id, {
      modId: id,
      userId: 'current-user', // 之后会从认证系统获取
      userName: anonymous ? 'Anonymous' : 'CurrentUser', // 之后会从认证系统获取
      amount,
      anonymous,
      message: message?.trim() || undefined,
    })

    // 发布 Kafka 事件（异步，不阻塞主流程）
    publishModDonated({
      userId: donation.userId,
      modId: donation.modId,
      authorId: mod.authorId,
      metadata: {
        amount: donation.amount,
        anonymous: donation.anonymous,
        message: donation.message,
      },
    }).catch(console.error) // 捕获错误，不影响主流程

    return NextResponse.json({
      success: true,
      message: 'Donation successful',
      donation: {
        id: donation.id,
        amount: donation.amount,
        anonymous: donation.anonymous,
        createdAt: donation.createdAt,
      },
    })
  } catch (error: any) {
    console.error('Donate mod error:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        details: error?.message || String(error),
      },
      { status: 500 }
    )
  }
}

