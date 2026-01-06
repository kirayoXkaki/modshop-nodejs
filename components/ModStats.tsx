'use client'

import { useState, useEffect } from 'react'

interface ModStatsProps {
  modId: string
  initialDownloadCount: number
  version: string
  fileSize: string
  createdAt: string
  updatedAt: string
}

export default function ModStats({
  modId,
  initialDownloadCount,
  version,
  fileSize,
  createdAt,
  updatedAt,
}: ModStatsProps) {
  const [downloadCount, setDownloadCount] = useState(initialDownloadCount)

  // 监听下载完成事件
  useEffect(() => {
    const handleDownloadComplete = (event: CustomEvent) => {
      if (event.detail.modId === modId) {
        setDownloadCount(event.detail.downloadCount)
      }
    }

    window.addEventListener('modDownloaded' as any, handleDownloadComplete as EventListener)

    return () => {
      window.removeEventListener('modDownloaded' as any, handleDownloadComplete as EventListener)
    }
  }, [modId])

  return (
    <div className="space-y-4 pt-6 border-t border-gray-200">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Downloads</span>
        <span className="text-lg font-semibold text-gray-900">
          {downloadCount.toLocaleString()}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Version</span>
        <span className="text-lg font-semibold text-gray-900">{version}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">File Size</span>
        <span className="text-lg font-semibold text-gray-900">{fileSize}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Created</span>
        <span className="text-lg font-semibold text-gray-900">{createdAt}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-600">Updated</span>
        <span className="text-lg font-semibold text-gray-900">{updatedAt}</span>
      </div>
    </div>
  )
}

