import React from 'react';

const familyInfo = {
  opened: "03.02.2024",
  head: 1,
  deputies: 3,
  admins: 8,
  tgk: "https://t.me/rbfhistory",
  name: "Red Black Family",
  tag: "RBF",
  style: "Red / Black",
};

const leadership = [
  { name: "ᴀsᴜɴᴀ", role: "Глава семьи", text: "Принимает финальные решения, держит курс семьи и отвечает за общий вектор развития." },
  { name: "ᴨодᴩужᴋᴀ", role: "Заместитель главы семьи", text: "Следит за порядком, внутренней дисциплиной и ведением учёта краж." },
  { name: "ʀʙꜰ.ᴄᴏᴍ❤️‍🔥🫶🏻", role: "Заместитель главы семьи", text: "Отвечает за внешнюю политику, переговоры, конфликты и баланс интересов." },
  { name: "иᴧюхᴀ⁰²", role: "Заместитель главы семьи", text: "Главный по семейному войсу. Контроль минималок и дисциплины." },
  { name: "sᴏꜰᴀ‼️", role: "Администратор", text: "Ведёт чат объявлений, отвечает за подачу информации и Telegram-коммуникации." },
  { name: "ꜰᴇᴇᴇᴇʀᴏ²⁹", role: "Администратор", text: "Ответственная за турниры внутри семьи и на внешней арене." },
  { name: "♡ɴɪᴋᴀ♡", role: "Администратор", text: "Отвечает за приём новых участников и фильтрацию состава семьи." },
  { name: "ᴍᴀʟᴀʏᴀ𐙚", role: "Администратор", text: "Ответственная за мероприятия и ивенты семьи. Движ, актив и энергия." },
  { name: "ᴛᴏxɪᴄ ʀᴀʏ 💛", role: "Администратор", text: "Разрешение конфликтов. Стабильность общения." },
  { name: "Mr.Grey", role: "Администратор", text: "Курирование новичков, помощь в семье." },
  { name: "ᴿᴮᶠ ᴍᴏʟᴏᴅᴏʏ", role: "Администратор", text: "Представитель технической стороны внутри семьи. Семейный дизайнер." },
];

const rules = [
  { title: "Исключение из семьи", text: "Чтобы исключили вас из семьи — 7500 монет в фонд." },
  { title: "Повторное вступление", text: "Второй раз вступить в семью стоит 10.000 монет." },
  { title: "Подарки", text: "Подарки стараемся отправлять в семейной комнате." },
  { title: "Актив и фонд", text: "Минимум для нахождения в семье — 2300 актива и 700 фонда." },
  { title: "Если не добили актив", text: "Если вы не можете добить актив — писать иᴧюхᴀ⁰²." },
  { title: "Если выпали кражи", text: "Если вам выпали кражи — пишите ᴨодᴩужᴋᴀ." },
  { title: "Взаимоуважение", text: "Быть вежливым ко всем, разговаривать спокойно и дружелюбно, без ссор и конфликтов." },
  { title: "Субординация", text: "Если возникает конфликт или вопрос — сначала пишите администратору, потом заместителю, и только затем главе." },
];

const svgToDataUri = (svg) => `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;

function bearSvg(size = 512) {
  return svgToDataUri(`
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512" fill="none">
      <rect width="512" height="512" fill="#440000"/>
      <circle cx="150" cy="150" r="60" fill="#f0b2ab"/>
      <circle cx="362" cy="150" r="60" fill="#f0b2ab"/>
      <circle cx="256" cy="300" r="200" fill="#f0b2ab"/>
      <circle cx="185" cy="260" r="22" fill="#440000"/>
      <circle cx="327" cy="260" r="22" fill="#440000"/>
      <ellipse cx="256" cy="320" rx="45" ry="32" fill="#440000"/>
      <path d="M215 385 Q256 425 297 385" stroke="#440000" stroke-width="8" fill="none" stroke-linecap="round"/>
    </svg>
  `);
}

const mainBear = bearSvg(512);
const miniBear = bearSvg(180);

export default function App() {
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredLeadership = leadership.filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.role.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRules = rules.filter(r => 
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="wrap">
      <style>{`
        :root{
          --card: rgba(48, 0, 0, .74);
          --text: #fff3f3;
          --muted: #e8c0c0;
          --shadow: 0 26px 80px rgba(0,0,0,.45);
          --radius: 26px;
          --max: 1240px;
        }

        *{box-sizing:border-box}
        html{scroll-behavior:smooth}
        body{
          margin:0;
          min-height:100vh;
          color:var(--text);
          font-family:Inter,system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
          background:
            radial-gradient(circle at 50% 16%, rgba(255,140,140,.16), transparent 18%),
            radial-gradient(circle at 16% 12%, rgba(255,80,80,.12), transparent 14%),
            radial-gradient(circle at 84% 20%, rgba(255,60,60,.10), transparent 16%),
            linear-gradient(180deg, #a50000 0%, #6d0000 45%, #180000 100%);
          -webkit-font-smoothing:antialiased;
          text-rendering:optimizeLegibility;
          overflow-x:hidden;
        }

        a{color:inherit;text-decoration:none}
        .wrap{max-width:var(--max);margin:0 auto;padding:18px}

        .hero{
          position:relative;
          border-radius:32px;
          overflow:hidden;
          min-height:calc(100vh - 36px);
          background:
            radial-gradient(circle at 50% 40%, rgba(255,255,255,.06), transparent 18%),
            radial-gradient(circle at 50% 110%, rgba(255,0,0,.11), transparent 28%),
            linear-gradient(180deg, #b50000 0%, #720000 52%, #300000 100%);
          box-shadow:var(--shadow);
          border:1px solid rgba(255,255,255,.08);
        }

        .hero::before{
          content:"";
          position:absolute;
          inset:0;
          background:linear-gradient(90deg, rgba(255,255,255,.04), transparent 22%, transparent 78%, rgba(255,255,255,.04));
          pointer-events:none;
        }

        .hero-inner{
          position:relative;
          z-index:1;
          min-height:inherit;
          padding:24px 22px 20px;
          display:grid;
          grid-template-columns:1fr 1.2fr 1fr;
          grid-template-rows:auto 1fr auto;
          gap:18px;
          align-items:center;
        }

        .topbar{
          grid-column:1 / -1;
          display:flex;
          justify-content:space-between;
          align-items:flex-start;
          gap:12px;
          flex-wrap:wrap;
        }

        .stack{display:flex;flex-direction:column;gap:10px;align-items:flex-start}

        .pill{
          display:inline-flex;
          align-items:center;
          gap:8px;
          padding:10px 14px;
          border-radius:999px;
          border:1px solid rgba(255,255,255,.10);
          background:rgba(48, 0, 0, .72);
          color:#ffecec;
          font-size:12px;
          letter-spacing:.18em;
          text-transform:uppercase;
          backdrop-filter:blur(10px);
        }

        .pill i{
          width:8px;height:8px;border-radius:50%;
          background:#c86a6a;
          box-shadow:0 0 0 7px rgba(200,106,106,.14);
          display:inline-block;
        }

        .avatar{
          width:78px;height:78px;border-radius:50%;
          overflow:hidden;
          background:rgba(255,255,255,.06);
          border:1px solid rgba(255,255,255,.15);
          box-shadow:0 10px 24px rgba(0,0,0,.22);
        }
        .avatar img{width:100%;height:100%;object-fit:cover;display:block}

        .side{
          grid-row:2;
          display:flex;
          flex-direction:column;
          justify-content:space-between;
          align-items:center;
          gap:16px;
          min-height:100%;
          padding:14px 0;
        }

        .vertical{
          writing-mode:vertical-rl;
          transform:rotate(180deg);
          text-transform:uppercase;
          letter-spacing:.22em;
          font-weight:900;
          font-size:clamp(18px, 3vw, 28px);
          color:rgba(255,208,208,.82);
          user-select:none;
          text-shadow:0 0 14px rgba(255,0,0,.16);
          line-height:1;
        }

        .vertical.small{
          font-size:clamp(13px, 1.6vw, 18px);
          color:rgba(255,225,225,.76);
          letter-spacing:.18em;
        }

        .center{
          grid-row:2;
          min-height:100%;
          display:grid;
          place-items:center;
          position:relative;
          padding:10px 0 24px;
        }

        .brandmark{
          position:relative;
          width:min(560px, 92vw);
          aspect-ratio:1;
          display:grid;
          place-items:center;
        }

        .bear-wrap{
          position:relative;
          width:min(420px, 90vw);
          height:min(420px, 90vw);
          display:grid;
          place-items:center;
        }

        .bear-card{
          position:relative;
          width:min(292px, 60vw);
          height:min(292px, 60vw);
          border-radius:50%;
          overflow:hidden;
          border:1px solid rgba(255,255,255,.14);
          background:rgba(255,255,255,.03);
          box-shadow:0 20px 56px rgba(0,0,0,.28);
          z-index:3;
        }

        .bear-card img,
        .mini img{
          width:100%;
          height:100%;
          object-fit:cover;
          object-position:center;
          display:block;
        }

        .mini{
          position:absolute;
          width:clamp(44px, 6vw, 68px);
          height:clamp(44px, 6vw, 68px);
          border-radius:50%;
          overflow:hidden;
          border:1px solid rgba(255,255,255,.10);
          box-shadow:0 10px 24px rgba(0,0,0,.26);
          z-index:2;
          background:rgba(255,255,255,.03);
          opacity:.98;
        }

        .b1{ left:4%; top:16%; transform:rotate(-8deg); }
        .b2{ right:4%; top:16%; transform:rotate(8deg); }
        .b3{ left:6%; bottom:12%; transform:rotate(-10deg); }
        .b4{ right:6%; bottom:12%; transform:rotate(10deg); }
        .b5{ left:50%; top:4%; transform:translateX(-50%); width:clamp(40px, 5.6vw, 60px); height:clamp(40px, 5.6vw, 60px); }
        .b6{ left:50%; bottom:2%; transform:translateX(-50%); width:clamp(40px, 5.6vw, 60px); height:clamp(40px, 5.6vw, 60px); }

        .bear-title{
          position:absolute;
          left:50%;
          top:calc(100% + 16px);
          transform:translateX(-50%);
          text-align:center;
          width:max-content;
          color:#ffe2e2;
          text-transform:uppercase;
          letter-spacing:.12em;
        }

        .bear-title strong{
          display:block;
          font-size:clamp(32px, 5vw, 62px);
          line-height:.92;
          font-weight:1000;
        }

        .bear-title span{
          display:block;
          margin-top:8px;
          font-size:clamp(14px, 1.9vw, 22px);
          font-weight:800;
          letter-spacing:.28em;
        }

        .shell{margin-top:18px;display:grid;gap:16px}
        .grid{display:grid;grid-template-columns:repeat(12,1fr);gap:16px}
        .panel{
          border-radius:var(--radius);
          background:var(--card);
          border:1px solid rgba(255,255,255,.08);
          box-shadow:var(--shadow);
          overflow:hidden;
        }

        .left{grid-column:span 8}
        .right{grid-column:span 4}
        .full{grid-column:1 / -1}

        .head{
          display:flex;
          align-items:flex-start;
          justify-content:space-between;
          gap:12px;
          padding:18px 18px 0;
        }

        .head h2{
          margin:0;
          font-size:21px;
          line-height:1.15;
          letter-spacing:-.03em;
          color:#fff;
        }

        .head p{
          margin:6px 0 0;
          color:var(--muted);
          font-size:13px;
          line-height:1.65;
        }

        .badge{
          display:inline-flex;
          align-items:center;
          justify-content:center;
          padding:9px 12px;
          border-radius:999px;
          border:1px solid rgba(255,255,255,.12);
          background:rgba(255,255,255,.05);
          color:#ffe5e5;
          font-size:12px;
          white-space:nowrap;
        }

        .badge.red{
          border-color:rgba(120,40,40,.26);
          background:rgba(80, 0, 0, .66);
          color:#fff2f2;
        }

        .content{padding:18px}

        .stats{
          display:grid;
          grid-template-columns:repeat(3,minmax(0,1fr));
          gap:12px;
        }

        .stat,
        .rule,
        .member,
        .link-box,
        .search,
        .menu a{
          background:rgba(255,255,255,.045);
          border:1px solid rgba(255,255,255,.08);
          backdrop-filter:blur(8px);
        }

        .stat{
          padding:16px;
          border-radius:20px;
          min-height:108px;
        }

        .stat .num{
          font-size:28px;
          font-weight:900;
          line-height:1;
          letter-spacing:-.04em;
          margin-bottom:8px;
          color:#fff;
        }

        .stat .lbl{
          color:var(--muted);
          font-size:12px;
          line-height:1.7;
        }

        .sep{
          height:1px;
          margin:14px 0;
          background:linear-gradient(90deg, transparent, rgba(255,120,120,.52), transparent);
        }

        .chips{display:flex;flex-wrap:wrap;gap:10px}

        .chip{
          padding:8px 12px;
          border-radius:999px;
          border:1px solid rgba(255,255,255,.08);
          background:rgba(255,255,255,.04);
          color:#ffe8e8;
          font-size:12px;
          letter-spacing:.12em;
        }

        .link-box{
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:12px;
          padding:14px 16px;
          border-radius:18px;
          border-color:rgba(255,120,120,.18);
        }

        .link-box strong{
          display:block;
          font-size:14px;
          letter-spacing:.14em;
          text-transform:uppercase;
          color:#fff;
        }

        .link-box span{
          display:block;
          margin-top:4px;
          color:#ffdada;
          font-size:12px;
          word-break:break-all;
        }

        .go{
          display:inline-flex;
          align-items:center;
          justify-content:center;
          padding:10px 14px;
          border-radius:999px;
          background:linear-gradient(145deg, #b01b1b, #5d0000);
          color:#fff;
          border:1px solid rgba(255,255,255,.12);
          white-space:nowrap;
          flex:0 0 auto;
        }

        .search{
          display:flex;
          align-items:center;
          gap:10px;
          padding:12px 14px;
          border-radius:16px;
          margin-bottom:14px;
        }

        .search input{
          width:100%;
          border:0;
          outline:none;
          background:transparent;
          color:var(--text);
          font-size:14px;
          font-family:inherit;
        }

        .search input::placeholder{color:#e6abab}

        .menu{display:grid;gap:10px}

        .menu a{
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:12px;
          padding:12px 14px;
          border-radius:16px;
          transition:transform .18s ease, background .18s ease, border-color .18s ease;
        }

        .menu a:hover{
          transform:translateX(2px);
          border-color:rgba(255,120,120,.22);
          background:rgba(255,255,255,.06);
        }

        .menu small{color:var(--muted)}

        .member-grid{
          display:grid;
          grid-template-columns:repeat(3,minmax(0,1fr));
          gap:14px;
        }

        .member{
          position:relative;
          padding:18px;
          border-radius:20px;
          overflow:hidden;
          min-height:180px;
        }

        .member::before{
          content:"";
          position:absolute;
          top:0;
          left:0;
          right:0;
          height:3px;
          background:linear-gradient(90deg, #ffd8d8, #8f1111, #440000);
        }

        .member .name{
          margin:0 0 6px;
          font-size:18px;
          line-height:1.15;
          letter-spacing:-.03em;
          color:#fff;
        }

        .member .role{
          display:inline-flex;
          margin-bottom:12px;
          padding:7px 10px;
          border-radius:999px;
          background:rgba(68, 0, 0, .78);
          border:1px solid rgba(182, 85, 85, .20);
          color:#fff0f0;
          font-size:12px;
          letter-spacing:.12em;
          text-transform:uppercase;
        }

        .member .desc{
          margin:0;
          color:#f2d7d7;
          font-size:13px;
          line-height:1.75;
        }

        .rules{display:grid;gap:12px}

        .rule{
          padding:16px;
          border-radius:18px;
        }

        .rule strong{
          display:block;
          margin-bottom:6px;
          color:#fff;
          font-size:16px;
          line-height:1.25;
        }

        .rule span{
          display:block;
          color:var(--muted);
          font-size:13px;
          line-height:1.75;
        }

        .footer{
          margin-top:16px;
          padding:18px;
          border-radius:var(--radius);
          background:linear-gradient(180deg, rgba(255,255,255,.03), rgba(255,255,255,.02));
          border:1px solid rgba(255,255,255,.08);
          box-shadow:var(--shadow);
          text-align:center;
          color:#f3dede;
        }

        .footer .family{
          font-size:18px;
          letter-spacing:.28em;
          text-transform:uppercase;
          color:#fff;
          margin-bottom:6px;
        }

        .footer .made{
          margin-top:8px;
          font-size:12px;
          letter-spacing:.16em;
          text-transform:uppercase;
          color:#ffd6d6;
        }

        .anchor{scroll-margin-top:18px}

        @media (max-width:1100px){
          .hero-inner{
            grid-template-columns:1fr;
            grid-template-rows:auto auto auto auto auto;
            padding:22px 16px 16px;
          }

          .side,.center{
            grid-column:1;
            grid-row:auto;
          }

          .side{
            flex-direction:row;
            justify-content:space-between;
            flex-wrap:nowrap;
            min-height:auto;
            padding:0;
          }

          .vertical{
            writing-mode:horizontal-tb;
            transform:none;
            font-size:18px;
            letter-spacing:.16em;
          }

          .bear-title{position:static;transform:none;width:auto;margin-top:14px}
          .stats,.member-grid,.grid{grid-template-columns:1fr}
          .left,.right,.full{grid-column:1 / -1}
        }

        @media (max-width:720px){
          .wrap{padding:10px}
          .hero{border-radius:26px}
          .hero-inner{padding:18px 14px 14px}
          .bear-card{width:min(240px, 72vw);height:min(240px, 72vw)}
          .bear-wrap{width:min(320px, 88vw);height:min(320px, 88vw)}
          .mini{width:44px;height:44px}
          .link-box,.topbar{flex-direction:column;align-items:flex-start}
          .go{width:100%}
          .head{flex-direction:column}
          .side{gap:10px}
        }
      `}</style>

      <section className="hero">
        <div className="hero-inner">
          <div className="topbar">
            <div className="stack">
              <div className="pill"><i></i> RED • BLACK • FAMILY</div>
              <div className="avatar">
                <img src="https://i.ibb.co/QF756T7T/IMG-8428.jpg" alt="IMG-8428" referrerPolicy="no-referrer" />
              </div>
            </div>
            <div className="pill">{familyInfo.tag} — {familyInfo.opened}</div>
          </div>

          <div className="side">
            <div className="vertical">MILI RBF</div>
            <div className="vertical small">MILI RBF</div>
          </div>

          <div className="center">
            <div className="brandmark">
              <div className="bear-wrap">
                <div className="mini b1"><img src={miniBear} alt="" /></div>
                <div className="mini b2"><img src={miniBear} alt="" /></div>
                <div className="mini b3"><img src={miniBear} alt="" /></div>
                <div className="mini b4"><img src={miniBear} alt="" /></div>
                <div className="mini b5"><img src={miniBear} alt="" /></div>
                <div className="mini b6"><img src={miniBear} alt="" /></div>

                <div className="bear-card">
                  <img src={mainBear} alt="Main bear" />
                </div>
              </div>

              <div className="bear-title">
                <strong>RBF</strong>
                <span>Red•Black•Family</span>
              </div>
            </div>
          </div>

          <div className="side">
            <div className="vertical">MILI RBF</div>
            <div className="vertical small">MILI RBF</div>
          </div>
        </div>
      </section>

      <div className="shell">
        <main className="grid">
          <section className="panel left anchor" id="about">
            <div className="head">
              <div>
                <h2>Информация о семье</h2>
                <p>Семья с сильным составом, ярким стилем и упорядоченной структурой.</p>
              </div>
              <span className="badge">family info</span>
            </div>

            <div className="content">
              <div className="stats">
                <div className="stat">
                  <div className="num">{familyInfo.opened}</div>
                  <div className="lbl">Дата основания семьи</div>
                </div>
                <div className="stat">
                  <div className="num">{familyInfo.tag}</div>
                  <div className="lbl">Короткое имя семьи</div>
                </div>
                <div className="stat">
                  <div className="num">{familyInfo.style}</div>
                  <div className="lbl">Основной стиль</div>
                </div>
              </div>

              <div className="sep"></div>

              <div className="link-box">
                <div>
                  <strong>ТГК семьи</strong>
                  <span>{familyInfo.tgk}</span>
                </div>
                <a className="go" href={familyInfo.tgk} target="_blank" rel="noopener noreferrer">Открыть канал</a>
              </div>

              <div className="sep"></div>

              <div className="chips">
                <span className="chip">{familyInfo.head} глава</span>
                <span className="chip">{familyInfo.deputies} заместителя</span>
                <span className="chip">{familyInfo.admins} администраторов</span>
              </div>
            </div>
          </section>

          <aside className="panel right anchor" id="quick">
            <div className="head">
              <div>
                <h2>Быстрый доступ</h2>
                <p>Навигация по основным разделам сайта.</p>
              </div>
              <span className="badge">menu</span>
            </div>

            <div className="content">
              <div className="search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M21 21L16.65 16.65M19 10.5C19 15.1944 15.1944 19 10.5 19C5.80558 19 2 15.1944 2 10.5C2 5.80558 5.80558 2 10.5 2C15.1944 2 19 5.80558 19 10.5Z" stroke="#ffd8d8" strokeWidth="1.7" strokeLinecap="round"/>
                </svg>
                <input 
                  placeholder="Поиск по сайту..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <nav className="menu">
                <a href="#about"><span>информация</span><small>info</small></a>
                <a href="#members"><span>руководство</span><small>team</small></a>
                <a href="#rules"><span>правила семьи</span><small>rules</small></a>
                <a href="#footer"><span>футер</span><small>end</small></a>
              </nav>
            </div>
          </aside>

          <section className="panel full anchor" id="members">
            <div className="head">
              <div>
                <h2>Руководство</h2>
                <p>Состав семьи и роли внутри команды.</p>
              </div>
              <span className="badge">leadership</span>
            </div>

            <div className="content">
              <div className="member-grid">
                {filteredLeadership.map((m, i) => (
                  <article className="member" key={i}>
                    <h3 className="name">{m.name}</h3>
                    <div className="role">{m.role}</div>
                    <p className="desc">{m.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="panel full anchor" id="rules">
            <div className="head">
              <div>
                <h2>Правила семьи</h2>
                <p>Основные правила, по которым живёт семья.</p>
              </div>
              <span className="badge red">rules</span>
            </div>

            <div className="content">
              <div className="rules">
                {filteredRules.map((r, i) => (
                  <div className="rule" key={i}>
                    <strong>{r.title}</strong>
                    <span>{r.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer className="footer" id="footer">
          <div className="family">Red Black Family</div>
          <div>Сайт семьи • Официальный профиль • Автор ᴿᴮᶠ ᴍᴏʟᴏᴅᴏʏ • RBF</div>
          <div className="made">React • JavaScript • Tailwind CSS</div>
        </footer>
      </div>
    </div>
  );
}
