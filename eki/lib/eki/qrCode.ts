import { toDataURL } from 'qrcode'
import fs from 'fs'
import { DateTime } from 'luxon'
import { color } from '../colors'

export async function createQrCode(ticketId: string): Promise<void> {
  const dateTime = DateTime.now()
  const filename = `${dateTime.toFormat('yyyyMMddHHmmss')}_${ticketId}.png`
  console.log(color.magenta(`Creating QR-code: ${filename}`))
  try {
    const url = await toDataURL(ticketId, { errorCorrectionLevel: 'M', version: 3 })
    await fs.promises.writeFile(`./${filename}`, Buffer.from(url.split(',')[1], 'base64'))
  } catch (err) {
    console.error(color.red(`Failed to create QR-code ${filename}:`), err)
  }
}
