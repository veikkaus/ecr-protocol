import { toBuffer } from 'bwip-js/node'
import fs from 'fs'
import { DateTime } from 'luxon'
import { color } from '../colors'

export async function createBarcode(ticketId: string): Promise<void> {
  const dateTime = DateTime.now()
  const filename = `${dateTime.toFormat('yyyyMMddHHmmss')}_${ticketId}.png`
  console.log(color.magenta(`Creating CODE128 barcode: ${filename}`))
  try {
    const buffer = await toBuffer({
      bcid: 'code128',
      text: ticketId,
      backgroundcolor: '#FFFFFF',
      paddingheight: 10,
      paddingwidth: 10,
    })
    await fs.promises.writeFile(`./${filename}`, buffer)
  } catch (err) {
    console.error(color.red(`Failed to create CODE128 barcode ${filename}:`), err)
  }
}
