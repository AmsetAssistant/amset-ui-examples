import { useCallback, useEffect, useRef } from 'react'

/** Object URLs for files picked in the browser, revoked when the screen goes away. */
export function useObjectUrls(): (blob: Blob) => string {
  const urls = useRef<string[]>([])
  useEffect(() => {
    const created = urls.current
    return () => {
      created.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [])
  return useCallback((blob: Blob): string => {
    const url = URL.createObjectURL(blob)
    urls.current.push(url)
    return url
  }, [])
}
