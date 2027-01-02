<!-- 文章页面 -->
<template>
  <div v-if="postMetaData" class="post">
    <div class="post-meta">
      <div class="meta">
        <div class="categories">
          <a
            v-for="(item, index) in postMetaData.categories"
            :key="index"
            :href="`/pages/categories/${item}`"
            class="cat-item"
          >
            <i class="iconfont icon-folder" />
            <span class="name">{{ item }}</span>
          </a>
        </div>
        <div class="tags">
          <a
            v-for="(item, index) in postMetaData.tags"
            :key="index"
            :href="`/pages/tags/${item}`"
            class="tag-item"
          >
            <i class="iconfont icon-hashtag" />
            <span class="name">{{ item }}</span>
          </a>
        </div>
      </div>
      <h1 class="title">
        {{ postMetaData.title || "未命名文章" }}
      </h1>
      <div class="other-meta">
        <span class="meta date">
          <i class="iconfont icon-date" />
          {{ formatTimestamp(postMetaData.date) }}
        </span>
        <span class="update meta">
          <i class="iconfont icon-time" />
          {{ formatTimestamp(page?.lastUpdated || postMetaData.lastModified) }}
        </span>
        <!-- 热度 -->
        <span class="hot meta">
          <i class="iconfont icon-fire" />
          <span id="twikoo_visitors" class="artalk-pv-count">-</span>
        </span>
        <span class="word meta">
          <i class="iconfont icon-article" />
          {{ postMetaData.words || 0 }} 字
        </span>
        <!-- 评论数 -->
        <!-- <span class="chat meta hover" @click="commentRef?.scrollToComments">
          <i class="iconfont icon-chat" />
          <span id="twikoo_comments" class="artalk-comment-count">0</span>
        </span> -->
      </div>
    </div>
    <!-- 密码保护 - 全屏显示 -->
    <div v-if="hasPassword && !isUnlocked" class="password-protect-wrapper">
      <PasswordProtect
        :password="frontmatter.password"
        :postId="postId"
        @unlocked="handleUnlocked"
      />
    </div>
    <!-- 文章正文内容 -->
    <div v-else class="post-content">
      <article class="post-article s-card">
        <!-- 过期提醒 -->
        <div class="expired s-card" v-if="postMetaData?.expired >= 180">
          本文发表于 <strong>{{ postMetaData?.expired }}</strong> 天前，其中的信息可能已经事过境迁
        </div>
        <!-- AI 摘要 -->
        <ArticleGPT />
        <!-- 文章内容 -->
        <Content id="page-content" class="markdown-main-style" />
        <!-- 参考资料 -->
        <References />
        <!-- 版权 -->
        <Copyright v-if="frontmatter.copyright !== false" :postData="postMetaData" />
        <!-- 其他信息 -->
        <div class="other-meta">
          <div class="all-tags">
            <a
              v-for="(item, index) in postMetaData.tags"
              :key="index"
              :href="`/pages/tags/${item}`"
              class="tag-item"
            >
              <i class="iconfont icon-hashtag" />
              <span class="name">{{ item }}</span>
            </a>
          </div>
          <!--
          <a
            href="https://eqnxweimkr5.feishu.cn/share/base/form/shrcnCXCPmxCKKJYI3RKUfefJre"
            class="report"
            target="_blank"
          >
            <i class="iconfont icon-report" />
            反馈与投诉
          </a>
        -->
        </div>
        <RewardBtn />
        <!-- 下一篇 -->
        <NextPost />
        <!-- 相关文章 -->
        <RelatedPost />
        <!-- 评论 -->
        <Comments ref="commentRef" />
      </article>
      <Aside v-if="isDesktopAsideVisible" showToc />
    </div>
  </div>
</template>

<script setup>
import { formatTimestamp } from "@/utils/helper";
import { generateId } from "@/utils/commonTools";
import initFancybox from "@/utils/initFancybox";
import { ensureCodeFontLoaded } from "@/utils/fontLoader.mjs";
import { useDesktopAside } from "@/utils/useDesktopAside.mjs";
import PasswordProtect from "@/components/PasswordProtect.vue";

const { page, theme, frontmatter } = useData();
const { isDesktopAsideVisible } = useDesktopAside();

// 评论元素
const commentRef = ref(null);

// 文章 ID
const postId = computed(() => generateId(page.value.relativePath));

// 获取对应文章数据
const postMetaData = computed(() => {
  return theme.value.postData.find((item) => item.id === postId.value);
});

// 密码保护相关
const hasPassword = computed(() => !!frontmatter.value.password);
const isUnlocked = ref(false);

// 检查是否已解锁
const checkUnlocked = () => {
  if (typeof window === "undefined") return false;
  const unlockedPosts = JSON.parse(localStorage.getItem("unlockedPosts") || "{}");
  return unlockedPosts[postId.value] === true;
};

// 处理解锁事件
const handleUnlocked = () => {
  isUnlocked.value = true;
};

// 获取 Twikoo 访问量
const getTwikooVisitors = async () => {
  try {
    const { comment } = theme.value;
    if (!comment?.enable || comment?.type !== "twikoo") return;
    
    // 等待 Twikoo 加载并声明
    const twikooGlobal = await new Promise((resolve, reject) => {
      const checkTwikoo = () => {
        if (typeof window !== "undefined" && typeof window.twikoo !== "undefined") {
          resolve(window.twikoo);
        } else {
          setTimeout(checkTwikoo, 100);
        }
      };
      checkTwikoo();
      // 超时保护 10s
      setTimeout(() => reject(new Error("twikoo 加载超时")), 10000);
    });

    if (!twikooGlobal || typeof twikooGlobal.getCommentsCount !== "function") {
      console.warn("twikoo 未正确声明或方法不可用");
      return;
    }

    // 获取访问量
    twikooGlobal.getCommentsCount({
      envId: comment.twikoo.envId,
      urls: [window.location.pathname],
      includeReply: false,
    }).then((res) => {
      const count = res[0]?.count || 0;
      const visitorsEl = document.getElementById("twikoo_visitors");
      if (visitorsEl) {
        visitorsEl.textContent = count;
      }
    }).catch((err) => {
      console.error("获取访问量失败:", err);
    });
  } catch (error) {
    console.error("获取 Twikoo 访问量出错:", error);
  }
};

const loadCodeFontIfNeeded = async () => {
  await nextTick();
  if (document.querySelector('.markdown-main-style div[class*="language-"]')) {
    ensureCodeFontLoaded();
  }
};

onMounted(() => {
  loadCodeFontIfNeeded();
  initFancybox(theme.value);
  // 检查是否已解锁
  if (hasPassword.value && checkUnlocked()) {
    isUnlocked.value = true;
  }
  // 获取访问量
  getTwikooVisitors();
});
</script>

<style lang="scss" scoped>
@use "../style/post.scss";

.password-protect-wrapper {
  width: 100%;
  min-height: 50vh;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: fade-up 0.6s 0.3s backwards;
}

.post {
  width: 100%;
  display: flex;
  flex-direction: column;
  animation: fade-up 0.6s 0.1s backwards;
  .post-meta {
    padding: 2rem 0 3rem 18px;
    width: 100%;
    .meta {
      display: flex;
      flex-direction: row;
      align-items: center;
      .categories {
        margin-right: 12px;
        .cat-item {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 6px 12px;
          font-size: 14px;
          font-weight: bold;
          border-radius: 8px;
          background-color: var(--main-mask-Inverse-background);
          opacity: 0.8;
          .iconfont {
            margin-right: 6px;
          }
          &:hover {
            color: var(--main-color);
            background-color: var(--main-color-bg);
            .iconfont {
              color: var(--main-color);
            }
          }
        }
      }
      .tags {
        display: flex;
        flex-direction: row;
        align-items: center;
        .tag-item {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 6px 12px;
          font-size: 14px;
          font-weight: bold;
          border-radius: 8px;
          opacity: 0.8;
          .iconfont {
            margin-right: 4px;
            opacity: 0.6;
            font-weight: normal;
          }
          &:hover {
            color: var(--main-color);
            background-color: var(--main-color-bg);
            .iconfont {
              color: var(--main-color);
            }
          }
        }
      }
    }
    .title {
      font-size: 2.2rem;
      line-height: 1.2;
      color: var(--main-font-color);
      margin: 1.4rem 0;
    }
    .other-meta {
      display: flex;
      flex-direction: row;
      align-items: center;
      .meta {
        display: flex;
        flex-direction: row;
        align-items: center;
        padding: 6px 12px;
        font-size: 14px;
        border-radius: 8px;
        opacity: 0.8;
        .iconfont {
          margin-right: 6px;
          transition: color 0.3s;
        }
        &.date {
          padding-left: 0;
        }
        &.hot {
          .iconfont {
            font-size: 18px;
          }
        }
        &.hover {
          transition:
            color 0.3s,
            background-color 0.3s;
          cursor: pointer;
          &:hover {
            color: var(--main-color);
            background-color: var(--main-color-bg);
            .iconfont {
              color: var(--main-color);
            }
          }
        }
      }
    }
  }
  .post-content {
    width: 100%;
    display: flex;
    flex-direction: row;
    animation: fade-up 0.6s 0.3s backwards;
    .post-article {
      width: calc(100% - 300px);
      padding: 1rem 2.2rem 2.2rem 2.2rem;
      user-select: text;
      cursor: auto;
      &:hover {
        border-color: var(--main-card-border);
      }
      .expired {
        margin: 1.2rem 0 2rem 0;
        padding: 0.8rem 1.2rem;
        border-left: 6px solid var(--main-warning-color);
        border-radius: 6px 16px 16px 6px;
        user-select: none;
        strong {
          color: var(--main-warning-color);
        }
      }
      .other-meta {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        margin: 2rem 0;
        opacity: 0.8;
        .all-tags {
          display: flex;
          flex-direction: row;
          align-items: center;
          .tag-item {
            display: flex;
            flex-direction: row;
            align-items: center;
            padding: 6px 12px;
            font-size: 14px;
            font-weight: bold;
            border-radius: 8px;
            background-color: var(--main-card-border);
            margin-right: 12px;
            .iconfont {
              margin-right: 4px;
              opacity: 0.6;
              font-weight: normal;
            }
            &:hover {
              color: var(--main-color);
              background-color: var(--main-color-bg);
              .iconfont {
                color: var(--main-color);
              }
            }
          }
        }
        .report {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 6px 12px;
          font-size: 14px;
          font-weight: bold;
          border-radius: 8px;
          background-color: var(--main-card-border);
          .iconfont {
            margin-right: 6px;
          }
          &:hover {
            color: #efefef;
            background-color: var(--main-error-color);
            .iconfont {
              color: #efefef;
            }
          }
        }
      }
    }
    .main-aside {
      width: 300px;
      padding-left: 1rem;
    }
    @media (max-width: 1200px) {
      .post-article {
        width: 100%;
      }
      .main-aside {
        display: none;
      }
    }
  }
  @media (max-width: 768px) {
    .post-meta {
      padding: 4rem 1.5rem;
      .meta {
        justify-content: center;
        .categories {
          margin-right: 0;
        }
        .tags {
          display: none;
        }
      }
      .title {
        font-size: 1.6rem;
        text-align: center;
        line-height: 40px;
      }
      .other-meta {
        justify-content: center;
      }
    }
    .post-content {
      .post-article {
        border: none;
        padding: 20px 30px;
        .other-meta {
          margin: 1rem 0 2rem 0;
          flex-direction: column;
          .all-tags {
            flex-wrap: wrap;
            .tag-item {
              margin-top: 12px;
            }
          }
          .report {
            margin-top: 20px;
          }
        }
      }
    }
  }
}
</style>
