const dailyApps = [
    {
        title: "Meu Ponto",
        description: "Sua jornada de trabalho, organizada de um jeito simples.",
        href: "apps/meu-ponto.html",
        icon: "assets/meu-ponto-icon.png",
        action: "Conheça o app"
    },
    {
        title: "Music Player",
        description: "Suas músicas favoritas sempre organizadas e por perto.",
        href: "apps/music-player.html",
        icon: "assets/player-icon.webp",
        action: "Ouça agora"
    },
    {
        title: "Bloqueador de Chamadas",
        description: "Mais controle sobre chamadas indesejadas no seu celular.",
        href: "apps/bloqueador.html",
        icon: "assets/call-blocker-icon.webp",
        action: "Conheça o app"
    },
    {
        title: "NEON DODGE",
        description: "Desafie seus reflexos neste arcade de visual neon.",
        href: "apps/neon-dodge.html",
        icon: "assets/neon-dodge-icon.png",
        action: "Jogue agora"
    }
];

const today = new Date();
const localDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / 86400000;
const dailyApp = dailyApps[((localDay % dailyApps.length) + dailyApps.length) % dailyApps.length];
const dateLabel = new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long"
}).format(today);

document.getElementById("daily-feature-link").href = dailyApp.href;
document.getElementById("daily-feature-title").textContent = dailyApp.title;
document.getElementById("daily-feature-description").textContent = dailyApp.description;
document.getElementById("daily-feature-icon").src = dailyApp.icon;
document.getElementById("daily-feature-cta-label").textContent = dailyApp.action;
document.getElementById("daily-feature-label").textContent = `DESTAQUE DE HOJE · ${dateLabel}`;
