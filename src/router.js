import { createRouter, createWebHashHistory } from 'vue-router'
import Home from './views/Home.vue'
import PostNew from './views/PostNew.vue'
import PostDetail from './views/PostDetail.vue'
import Trade from './views/Trade.vue'
import Chats from './views/Chats.vue'
import Me from './views/Me.vue'
import UserProfile from './views/UserProfile.vue'
import Category from './views/Category.vue'
import Region from './views/Region.vue'
import MapView from './views/MapView.vue'
import PickNew from './views/PickNew.vue'
import PlanNew from './views/PlanNew.vue'

export default createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/posts/new', component: PostNew },
    { path: '/posts/:id', component: PostDetail },
    { path: '/trades/:id', component: Trade },
    { path: '/chats', component: Chats },
    { path: '/me', component: Me },
    { path: '/users/:id', component: UserProfile },
    { path: '/map', component: MapView },
    { path: '/picks/new', component: PickNew },
    { path: '/plans/new', component: PlanNew },
    { path: '/guide', redirect: '/me' },
    { path: '/c/:key', component: Category },
    { path: '/r/:area', component: Region },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})
