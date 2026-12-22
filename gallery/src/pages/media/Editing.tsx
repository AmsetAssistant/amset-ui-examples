import { AspectRatio, Card, Grid, ImageCompare, ImageCropper, Stack, Text, Thumbnail, type CroppedImage } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { HERO, HERO_RETOUCHED, SOCIAL_ASPECTS, STORE_FRONT } from '../../data/media'
import { useObjectUrls } from './useObjectUrls'

const HALF = 50

/** Before and after the retouch, and cropping the store photo for social media. */
export function Editing(): ReactNode {
  const [position, setPosition] = useState(HALF)
  const [crop, setCrop] = useState<{ readonly url: string; readonly size: string } | null>(null)
  const toUrl = useObjectUrls()
  const cropped = (result: CroppedImage): void => {
    setCrop({ url: toUrl(result.blob), size: `${Math.round(result.rect.width)} × ${Math.round(result.rect.height)} px` })
  }
  return (
    <Grid fixed columns={{ base: 1, xl: 2 }} gap="lg">
      <Card title="Retouch review" subtitle="Drag the handle to compare the agency's retouch with the original">
        <Stack gap="sm">
          <AspectRatio ratio="16 / 9">
            <ImageCompare
              label="Campaign hero before and after retouching"
              before={{ src: HERO, alt: 'Original photo with a pale sky' }}
              after={{ src: HERO_RETOUCHED, alt: 'Retouched photo with a warm sky' }}
              beforeLabel="Original"
              afterLabel="Retouched"
              value={position}
              onChange={setPosition}
            />
          </AspectRatio>
          <Text ink="secondary" size="sm">Showing {Math.round(position)}% of the original.</Text>
        </Stack>
      </Card>
      <Card title="Crop for social" subtitle="Pick a format, frame the store and press Crop">
        <Stack gap="md">
          <ImageCropper src={STORE_FRONT} alt="Northwind store front at sunset" aspects={SOCIAL_ASPECTS} defaultAspect="post" zoomable rotatable onCrop={cropped} />
          {crop ? (
            <Stack direction="row" gap="md" align="center">
              <Thumbnail src={crop.url} alt="The cropped store photo" ratio="1:1" width="6rem" />
              <Text size="sm">Ready to post: {crop.size}.</Text>
            </Stack>
          ) : (
            <Text ink="secondary" size="sm">The cropped image shows up here.</Text>
          )}
        </Stack>
      </Card>
    </Grid>
  )
}
