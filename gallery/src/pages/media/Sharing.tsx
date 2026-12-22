import { Card, Grid, Marquee, QRCode, Stack, Text, Thumbnail, Watermark } from '@amset-ui/react'
import type { ReactNode } from 'react'

import { HERO_RETOUCHED, LOOKBOOK_URL, PRESS } from '../../data/media'

const PRESS_GAP = 24
const QR_SIZE = 160

/** Sharing the campaign: a watermarked preview for the press, a QR code to the lookbook, and who already covered it. */
export function Sharing(): ReactNode {
  return (
    <Stack gap="lg">
      <Grid fixed columns={{ base: 1, xl: 2 }} gap="lg">
        <Card title="Press preview" subtitle="Embargoed until January 8: every copy carries the watermark">
          <Watermark text={['Northwind · embargoed', 'Not for publication']} opacity={0.18}>
            <Thumbnail src={HERO_RETOUCHED} alt="Campaign hero sent to the press" ratio="16:9" width="100%" />
          </Watermark>
        </Card>
        <Card title="Lookbook QR code" subtitle="Printed on the shop window posters">
          <Stack gap="sm" align="center">
            <QRCode value={LOOKBOOK_URL} label="QR code to the winter 2026 lookbook" size={QR_SIZE} level="M" download />
            <Text ink="secondary" size="sm">{LOOKBOOK_URL}</Text>
          </Stack>
        </Card>
      </Grid>
      <Card title="As seen in" subtitle="Coverage of the winter campaign so far">
        <Marquee label="Magazines that covered the campaign" gap={PRESS_GAP} pauseOnHover>
          {PRESS.map((outlet) => (
            <Thumbnail key={outlet.key} src={outlet.src} alt={outlet.name} ratio="16:9" fit="contain" width="10rem" lazy={false} />
          ))}
        </Marquee>
      </Card>
    </Stack>
  )
}
