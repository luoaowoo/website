<template>
  <Transition name="fade" mode="out-in" @after-enter="finishCurtainEntry">
    <div v-if="showCurtain" class="loading" @click="dismissLoading">
      <div class="loading-title" role="status">{{ loadingTitle }}</div>
      <span :class="['tip', { show: showTip }]"> 一直显示？点击任意区域即可关闭 </span>
    </div>
  </Transition>
</template>

<script setup>
import { storeToRefs } from "pinia";
import { mainStore } from "@/store";
import { resolveLoadingCover } from "@/utils/initTools.mjs";

const store = mainStore();
const { theme } = useData();
const { isLoading } = storeToRefs(store);

const loadingTitle = computed(
  () => `你好，欢迎来到${theme.value.siteMeta.title || "洛嗷呜の小站"}`,
);

// 首屏显示遮罩，路由切换时也使用同一套淡入淡出遮罩。
const showCurtain = ref(isLoading.value);
const isCurtainEntering = ref(false);
const pendingCurtainExit = ref(false);

const syncCurtain = (loading) => {
  if (loading) {
    pendingCurtainExit.value = false;
    if (!showCurtain.value) {
      isCurtainEntering.value = true;
      showCurtain.value = true;
    } else if (!isCurtainEntering.value) {
      resolveLoadingCover();
    }
    return;
  }

  if (isCurtainEntering.value) {
    pendingCurtainExit.value = true;
  } else {
    showCurtain.value = false;
  }
};

const finishCurtainEntry = () => {
  isCurtainEntering.value = false;
  resolveLoadingCover();
  if (!isLoading.value || pendingCurtainExit.value) {
    pendingCurtainExit.value = false;
    showCurtain.value = false;
  }
};

const dismissLoading = () => {
  if (!showTip.value) return;
  store.initialLoading = false;
  store.loadingStatus = false;
};

// 显示提示
const showTip = ref(false);
const showTimeOut = ref(null);

// 首屏遮罩显示期间，路由开始加载也需要放行已被遮住的页面切换。
watch(
  [isLoading, () => store.loadingStatus],
  ([val]) => {
    syncCurtain(val);
    clearTimeout(showTimeOut.value);
    if (val) {
      showTimeOut.value = setTimeout(() => {
        showTip.value = true;
      }, 3000);
    } else {
      showTip.value = false;
      clearTimeout(showTimeOut.value);
    }
  },
  { immediate: typeof window !== "undefined" },
);

onBeforeUnmount(() => {
  clearTimeout(showTimeOut.value);
});
</script>

<style lang="scss" scoped>
.loading {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background-color: var(--main-card-background);
  z-index: 9999;
  overflow: hidden;
  will-change: opacity;

  .loading-title {
    position: relative;
    padding: 0.45rem 1rem 0.75rem;
    color: var(--main-font-color);
    // 跟随站点默认字体（Lexend + 系统字体回退）
    font-family: var(--main-font-family);
    font-size: clamp(1.55rem, 3.8vw, 2.3rem);
    font-weight: 700;
    letter-spacing: 0.08em;
    line-height: 1.4;
    white-space: nowrap;

    &::after {
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      width: 3.2rem;
      height: 2px;
      margin: auto;
      border-radius: 999px;
      background: var(--main-color);
      content: "";
      opacity: 0.75;
    }
  }

  .tip {
    position: absolute;
    bottom: 2rem;
    font-size: 14px;
    opacity: 0;
    transition: opacity 0.3s;

    &.show {
      opacity: 0.6;
    }
  }
}

</style>
