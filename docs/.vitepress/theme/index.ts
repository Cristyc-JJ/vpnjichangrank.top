import { h } from 'vue';
import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import './style.css';

import CustomNavbar from './components/CustomNavbar.vue';
import SiteFooter from './components/SiteFooter.vue';
import BrandSidebar from './components/BrandSidebar.vue';
import HomeView from './components/HomeView.vue';
import RankingView from './components/RankingView.vue';
import BrandDetailView from './components/BrandDetailView.vue';
import CompareTool from './components/CompareTool.vue';
import EdgeNovaPromotion from './components/EdgeNovaPromotion.vue';
import CategoryRankingBoard from './components/CategoryRankingBoard.vue';

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'layout-top': () => h(CustomNavbar),
      'aside-outline-after': () => h(BrandSidebar),
      'layout-bottom': () => h(SiteFooter),
    });
  },
  enhanceApp({ app }) {
    app.component('HomeView', HomeView);
    app.component('RankingView', RankingView);
    app.component('BrandDetailView', BrandDetailView);
    app.component('CompareTool', CompareTool);
    app.component('EdgeNovaPromotion', EdgeNovaPromotion);
    app.component('CategoryRankingBoard', CategoryRankingBoard);
  },
} satisfies Theme;
