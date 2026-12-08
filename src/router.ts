import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import RadioView from './views/RadioView.vue'
import ToolkitView from './views/ToolkitView.vue'
import AboutView from './views/AboutView.vue'
import ContactView from './views/ContactView.vue'
import TermsView from './views/TermsView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/toolkit', name: 'toolkit', component: ToolkitView, meta: { toolkit: true } },
    { path: '/radio', name: 'radio', component: RadioView, meta: { toolkit: true } },
    { path: '/pattern', name: 'pattern', component: () => import('./views/PatternView.vue'), meta: { toolkit: true } },
    { path: '/pattern/cockpit', name: 'cockpit', component: () => import('./views/CockpitView.vue'), meta: { toolkit: true } },
    { path: '/about', name: 'about', component: AboutView },
    { path: '/contact', name: 'contact', component: ContactView },
    { path: '/terms', name: 'terms', component: TermsView },
    // Old or mistyped links (such as the removed /services page) go home.
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router
