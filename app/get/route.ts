import { NextRequest, NextResponse } from 'next/server'

const PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.dailygroundcrew.app'
const APP_STORE = 'https://apps.apple.com/us/app/daily-ground-crew/id6794195520'
const WEBSITE = 'https://www.dailygroundcrew.com'

export function GET(request: NextRequest) {
  const ua = request.headers.get('user-agent') ?? ''

  if (/android/i.test(ua)) {
    return NextResponse.redirect(PLAY_STORE, 302)
  }

  if (/iphone|ipad|ipod/i.test(ua)) {
    return NextResponse.redirect(APP_STORE, 302)
  }

  return NextResponse.redirect(WEBSITE, 302)
}
