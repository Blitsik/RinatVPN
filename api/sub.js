export default async function handler(req, res) {
  const CONFIG_URL = 'https://raw.githubusercontent.com/Blitsik/RinatVPN/refs/heads/main/SUB1.txt';

  // Получаем User-Agent из заголовков
  const userAgent = req.headers['user-agent'] || '';

  // Проверяем, что запрос идёт от VPN клиента (Happ, Clash, v2ray и т.д.)
  const isVpnClient = 
    userAgent.toLowerCase().includes('clash') ||
    userAgent.toLowerCase().includes('happ') ||
    userAgent.toLowerCase().includes('v2ray') ||
    userAgent.toLowerCase().includes('shadowrocket') ||
    userAgent.toLowerCase().includes('quantumult') ||
    userAgent.toLowerCase().includes('surge') ||
    userAgent.toLowerCase().includes('stash');

  // Если это обычный браузер — редирект на главную
  if (!isVpnClient) {
    return res.redirect(302, '/');
  }

  // Если это VPN клиент — отдаём конфиг
  try {
    const response = await fetch(CONFIG_URL);

    if (!response.ok) {
      return res.status(502).send('Не удалось получить конфиг');
    }

    const config = await response.text();

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.status(200).send(config);
  } catch (err) {
    res.status(500).send('Ошибка сервера');
  }
}
