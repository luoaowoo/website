import { h } from "vue";
import { createPinia } from "pinia";
import { routeChange } from "@/utils/initTools.mjs";
import { enhanceAppWithTabs } from "vitepress-plugin-tabs/client";
import LazyLoader from "@/components/LazyLoader.vue";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";

// 根组件
import App from "@/App.vue";
// 全局样式
import "@/style/main.scss";

// pinia
const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

// InstantSearch
import InstantSearch from "vue-instantsearch/vue3/es";

// Theme
const Theme = {
  // extends: Theme,
  Layout: () => {
    return h(App);
  },
  enhanceApp({ app, router, siteData }) {
    // 挂载
    app.use(pinia);
    app.use(InstantSearch);
    app.component("LazyLoader", LazyLoader);
    // 插件
    enhanceAppWithTabs(app);
    // 路由守卫
    // 首次路由由 initialLoading 控制遮罩和淡出，后续站内跳转再走淡入遮罩流程。
    let isInitialRoute = true;
    router.onBeforeRouteChange = (to) => {
      if (isInitialRoute) return;
      return routeChange("before", to);
    };
    router.onAfterRouteChanged = (to) => {
      if (isInitialRoute) {
        isInitialRoute = false;
        return;
      }
      routeChange("after", to);
    };
  },
};

export default Theme;
