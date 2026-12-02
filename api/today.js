// Funció serverless (Vercel): retorna la data real a Europe/Madrid.
// Així el calendari no depèn del rellotge del dispositiu.
export default function handler(req, res) {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date()).split('-').map(Number)
  res.setHeader('Cache-Control', 'no-store')
  res.status(200).json({ y, m, d })
}
