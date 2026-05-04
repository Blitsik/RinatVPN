export default async function handler(req, res) {
  const CONFIG_URL = 'https://raw.githubusercontent.com/Blitsik/RinatVPN/refs/heads/main/SUB1.txt';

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
