'use client'

import { useState } from 'react'

interface DownloadButtonProps {
  modId: string
  onDownloadComplete?: (newCount: number) => void
}

export default function DownloadButton({ modId, onDownloadComplete }: DownloadButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false)
  const [error, setError] = useState('')

  const handleDownload = async () => {
    setIsDownloading(true)
    setError('')

    try {
      const response = await fetch(`/api/mods/${modId}/download`, {
        method: 'GET',
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to download mod')
      }

      const data = await response.json()

      // 通知父组件更新下载计数
      if (onDownloadComplete && data.downloadCount) {
        onDownloadComplete(data.downloadCount)
      }

      // 触发全局事件，更新统计显示
      if (data.downloadCount) {
        window.dispatchEvent(
          new CustomEvent('modDownloaded', {
            detail: {
              modId,
              downloadCount: data.downloadCount,
            },
          })
        )
      }

      // 如果以后有实际文件，可以触发下载
      // 目前只是更新统计
      console.log('Download initiated:', data)
    } catch (err: any) {
      setError(err.message || 'An error occurred')
      console.error('Download error:', err)
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div>
      <button
        onClick={handleDownload}
        disabled={isDownloading}
        className="w-full bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4"
      >
        {isDownloading ? 'Downloading...' : '📥 Download Mod'}
      </button>
      {error && (
        <p className="text-sm text-red-600 mb-2">{error}</p>
      )}
    </div>
  )
}

