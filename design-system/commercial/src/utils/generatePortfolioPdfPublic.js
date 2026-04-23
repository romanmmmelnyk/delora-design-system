/**
 * Public-site portfolio PDF (browser-only). Logic aligned with
 * `dashboard/src/components/gallery/GeneratePortfolioModal.vue` generatePDF,
 * with marketing-only rules: always watermarked (diagonal + corner), no server.
 */

import { jsPDF } from 'jspdf'

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    const t = setTimeout(() => reject(new Error('Image load timeout')), 30000)
    img.onload = () => {
      clearTimeout(t)
      resolve(img)
    }
    img.onerror = () => {
      clearTimeout(t)
      reject(new Error('Failed to load image'))
    }
    img.src = src
  })
}

function getCommercialSiteUrl() {
  if (typeof window === 'undefined') return ''
  try {
    return window.location.origin + '/'
  } catch {
    return ''
  }
}

/** Page background diagonal — subtle, behind content. */
function addDiagonalWatermarkBackground(pdf, pageWidth, pageHeight) {
  pdf.setFont('helvetica', 'bold')
  pdf.setFontSize(11)
  pdf.setTextColor(238, 238, 238)
  const label = 'Delora'
  const stepX = 46
  const stepY = 26
  for (let row = -2; row < Math.ceil(pageHeight / stepY) + 8; row++) {
    for (let col = -2; col < Math.ceil(pageWidth / stepX) + 8; col++) {
      const x = col * stepX + (row % 2) * (stepX / 2)
      const y = row * stepY
      pdf.text(label, x, y, { angle: 32 })
    }
  }
}

/**
 * Marketing watermark on cropped photo — visible but not overwhelming.
 */
function applyPublicWatermarkOnCroppedCanvas(croppedCanvas) {
  const srcW = croppedCanvas.width
  const srcH = croppedCanvas.height
  const out = document.createElement('canvas')
  out.width = srcW
  out.height = srcH
  const ctx = out.getContext('2d')
  if (!ctx) return croppedCanvas.toDataURL('image/jpeg', 0.92)

  ctx.drawImage(croppedCanvas, 0, 0)

  const w = srcW
  const h = srcH
  const fontRepeat = Math.max(22, Math.min(w, h) / 9.5)

  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.rotate(-Math.PI / 5.5)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `bold ${fontRepeat}px system-ui, -apple-system, "Segoe UI", sans-serif`

  const stepY = fontRepeat * 1.65
  const stepX = fontRepeat * 3.1
  for (let row = -5; row < 12; row++) {
    for (let col = -5; col < 12; col++) {
      const x = col * stepX + (row % 2) * (stepX * 0.5)
      const y = row * stepY
      ctx.strokeStyle = 'rgba(0,0,0,0.32)'
      ctx.lineWidth = Math.max(1.8, fontRepeat / 16)
      ctx.strokeText('Delora', x, y)
      ctx.fillStyle = 'rgba(255,255,255,0.48)'
      ctx.fillText('Delora', x, y)
    }
  }
  ctx.restore()

  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.rotate(-Math.PI / 9)
  const fs = Math.min(w, h) / 4.4
  ctx.font = `bold ${fs}px system-ui, -apple-system, "Segoe UI", sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.strokeStyle = 'rgba(0,0,0,0.28)'
  ctx.lineWidth = Math.max(3, fs / 22)
  ctx.strokeText('Delora', 0, 0)
  ctx.fillStyle = 'rgba(255,255,255,0.38)'
  ctx.fillText('Delora', 0, 0)
  ctx.restore()

  return out.toDataURL('image/jpeg', 0.92)
}

/** Bottom-right logo + Delora wordmark + optional link — same idea as dashboard `addPdfPortfolioWatermark`. */
async function addPdfPortfolioWatermarkCorner(pdf, pageWidth, pageHeight) {
  const base =
    (import.meta.env.BASE_URL || '/').endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`

  try {
    const logoImg = await loadImage(`${base}logos/logo.svg`)
    const canvas = document.createElement('canvas')
    const w = logoImg.naturalWidth || logoImg.width
    const h = logoImg.naturalHeight || logoImg.height
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    ctx.drawImage(logoImg, 0, 0)
    const logoDataUrl = canvas.toDataURL('image/png')

    const margin = 10
    const logoH = 8.5
    const logoW = logoH * (w / h)
    const gap = 2.5
    pdf.setFontSize(11)
    pdf.setFont('helvetica', 'bold')
    const wordW = pdf.getTextWidth('Delora')
    const totalW = logoW + gap + wordW
    let x = pageWidth - margin - totalW
    const yLogo = pageHeight - margin - logoH
    pdf.addImage(logoDataUrl, 'PNG', x, yLogo, logoW, logoH)
    x += logoW + gap
    const yText = yLogo + logoH / 2 + 1.5
    pdf.setTextColor(0, 0, 0)
    pdf.text('Delora', x, yText)

    const linkUrl = getCommercialSiteUrl()
    if (linkUrl) {
      const x0 = pageWidth - margin - totalW
      const pad = 1
      pdf.link(x0 - pad, yLogo - pad, totalW + pad * 2, logoH + pad * 2, { url: linkUrl })
    }
  } catch (e) {
    console.warn('Portfolio PDF corner watermark (logo) skipped:', e)
    const m = 10
    pdf.setFontSize(10)
    pdf.setFont('helvetica', 'bold')
    pdf.setTextColor(160, 160, 160)
    pdf.text('Delora', pageWidth - m - 28, pageHeight - m - 4)
    pdf.setTextColor(0, 0, 0)
  }
}

/**
 * @param {object} opts
 * @param {string} opts.name
 * @param {string} opts.city
 * @param {string} opts.phone
 * @param {string} opts.email
 * @param {File[]} opts.imageFiles — exactly 4 image files
 */
export async function generatePortfolioPdfPublic({ name, city, phone, email, imageFiles }) {
  const trimmedName = (name || '').trim()
  if (!trimmedName) {
    throw new Error('Please enter your name.')
  }
  if (!imageFiles || imageFiles.length !== 4) {
    throw new Error('Please upload exactly 4 photos.')
  }

  const allowed = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
  for (let i = 0; i < imageFiles.length; i++) {
    const f = imageFiles[i]
    if (!allowed.has(f.type)) {
      throw new Error('Photos must be JPEG, PNG, WebP, or GIF.')
    }
  }

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  const pageWidth = 210
  const pageHeight = 297
  const margin = 15
  const contentWidth = pageWidth - margin * 2

  addDiagonalWatermarkBackground(pdf, pageWidth, pageHeight)

  let yPos = margin + 10

  pdf.setFontSize(36)
  pdf.setFont('helvetica', 'bold')
  pdf.setTextColor(0, 0, 0)
  const titleText = 'MODEL CARD'
  const titleWidth = pdf.getTextWidth(titleText)
  pdf.text(titleText, (pageWidth - titleWidth) / 2, yPos)
  yPos += 25

  const imageSectionStart = yPos
  const imageSectionHeight = 180
  yPos = imageSectionStart + imageSectionHeight + 20

  pdf.setFontSize(28)
  pdf.setFont('helvetica', 'bold')
  const nameText = trimmedName.toUpperCase()
  const nameWidth = pdf.getTextWidth(nameText)
  pdf.text(nameText, (pageWidth - nameWidth) / 2, yPos)
  yPos += 12

  const parts = []
  if ((phone || '').trim()) parts.push(`T ${(phone || '').trim()}`)
  if ((email || '').trim()) parts.push(`E ${(email || '').trim()}`)
  if ((city || '').trim()) parts.push(`C ${(city || '').trim()}`)
  if (parts.length) {
    pdf.setFontSize(9)
    pdf.setFont('helvetica', 'normal')
    pdf.setTextColor(0, 0, 0)
    const contactText = parts.join(' | ')
    const contactWidth = pdf.getTextWidth(contactText)
    pdf.text(contactText, (pageWidth - contactWidth) / 2, yPos)
  }

  const targetAspect = 3 / 4
  const cols = 2
  const spacing = 3
  const availableWidth = (contentWidth - spacing) / 2
  const availableHeight = (imageSectionHeight - spacing) / 2

  let imageWidth
  let imageHeight
  if (availableWidth / availableHeight > targetAspect) {
    imageHeight = availableHeight
    imageWidth = imageHeight * targetAspect
  } else {
    imageWidth = availableWidth
    imageHeight = imageWidth / targetAspect
  }

  const loadedImages = []
  const blobUrls = []
  try {
    for (let i = 0; i < imageFiles.length; i++) {
      const blobUrl = URL.createObjectURL(imageFiles[i])
      blobUrls.push(blobUrl)
      const img = await loadImage(blobUrl)
      loadedImages.push({ img, index: i })
    }

    const totalGridWidth = cols * imageWidth + (cols - 1) * spacing
    const gridStartX = margin + (contentWidth - totalGridWidth) / 2

    for (const { img, index } of loadedImages) {
      const row = Math.floor(index / cols)
      const col = index % cols
      const x = gridStartX + col * (imageWidth + spacing)
      const y = imageSectionStart + row * (imageHeight + spacing)

      const imgAspect = img.width / img.height
      let croppedCanvas
      if (imgAspect > targetAspect) {
        const cropWidth = img.height * targetAspect
        const cropX = (img.width - cropWidth) / 2
        croppedCanvas = document.createElement('canvas')
        croppedCanvas.width = cropWidth
        croppedCanvas.height = img.height
        const cropCtx = croppedCanvas.getContext('2d')
        cropCtx.drawImage(img, cropX, 0, cropWidth, img.height, 0, 0, cropWidth, img.height)
      } else {
        const cropHeight = img.width / targetAspect
        const cropY = (img.height - cropHeight) / 2
        croppedCanvas = document.createElement('canvas')
        croppedCanvas.width = img.width
        croppedCanvas.height = cropHeight
        const cropCtx = croppedCanvas.getContext('2d')
        cropCtx.drawImage(img, 0, cropY, img.width, cropHeight, 0, 0, img.width, cropHeight)
      }

      const watermarkedDataUrl = applyPublicWatermarkOnCroppedCanvas(croppedCanvas)
      const croppedImg = new Image()
      await new Promise((resolve, reject) => {
        croppedImg.onload = resolve
        croppedImg.onerror = () => reject(new Error('Watermark composite failed'))
        croppedImg.src = watermarkedDataUrl
      })

      const finalX = x
      const finalY = y
      pdf.setDrawColor(220, 220, 220)
      pdf.setLineWidth(0.3)
      pdf.rect(finalX - 1, finalY - 1, imageWidth + 2, imageHeight + 2)
      pdf.addImage(croppedImg, 'JPEG', finalX, finalY, imageWidth, imageHeight)
    }

    /** Public marketing PDF: always watermarked (unlike dashboard Pro without watermark). */
    await addPdfPortfolioWatermarkCorner(pdf, pageWidth, pageHeight)

    const safe = trimmedName.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_-]/g, '') || 'Portfolio'
    pdf.save(`${safe}_Portfolio.pdf`)
  } finally {
    blobUrls.forEach((u) => URL.revokeObjectURL(u))
  }
}
