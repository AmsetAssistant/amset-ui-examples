import {
  Button, Card, ConfirmAction, DragSelectArea, Grid, Icon, OverflowList, Ribbon, Stack, Tag, Text, Title, Trash2Icon, useNotifications,
} from '@amset-ui/react'
import { useState, type ReactNode } from 'react'

import { ASSETS, DOCUMENT_TAGS, type Asset } from '../../data/workspace'

/** Hand-drawn glyphs for each kind of asset, on the library's 24×24 icon grid. */
const KIND_PATHS: Readonly<Record<Asset['kind'], string>> = {
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  photo: 'M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15 9h.01',
  table: 'M3 4h18v16H3zM3 10h18M3 15h18M9 4v16',
}

function AssetCard({ asset, selected }: { readonly asset: Asset; readonly selected: boolean }): ReactNode {
  const card = (
    <Card variant={selected ? 'raised' : 'outline'}>
      <Stack gap="xs" align="start">
        <Icon width={28} height={28}><path d={KIND_PATHS[asset.kind]} /></Icon>
        <Text weight="medium">{asset.name}</Text>
        <Text textStyle="caption" ink="secondary">{selected ? `Selected · ${asset.kind}` : asset.kind}</Text>
      </Stack>
    </Card>
  )
  return <div data-select-key={asset.key}>{asset.isNew === true ? <Ribbon label="New" tone="accent">{card}</Ribbon> : card}</div>
}

function DeleteSelected({ count, onConfirm }: { readonly count: number; readonly onConfirm: () => void }): ReactNode {
  return (
    <ConfirmAction
      question={`Delete ${String(count)} image${count === 1 ? '' : 's'}?`} detail="They are removed from the report, not from Files." confirmText="Delete"
      onConfirm={onConfirm} trigger={<Button size="sm" variant="outline" tone="error" disabled={count === 0} startIcon={<Trash2Icon />}>Delete selected</Button>}
    />
  )
}

/** The images and tables of the report: drag a box (or click) to pick several, then delete them. */
export function WorkspaceAssets(): ReactNode {
  const notifications = useNotifications()
  const [assets, setAssets] = useState(ASSETS)
  const [selected, setSelected] = useState<readonly string[]>([])
  const remove = (): void => {
    setAssets(assets.filter((asset) => !selected.includes(asset.key)))
    notifications.show({ title: `${String(selected.length)} removed from the report`, tone: 'warning' })
    setSelected([])
  }
  return (
    <Stack gap="sm" id="workspace-assets">
      <Stack direction="row" justify="between" align="center" gap="sm">
        <Title level={3}>Images and tables</Title>
        <DeleteSelected count={selected.length} onConfirm={remove} />
      </Stack>
      <OverflowList label="Document tags" items={DOCUMENT_TAGS} renderItem={(tag) => <Tag>{tag}</Tag>} />
      <DragSelectArea label="Images and tables of the report" selected={selected} onSelectionChange={setSelected} clickToSelect>
        <Grid columns={{ base: 2, md: 3 }} gap="sm">
          {assets.map((asset) => <AssetCard key={asset.key} asset={asset} selected={selected.includes(asset.key)} />)}
        </Grid>
      </DragSelectArea>
    </Stack>
  )
}
