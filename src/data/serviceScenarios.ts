export const orderStages = ['Sipariş özeti hazır', 'Hazırlanıyor', 'Kargoya verildi', 'Teslim edildi']

export const demoOrders = [
  { id: 'DEMO-1001', name: 'DEMO-1001 · Hazırlanan örnek sipariş', stage: 1 },
  { id: 'DEMO-1002', name: 'DEMO-1002 · Gönderilen örnek sipariş', stage: 2 },
  { id: 'DEMO-1003', name: 'DEMO-1003 · Teslim edilen örnek sipariş', stage: 3 }
]

export const demoGiftAmounts = [1000, 2000, 4000, 6000, 8000, 10000].map(amount => ({
  id: String(amount), name: amount.toLocaleString('tr-TR') + ' TL'
}))

export const demoCeremonySessions = [
  { id: 'morning', name: 'Örnek karşılaşma A · 12.00' },
  { id: 'afternoon', name: 'Örnek karşılaşma B · 16.00' }
]

export const ceremonyContents = [
  'Minik taraftar için forma seti', 'Maçı tribünde izleme', 'Müze ve stadyum turu', 'Hatıra fotoğrafı'
]
