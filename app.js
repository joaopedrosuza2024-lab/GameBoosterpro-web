// Game Booster Pro - Web App
class GameBoosterApp {
    constructor() {
        this.currentTheme = 'default';
        this.currentScreen = 'home';
        this.games = [
            { id: 'freefire', name: 'Free Fire', color: '#FF6B00', icon: 'FF' },
            { id: 'freefiremax', name: 'Free Fire Max', color: '#FF0055', icon: 'FFM' },
            { id: 'pubg', name: 'PUBG Mobile', color: '#FFD700', icon: 'PUBG' },
            { id: 'cod', name: 'Call of Duty', color: '#00FFFF', icon: 'COD' },
            { id: 'mobilelegends', name: 'Mobile Legends', color: '#00D2FF', icon: 'ML' }
        ];
        
        this.themes = {
            default: {
                primary: '#00D26A',
                secondary: '#00A8E8',
                name: 'Padrão'
            },
            freefire: {
                primary: '#FF6B00',
                secondary: '#FFD700',
                name: 'Free Fire'
            },
            freefiremax: {
                primary: '#FF0055',
                secondary: '#FF6B00',
                name: 'Free Fire Max'
            },
            pubg: {
                primary: '#FFD700',
                secondary: '#FF6B00',
                name: 'PUBG Mobile'
            },
            cod: {
                primary: '#00FFFF',
                secondary: '#0080FF',
                name: 'Call of Duty'
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupSplash();
        this.setupNavigation();
        this.setupGames();
        this.setupThemeSelector();
        this.setupBoostButton();
        this.startSystemMonitoring();
    }
    
    // Splash Screen
    setupSplash() {
        setTimeout(() => {
            const splash = document.getElementById('splash-screen');
            const app = document.getElementById('app');
            
            splash.style.opacity = '0';
            setTimeout(() => {
                splash.style.display = 'none';
                app.classList.remove('hidden');
            }, 500);
        }, 2500);
    }
    
    // Navegação
    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const screen = item.dataset.screen;
                this.showScreen(screen);
                
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
            });
        });
    }
    
    showScreen(screenName) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        document.getElementById(screenName).classList.add('active');
        this.currentScreen = screenName;
    }
    
    // Jogos
    setupGames() {
        const gamesList = document.getElementById('games-list');
        
        this.games.forEach(game => {
            const card = document.createElement('div');
            card.className = 'game-card';
            card.innerHTML = `
                <div class="game-icon" style="background: ${game.color}">
                    ${game.icon}
                </div>
                <div class="game-info">
                    <h4>${game.name}</h4>
                    <p>Toque para aplicar tema</p>
                </div>
                <div class="game-status">
                    <i class="fas fa-check-circle"></i>
                    <span>Tema</span>
                </div>
            `;
            
            card.addEventListener('click', () => {
                document.querySelectorAll('.game-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
                this.applyTheme(game.id);
            });
            
            gamesList.appendChild(card);
        });
    }
    
    // Temas
    setupThemeSelector() {
        const themeDots = document.querySelectorAll('.theme-dot');
        
        themeDots.forEach(dot => {
            dot.addEventListener('click', () => {
                themeDots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
                this.applyTheme(dot.dataset.theme);
            });
        });
    }
    
    applyTheme(themeId) {
        const theme = this.themes[themeId] || this.themes.default;
        this.currentTheme = themeId;
        
        // Atualizar CSS variables
        document.documentElement.style.setProperty('--primary', theme.primary);
        document.documentElement.style.setProperty('--secondary', theme.secondary);
        
        // Atualizar indicador
        const indicator = document.querySelector('.theme-name');
        if (indicator) {
            indicator.textContent = theme.name;
        }
        
        // Salvar preferência
        localStorage.setItem('gamebooster-theme', themeId);
        
        // Mostrar notificação
        this.showNotification(`Tema ${theme.name} aplicado!`);
    }
    
    // Boost
    setupBoostButton() {
        const boostBtn = document.getElementById('boost-btn');
        
        boostBtn.addEventListener('click', () => {
            this.runBoost();
        });
    }
    
    runBoost() {
        const overlay = document.getElementById('boost-overlay');
        const steps = document.querySelectorAll('.step');
        
        overlay.classList.remove('hidden');
        
        // Simular passos
        setTimeout(() => {
            steps[0].classList.add('completed');
            steps[0].innerHTML = '✓ Analisando sistema';
        }, 500);
        
        setTimeout(() => {
            steps[1].classList.add('completed');
            steps[1].innerHTML = '✓ Liberando memória';
        }, 1500);
        
        setTimeout(() => {
            steps[2].classList.add('completed');
            steps[2].innerHTML = '✓ Fechando processos';
        }, 2500);
        
        setTimeout(() => {
            steps[3].classList.add('completed');
            steps[3].innerHTML = '✓ Finalizando';
        }, 3500);
        
        setTimeout(() => {
            overlay.classList.add('hidden');
            steps.forEach(s => {
                s.classList.remove('completed');
                s.innerHTML = s.innerHTML.replace('✓', '○');
            });
            
            this.showNotification('Sistema otimizado com sucesso!');
            this.updateStats();
        }, 4000);
    }
    
    runAdvancedBoost() {
        this.runBoost();
    }
    
    // Monitoramento do sistema
    startSystemMonitoring() {
        setInterval(() => {
            this.updateStats();
        }, 3000);
    }
    
    updateStats() {
        // Simular valores dinâmicos
        const ram = Math.floor(Math.random() * (85 - 60) + 60);
        const cpu = Math.floor(Math.random() * (70 - 30) + 30);
        const temp = Math.floor(Math.random() * (45 - 35) + 35);
        
        document.getElementById('ram-value').textContent = ram + '%';
        document.getElementById('cpu-value').textContent = cpu + '%';
        document.getElementById('temp-value').textContent = temp + '°C';
        
        // Atualizar barra de progresso
        const progress = (ram + cpu) / 2;
        document.getElementById('system-progress').style.width = progress + '%';
    }
    
    // Funções rápidas
    clearMemory() {
        this.showNotification('Limpando memória...');
        setTimeout(() => {
            document.getElementById('ram-value').textContent = '45%';
            this.showNotification('Memória liberada! +200MB');
        }, 1500);
    }
    
    toggleFocusMode() {
        this.showNotification('Modo Foco ativado! Notificações silenciadas.');
    }
    
    // Notificações
    showNotification(message) {
        // Criar elemento de notificação
        const notif = document.createElement('div');
        notif.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, var(--primary), var(--secondary));
            color: white;
            padding: 15px 25px;
            border-radius: 12px;
            font-weight: 500;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        `;
        notif.textContent = message;
        
        document.body.appendChild(notif);
        
        setTimeout(() => {
            notif.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => notif.remove(), 300);
        }, 3000);
    }
}

// Inicializar app
document.addEventListener('DOMContentLoaded', () => {
    const app = new GameBoosterApp();
    
    // Carregar tema salvo
    const savedTheme = localStorage.getItem('gamebooster-theme');
    if (savedTheme) {
        app.applyTheme(savedTheme);
    }
});

// Funções globais
function showScreen(screen) {
    const app = window.gameboosterApp;
    if (app) app.showScreen(screen);
}

function clearMemory() {
    const app = window.gameboosterApp;
    if (app) app.clearMemory();
}

function toggleFocusMode() {
    const app = window.gameboosterApp;
    if (app) app.toggleFocusMode();
}

function runAdvancedBoost() {
    const app = window.gameboosterApp;
    if (app) app.runAdvancedBoost();
}

// Guardar referência global
window.gameboosterApp = new GameBoosterApp();