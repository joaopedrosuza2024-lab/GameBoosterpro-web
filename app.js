// app.js - Versão Completa com 4 Novas Funcionalidades

class GameBoosterPro {
    constructor() {
        this.currentTheme = 'default';
        this.currentScreen = 'home';
        this.darkMode = 'auto';
        this.cloudConnected = false;
        this.cloudProvider = null;
        
        this.games = [
            { id: 'freefire', name: 'Free Fire', color: '#FF6B00', icon: 'FF', apiId: 'free-fire' },
            { id: 'freefiremax', name: 'Free Fire Max', color: '#FF0055', icon: 'FFM', apiId: 'free-fire-max' },
            { id: 'pubg', name: 'PUBG Mobile', color: '#FFD700',