import { Howl, Howler } from 'howler';

class AudioManager {
  constructor() {
    this.sounds = {};
    this.ambient = null;
    this.currentAmbientUrl = null;
    
    // Global Howler settings for stability
    Howler.autoUnload = true;
    Howler.usingWebAudio = true;
  }

  loadAmbient(url) {
    if (this.currentAmbientUrl === url && this.ambient) return;

    // Stop and unload ONLY the previous ambient, not the whole system
    if (this.ambient) {
      this.ambient.stop();
      this.ambient.unload();
    }

    this.currentAmbientUrl = url;
    this.ambient = new Howl({
      src: [url],
      loop: true,
      volume: 0.15,
      html5: true, 
      onload: () => console.log('Ambient Audio Loaded Successfully'),
      onloaderror: (id, err) => console.warn('Ambient Audio Load Error:', err)
    });
  }

  playAmbient() {
    if (!this.ambient) return;
    
    if (this.ambient.state() === 'loaded') {
      if (!this.ambient.playing()) this.ambient.play();
    } else {
      this.ambient.once('load', () => {
        this.ambient.play();
      });
    }
  }

  stopAmbient() {
    if (this.ambient) {
      this.ambient.stop();
    }
  }

  playSound(id, url, volume = 0.5) {
    if (!this.sounds[id]) {
      this.sounds[id] = new Howl({ 
        src: [url], 
        volume,
        onloaderror: (id, err) => console.warn(`Sound Effect ${id} Load Error:`, err)
      });
    }
    this.sounds[id].play();
  }
}

export const audioManager = new AudioManager();
