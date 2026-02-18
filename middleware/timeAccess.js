// middleware/timeAccess.js
module.exports = function timeAccess(req, res, next) {
  const now = new Date(); // date/heure serveur
  const day = now.getDay(); // 0 = dimanche, 1 = lundi, ..., 6 = samedi
  const hour = now.getHours(); // 0-23

  // Autoriser du lundi (1) au samedi (6)
  const isWeekday = day >= 1 && day <= 6;

  // Autoriser entre 09:00 (inclus) et 18:00 (exclus)
  const isBusinessHour = hour >= 9 && hour < 18;

  if (isWeekday && isBusinessHour) {
    return next(); // accès autorisé
  }

  // Accès refusé : renvoyer une page HTML stylisée
  res.status(200).send(`
    <!doctype html>
    <html lang="fr">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <title>Fermé - Voyages Évasion</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        :root {
          --primary-color: #0066cc;
          --secondary-color: #ff9900;
          --accent-color: #00cc99;
          --text-color: #333333;
          --light-color: #f8f9fa;
          --dark-color: #343a40;
          --border-radius: 8px;
          --box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          --transition: all 0.3s ease;
        }
        body { 
          font-family: 'Poppins', sans-serif; 
          background: linear-gradient(135deg, #0066cc, #00cc99); 
          color:#222; 
          margin:0; 
          display:flex; 
          align-items:center; 
          justify-content:center; 
          height:100vh; 
          padding: 20px;
        }
        .card { 
          background:#fff; 
          padding:40px; 
          border-radius:var(--border-radius); 
          box-shadow:var(--box-shadow); 
          max-width:720px; 
          text-align:center;
          position: relative;
          overflow: hidden;
        }
        .card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 5px;
          background: linear-gradient(to right, var(--primary-color), var(--accent-color));
        }
        .logo {
          font-size: 2rem;
          font-weight: 700;
          color: var(--primary-color);
          margin-bottom: 20px;
        }
        h1 { 
          color: var(--primary-color); 
          margin:0 0 16px 0; 
          font-size: 1.8rem;
        }
        p { 
          margin:8px 0 0 0; 
          color:#555; 
          font-size: 1.1rem;
        }
        .info { 
          margin-top:24px; 
          font-size:0.95rem; 
          color:#333; 
          background-color: var(--light-color);
          padding: 15px;
          border-radius: var(--border-radius);
        }
        .note { 
          margin-top:20px; 
          font-size:0.9rem; 
          color:#777; 
        }
        .plane-icon {
          font-size: 3rem;
          margin-bottom: 20px;
          animation: float 3s ease-in-out infinite;
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="plane-icon">✈️</div>
        <div class="logo">Voyages Évasion</div>
        <h1>Nos bureaux sont actuellement fermés</h1>
        <p>Notre agence est accessible du lundi au samedi, de 09:00 à 18:00.</p>
        <div class="info">Heure serveur actuelle : ${now.toLocaleString()}</div>
        <div class="note">N'hésitez pas à nous laisser un message via notre formulaire de contact. Nous vous répondrons dès notre retour.</div>
      </div>
    </body>
    </html>
  `);
};
