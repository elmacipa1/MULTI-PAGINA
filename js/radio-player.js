// Radio Player JavaScript for Multimedios Website
class RadioPlayer {
    constructor() {
        this.audio = null;
        this.isPlaying = false;
        this.currentVolume = 0.8;
        this.streamUrl = 'https://stream.example.com/radio'; // Replace with actual stream URL
        this.stationName = 'Multimedios Radio';
        this.currentShow = 'Noticias del Mediodía';
        
        this.initializePlayer();
        this.bindEvents();
        this.loadPlayerState();
    }
    
    initializePlayer() {
        // Create audio element
        this.audio = new Audio();
        this.audio.crossOrigin = 'anonymous';
        this.audio.preload = 'none';
        
        // Set initial volume
        this.audio.volume = this.currentVolume;
        
        // Audio event listeners
        this.audio.addEventListener('loadstart', () => this.onLoadStart());
        this.audio.addEventListener('canplay', () => this.onCanPlay());
        this.audio.addEventListener('playing', () => this.onPlaying());
        this.audio.addEventListener('pause', () => this.onPause());
        this.audio.addEventListener('ended', () => this.onEnded());
        this.audio.addEventListener('error', (e) => this.onError(e));
        this.audio.addEventListener('waiting', () => this.onWaiting());
        this.audio.addEventListener('stalled', () => this.onStalled());
        
        // Set stream URL
        this.audio.src = this.streamUrl;
    }
    
    bindEvents() {
        // Main radio player controls
        const playBtn = document.getElementById('playBtn');
        const volumeSlider = document.getElementById('volumeSlider');
        
        if (playBtn) {
            playBtn.addEventListener('click', () => this.togglePlay());
        }
        
        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value / 100));
        }
        
        // Persistent player controls
        const persistentPlayBtn = document.getElementById('persistentPlayBtn');
        const persistentVolumeSlider = document.getElementById('persistentVolumeSlider');
        
        if (persistentPlayBtn) {
            persistentPlayBtn.addEventListener('click', () => this.togglePlay());
        }
        
        if (persistentVolumeSlider) {
            persistentVolumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value / 100));
        }
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // Page visibility change (pause when tab is hidden)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && this.isPlaying) {
                this.pause();
            }
        });
    }
    
    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }
    
    play() {
        if (!this.audio.src) {
            this.audio.src = this.streamUrl;
        }
        
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.updatePlayButton();
            this.showPersistentPlayer();
            this.updateNowPlaying();
            this.savePlayerState();
        }).catch(error => {
            console.error('Error playing audio:', error);
            this.showError('Error al reproducir la radio');
        });
    }
    
    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.updatePlayButton();
        this.hidePersistentPlayer();
        this.savePlayerState();
    }
    
    setVolume(volume) {
        this.currentVolume = Math.max(0, Math.min(1, volume));
        this.audio.volume = this.currentVolume;
        
        // Update both volume sliders
        const volumeSlider = document.getElementById('volumeSlider');
        const persistentVolumeSlider = document.getElementById('persistentVolumeSlider');
        
        if (volumeSlider) volumeSlider.value = this.currentVolume * 100;
        if (persistentVolumeSlider) persistentVolumeSlider.value = this.currentVolume * 100;
        
        this.savePlayerState();
    }
    
    updatePlayButton() {
        const playBtn = document.getElementById('playBtn');
        const persistentPlayBtn = document.getElementById('persistentPlayBtn');
        
        const icon = this.isPlaying ? 'fa-pause' : 'fa-play';
        
        if (playBtn) {
            playBtn.querySelector('i').className = `fas ${icon}`;
        }
        
        if (persistentPlayBtn) {
            persistentPlayBtn.querySelector('i').className = `fas ${icon}`;
        }
    }
    
    showPersistentPlayer() {
        const persistentPlayer = document.getElementById('radioPlayerPersistent');
        if (persistentPlayer) {
            persistentPlayer.classList.add('active');
        }
    }
    
    hidePersistentPlayer() {
        const persistentPlayer = document.getElementById('radioPlayerPersistent');
        if (persistentPlayer) {
            persistentPlayer.classList.remove('active');
        }
    }
    
    updateNowPlaying() {
        // Update current show info
        const showNames = [
            'Noticias del Mediodía',
            'Programa de la Mañana',
            'Tarde Informativa',
            'Noche de Noticias',
            'Especial Deportivo',
            'Cultura y Espectáculos',
            'Economía y Negocios',
            'Programa Nocturno'
        ];
        
        // Simulate show changes every 30 minutes
        setInterval(() => {
            if (this.isPlaying) {
                const randomShow = showNames[Math.floor(Math.random() * showNames.length)];
                this.currentShow = randomShow;
                
                // Update display
                const showElements = document.querySelectorAll('.show-name, .current-song');
                showElements.forEach(element => {
                    element.textContent = randomShow;
                });
            }
        }, 1800000); // 30 minutes
    }
    
    handleKeyboard(e) {
        // Space bar to play/pause
        if (e.code === 'Space' && e.target.tagName !== 'INPUT') {
            e.preventDefault();
            this.togglePlay();
        }
        
        // Arrow keys for volume
        if (e.code === 'ArrowUp' && e.ctrlKey) {
            e.preventDefault();
            this.setVolume(this.currentVolume + 0.1);
        }
        
        if (e.code === 'ArrowDown' && e.ctrlKey) {
            e.preventDefault();
            this.setVolume(this.currentVolume - 0.1);
        }
        
        // M key to mute/unmute
        if (e.code === 'KeyM') {
            e.preventDefault();
            this.toggleMute();
        }
    }
    
    toggleMute() {
        if (this.audio.muted) {
            this.audio.muted = false;
            this.setVolume(this.currentVolume);
        } else {
            this.audio.muted = true;
        }
    }
    
    // Audio event handlers
    onLoadStart() {
        console.log('Radio stream loading...');
        this.showStatus('Cargando...', 'loading');
    }
    
    onCanPlay() {
        console.log('Radio stream ready to play');
        this.showStatus('Listo para reproducir', 'ready');
    }
    
    onPlaying() {
        console.log('Radio stream playing');
        this.showStatus('Reproduciendo', 'playing');
        this.updateMetadata();
    }
    
    onPause() {
        console.log('Radio stream paused');
        this.showStatus('Pausado', 'paused');
    }
    
    onEnded() {
        console.log('Radio stream ended');
        this.showStatus('Transmisión finalizada', 'ended');
        this.isPlaying = false;
        this.updatePlayButton();
    }
    
    onError(e) {
        console.error('Radio stream error:', e);
        this.showError('Error en la transmisión');
        this.isPlaying = false;
        this.updatePlayButton();
    }
    
    onWaiting() {
        console.log('Radio stream buffering...');
        this.showStatus('Buffering...', 'buffering');
    }
    
    onStalled() {
        console.log('Radio stream stalled');
        this.showStatus('Transmisión interrumpida', 'stalled');
    }
    
    showStatus(message, type) {
        // Update status indicator
        const statusElements = document.querySelectorAll('.status-text');
        statusElements.forEach(element => {
            element.textContent = message;
        });
        
        // Update status indicator color
        const statusIndicators = document.querySelectorAll('.status-indicator');
        statusIndicators.forEach(indicator => {
            indicator.className = `status-indicator ${type}`;
        });
        
        // Show notification
        this.showNotification(message, type);
    }
    
    showError(message) {
        this.showNotification(message, 'error');
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Add notification styles if not already added
        if (!document.getElementById('notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: 1rem 1.5rem;
                    border-radius: var(--radius);
                    color: white;
                    font-weight: 600;
                    z-index: 10000;
                    animation: slideIn 0.3s ease;
                }
                
                .notification-info {
                    background: var(--primary-color);
                }
                
                .notification-success {
                    background: #16a34a;
                }
                
                .notification-error {
                    background: #dc2626;
                }
                
                .notification-warning {
                    background: #f59e0b;
                }
                
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(styles);
        }
        
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
    
    updateMetadata() {
        // Update metadata for better SEO and social sharing
        if (navigator.mediaSession) {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: this.currentShow,
                artist: this.stationName,
                album: 'Radio en Vivo',
                artwork: [
                    { src: 'images/radio-logo.jpg', sizes: '96x96', type: 'image/jpeg' },
                    { src: 'images/radio-logo.jpg', sizes: '128x128', type: 'image/jpeg' },
                    { src: 'images/radio-logo.jpg', sizes: '192x192', type: 'image/jpeg' }
                ]
            });
            
            // Media session action handlers
            navigator.mediaSession.setActionHandler('play', () => this.play());
            navigator.mediaSession.setActionHandler('pause', () => this.pause());
            navigator.mediaSession.setActionHandler('stop', () => this.pause());
            
            // Update playback state
            navigator.mediaSession.playbackState = this.isPlaying ? 'playing' : 'paused';
        }
    }
    
    // State management
    savePlayerState() {
        const state = {
            volume: this.currentVolume,
            isPlaying: this.isPlaying,
            timestamp: Date.now()
        };
        
        localStorage.setItem('radioPlayerState', JSON.stringify(state));
    }
    
    loadPlayerState() {
        try {
            const savedState = localStorage.getItem('radioPlayerState');
            if (savedState) {
                const state = JSON.parse(savedState);
                
                // Only restore volume, not playing state
                if (state.volume !== undefined) {
                    this.setVolume(state.volume);
                }
            }
        } catch (error) {
            console.error('Error loading player state:', error);
        }
    }
    
    // Public methods for external control
    getCurrentShow() {
        return this.currentShow;
    }
    
    getStationName() {
        return this.stationName;
    }
    
    getVolume() {
        return this.currentVolume;
    }
    
    isCurrentlyPlaying() {
        return this.isPlaying;
    }
    
    // Method to change stream URL
    changeStream(newStreamUrl) {
        if (this.isPlaying) {
            this.pause();
        }
        
        this.streamUrl = newStreamUrl;
        this.audio.src = newStreamUrl;
        
        console.log('Stream URL changed to:', newStreamUrl);
    }
}

// Initialize radio player when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.radioPlayer = new RadioPlayer();
    
    // Add radio player to global scope for debugging
    console.log('Radio Player initialized:', window.radioPlayer);
    
    // Example: Change stream URL (replace with actual stream)
    // window.radioPlayer.changeStream('https://your-actual-stream-url.com/stream');
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RadioPlayer;
} 