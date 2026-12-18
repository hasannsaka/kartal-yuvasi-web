import type { CampaignTile } from '../../types/commerce'
import campaignsData from '../../server-api/data/campaigns.json' with { type: 'json' }

export const campaigns: CampaignTile[] = [...campaignsData].reverse().map(campaign => ({
  id: campaign.slug,
  title: campaign.title,
  image: campaign.image,
  to: campaign.to,
}))
