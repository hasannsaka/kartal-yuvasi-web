import { api } from './app'

const port = Number(process.env.API_PORT ?? 3001)
const host = process.env.API_HOST ?? '127.0.0.1'
const server = api.listen(port, host, () => {
  console.log('Kartal Atölye API · http://' + host + ':' + port)
})
server.on('error', error => {
  console.error('Katalog API başlatılamadı.', error.message)
  process.exitCode = 1
})
