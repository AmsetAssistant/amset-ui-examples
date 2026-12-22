import { Card, Gallery, Grid, GridItem, PageHeader, Stack, Title, type Selection } from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { PRODUCT, photosOf } from '../data/products'
import { BuyBox } from './product/BuyBox'
import { RelatedProducts } from './product/RelatedProducts'
import { Reviews } from './product/Reviews'

const FIRST_SELECTION: Selection = { color: 'olive', size: 'M' }

/** A product page: photos that follow the chosen colour, variants with stock, reviews and related products. */
export default function ProductPage(): ReactNode {
  const [selection, setSelection] = useState<Selection>(FIRST_SELECTION)
  const color = selection.color ?? 'olive'
  return (
    <Stack gap="xl">
      <PageHeader title="Product" description="Photo gallery, colour and size with real stock, size guide, reviews and related products." />
      <Grid columns={{ base: 1, lg: 12 }} fixed gap="lg">
        <GridItem span={{ base: 1, lg: 7 }}>
          <Card withoutPadding>
            <Gallery key={color} label={`${PRODUCT.name} photos`} images={photosOf(color)} ratio="1:1" thumbnails arrows counter lightbox />
          </Card>
        </GridItem>
        <GridItem span={{ base: 1, lg: 5 }}>
          <BuyBox selection={selection} onSelection={setSelection} />
        </GridItem>
      </Grid>
      <Reviews />
      <Stack gap="md">
        <Title level={2}>You may also like</Title>
        <RelatedProducts />
      </Stack>
    </Stack>
  )
}
