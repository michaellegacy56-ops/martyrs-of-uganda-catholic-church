
'use client'

import React, { useRef, useState } from 'react'
import { useDocumentInfo } from '@payloadcms/ui'

type UploadItem = {
  file: File
  alt: string
  caption: string
  status: 'pending' | 'uploading' | 'done' | 'error'
  error?: string
}

type UploadedMedia = {
  id: string | number
}

export function EventGalleryUploader() {
  const { id: eventID } = useDocumentInfo()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [items, setItems] = useState<UploadItem[]>([])
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')

  function selectFiles(files: FileList | null) {
    if (!files) return

    const selected = Array.from(files)
      .filter(
        (file) =>
          file.type.startsWith('image/') ||
          file.type.startsWith('video/'),
      )
      .map((file) => ({
        file,
        alt: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
        caption: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
        status: 'pending' as const,
      }))

    setItems((previous) => [...previous, ...selected])
    setMessage('')
  }

  function updateItem(
    index: number,
    field: 'alt' | 'caption',
    value: string,
  ) {
    setItems((previous) =>
      previous.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    )
  }

  async function uploadFiles() {
    if (!eventID || uploading) {
      setMessage('Save this event before uploading its gallery.')
      return
    }

    const pending = items
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => item.status === 'pending')

    if (!pending.length) {
      setMessage('Select at least one file to upload.')
      return
    }

    if (
      pending.some(
        ({ item }) => !item.alt.trim() || !item.caption.trim(),
      )
    ) {
      setMessage('Every file needs an alt description and caption.')
      return
    }

    setUploading(true)
    setMessage('Uploading files...')

    const uploaded: Array<{
      id: string | number
      kind: 'image' | 'video'
      caption: string
    }> = []

    let attachmentError = ''

    try {
      for (const { item, index } of pending) {
        setItems((previous) =>
          previous.map((entry, itemIndex) =>
            itemIndex === index
              ? { ...entry, status: 'uploading', error: undefined }
              : entry,
          ),
        )

        try {
          const formData = new FormData()
          formData.append('file', item.file)
          formData.append(
            'data',
            JSON.stringify({
              alt: item.alt.trim(),
              caption: item.caption.trim(),
              category: 'parish-events',
            }),
          )

          const response = await fetch('/api/media', {
            method: 'POST',
            credentials: 'include',
            body: formData,
          })

          const result = await response.json()

          if (!response.ok) {
            throw new Error(
              result.errors?.[0]?.message ||
                result.message ||
                'Media upload failed.',
            )
          }

          const media: UploadedMedia = result.doc || result

          if (!media.id) {
            throw new Error('Uploaded media ID was not returned.')
          }

          uploaded.push({
            id: media.id,
            kind: item.file.type.startsWith('video/')
              ? 'video'
              : 'image',
            caption: item.caption.trim(),
          })

          setItems((previous) =>
            previous.map((entry, itemIndex) =>
              itemIndex === index
                ? { ...entry, status: 'done' }
                : entry,
            ),
          )
        } catch (error) {
          setItems((previous) =>
            previous.map((entry, itemIndex) =>
              itemIndex === index
                ? {
                    ...entry,
                    status: 'error',
                    error:
                      error instanceof Error
                        ? error.message
                        : 'Upload failed.',
                  }
                : entry,
            ),
          )
        }
      }

      if (uploaded.length > 0) {
        const eventResponse = await fetch(
          `/api/events/${encodeURIComponent(String(eventID))}?depth=0`,
          { credentials: 'include' },
        )

        if (!eventResponse.ok) {
          throw new Error(
            'Files uploaded, but the event could not be loaded. Files remain in the Media Library.',
          )
        }

        const eventResult = await eventResponse.json()

        const existing = Array.isArray(eventResult.doc?.gallery)
          ? eventResult.doc.gallery
          : Array.isArray(eventResult.gallery)
            ? eventResult.gallery
            : []

        const updatedGallery = [
          ...existing,
          ...uploaded.map((entry) => ({
            kind: entry.kind,
            media: entry.id,
            caption: entry.caption,
          })),
        ]

        const updateResponse = await fetch(
          `/api/events/${encodeURIComponent(String(eventID))}`,
          {
            method: 'PATCH',
            credentials: 'include',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              gallery: updatedGallery,
            }),
          },
        )

        if (!updateResponse.ok) {
          const result = await updateResponse.json().catch(() => ({}))

          throw new Error(
            result.errors?.[0]?.message ||
              result.message ||
              'Media uploaded, but attaching it to the event failed.',
          )
        }
      }

      const failed = items.filter(
        (item) =>
          item.status === 'error' ||
          pending.some(
            ({ item: pendingItem }) =>
              pendingItem === item &&
              !uploaded.some(
                (entry) => entry.caption === item.caption,
              ),
          ),
      ).length

      setMessage(
        `${uploaded.length} file(s) uploaded. ${failed} file(s) failed.`,
      )
    } catch (error) {
      attachmentError =
        error instanceof Error
          ? error.message
          : 'Something went wrong.'

      setMessage(attachmentError)
    } finally {
      setUploading(false)
    }
  }

  return (
    <section className="event-gallery-uploader">
      <div className="event-gallery-uploader__header">
        <div>
          <h3>Event Gallery Uploader</h3>
          <p>
            Upload multiple photographs and videos directly
            into your parish event gallery.
          </p>
        </div>
      </div>

      {!eventID && (
        <p role="alert">
          Save this event before uploading its gallery.
        </p>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        hidden
        disabled={uploading}
        onChange={(event) => {
          selectFiles(event.target.files)
          event.target.value = ''
        }}
      />

      <button
        type="button"
        disabled={!eventID || uploading}
        onClick={() => fileInputRef.current?.click()}
      >
        Select photos and videos
      </button>

      {items.length > 0 && (
        <div className="event-gallery-uploader__files">
          {items.map((item, index) => (
            <div
              key={`${item.file.name}-${index}`}
              className="event-gallery-uploader__file"
            >
              <strong>{item.file.name}</strong>

              <label>
                Alt description
                <input
                  type="text"
                  value={item.alt}
                  disabled={uploading || item.status !== 'pending'}
                  onChange={(event) =>
                    updateItem(index, 'alt', event.target.value)
                  }
                />
              </label>

              <label>
                Caption
                <input
                  type="text"
                  value={item.caption}
                  disabled={uploading || item.status !== 'pending'}
                  onChange={(event) =>
                    updateItem(index, 'caption', event.target.value)
                  }
                />
              </label>

              <small>
                {item.status === 'pending' && 'Waiting to upload'}
                {item.status === 'uploading' && 'Uploading...'}
                {item.status === 'done' && 'Uploaded'}
                {item.status === 'error' && `Error: ${item.error}`}
              </small>
            </div>
          ))}
        </div>
      )}

      {items.some((item) => item.status === 'pending') && (
        <button
          type="button"
          disabled={!eventID || uploading}
          onClick={uploadFiles}
        >
          {uploading ? 'Uploading...' : 'Upload and attach to event'}
        </button>
      )}

      {message && (
        <p role="status" aria-live="polite">
          {message}
        </p>
      )}
    </section>
  )
}
