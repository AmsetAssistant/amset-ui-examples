import { Card, FileUpload, Grid, ImageCropDialog, Stack, Text, Thumbnail, Uploader, useNotifications, type CroppedImage } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { LOGO } from '../../data/media'
import { fakeUpload } from './fakeUpload'
import { useObjectUrls } from './useObjectUrls'

const MAX_MB = 20
const ROUND_ASPECT = [{ key: 'square', label: 'Square', value: 1 }] as const

function LogoReplacer(): ReactNode {
  const [pending, setPending] = useState<File | null>(null)
  const [logo, setLogo] = useState(LOGO)
  const toUrl = useObjectUrls()
  const notifications = useNotifications()
  const confirm = (file: File, result: CroppedImage): void => {
    setLogo(toUrl(result.blob))
    setPending(null)
    notifications.show({ title: 'Profile picture updated', text: file.name, tone: 'success' })
  }
  return (
    <Card title="Social profile picture" subtitle="Pick an image, crop it round, and it replaces the current one">
      <Stack gap="md">
        <Stack direction="row" gap="md" align="center">
          <Thumbnail src={logo} alt="Current profile picture" ratio="1:1" fit="contain" width="5rem" rounded />
          <Text ink="secondary" size="sm">Shown on every social network at 400 × 400 px.</Text>
        </Stack>
        <FileUpload label="New profile picture" hint="PNG, JPG or SVG" acceptedTypes={['image/*']} onSelect={(files) => setPending(files[0] ?? null)} hideList />
        <ImageCropDialog file={pending} title="Crop the profile picture" cropShape="round" aspects={ROUND_ASPECT} onCancel={() => setPending(null)} onConfirm={confirm} />
      </Stack>
    </Card>
  )
}

/** Sending new material: a batch uploader for agencies, and the profile picture with a crop step. */
export function Uploads(): ReactNode {
  const notifications = useNotifications()
  return (
    <Grid fixed columns={{ base: 1, xl: 2 }} gap="lg">
      <Card title="Send material to the library" subtitle="Files stay in your browser: the upload is simulated">
        <Uploader
          label="Campaign files"
          hint={`Images, video or PDF, up to ${MAX_MB} MB each`}
          acceptedTypes={['image/*', 'video/*', 'application/pdf']}
          maxSizeMb={MAX_MB}
          multiple
          previews
          editImages
          customRequest={({ onProgress, signal }) => fakeUpload(onProgress, signal)}
          onUploaded={(entry) => notifications.show({ title: `${entry.file.name} uploaded`, tone: 'success' })}
        />
      </Card>
      <LogoReplacer />
    </Grid>
  )
}
