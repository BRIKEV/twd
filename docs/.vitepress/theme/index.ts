import DefaultTheme from 'vitepress/theme'
import HomePage from './components/HomePage.vue'
import AgentRun from './components/AgentRun.vue'
import ThesisBanner from './components/ThesisBanner.vue'
import LandingHero from './components/LandingHero.vue'
import LandingCrossLinks from './components/LandingCrossLinks.vue'
import YouTubeEmbed from './components/YouTubeEmbed.vue'
import DeferredVideo from './components/DeferredVideo.vue'
import TestingTrophy from './components/TestingTrophy.vue'
import WatchVideo from './components/WatchVideo.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
    app.component('AgentRun', AgentRun)
    app.component('ThesisBanner', ThesisBanner)
    app.component('LandingHero', LandingHero)
    app.component('LandingCrossLinks', LandingCrossLinks)
    app.component('YouTubeEmbed', YouTubeEmbed)
    app.component('DeferredVideo', DeferredVideo)
    app.component('TestingTrophy', TestingTrophy)
    app.component('WatchVideo', WatchVideo)
  },
}
