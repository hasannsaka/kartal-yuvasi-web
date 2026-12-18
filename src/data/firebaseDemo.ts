import settings from '../../firebase.json' with { type: 'json' }

export const demoProject = 'demo-kartal-atolye-web-yeni'
export const demoAuthUrl = 'http://' + settings.emulators.auth.host + ':' + settings.emulators.auth.port
export const demoFirestore = settings.emulators.firestore
