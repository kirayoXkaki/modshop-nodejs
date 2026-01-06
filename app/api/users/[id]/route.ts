import { NextResponse } from 'next/server'
import { getUserById, getModsByAuthorId, getTotalDonationsByAuthorId, getAllDonationsByAuthorId } from '@/lib/mockData'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const userId = params.id

    // 获取用户信息
    const user = getUserById(userId)
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // 获取用户上传的 Mods
    const mods = getModsByAuthorId(userId)

    // 获取用户收到的总打赏金额
    const totalDonations = getTotalDonationsByAuthorId(userId)

    // 获取用户收到的所有打赏记录
    const donations = getAllDonationsByAuthorId(userId)

    // 计算用户的总下载量
    const totalDownloads = mods.reduce((sum, mod) => sum + (mod.downloadCount || 0), 0)

    return NextResponse.json({
      user,
      mods,
      stats: {
        modCount: mods.length,
        totalDownloads,
        totalDonations,
      },
      donations,
    })
  } catch (error) {
    console.error('Error fetching user data:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

