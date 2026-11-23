<template>
  <div class="home-page">
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="container">
        <div class="nav-content">
          <div class="nav-brand">
            <img
              src="/icons/xiaoyugan.png"
              alt="战魂小助手"
              class="brand-logo"
            />
            <span class="brand-text">战魂小助手</span>
          </div>

          <div class="mobile-menu-button">
            <n-button text @click="isMobileMenuOpen = true">
              <n-icon>
                <Menu />
              </n-icon>
            </n-button>
          </div>

          <div class="nav-actions">
            <template v-if="!authStore.isAuthenticated">
              <n-button
                text
                type="primary"
                size="large"
                class="home-text-button"
                @click="router.push('/login')"
              >
                登录
              </n-button>
              <n-button
                type="primary"
                size="large"
                @click="router.push('/register')"
              >
                注册
              </n-button>
            </template>
            <template v-else>
              <n-button
                type="primary"
                size="large"
                @click="router.push('/admin/dashboard')"
              >
                进入控制台
              </n-button>
            </template>
          </div>
        </div>
      </div>
    </nav>

    <n-drawer
      v-model:show="isMobileMenuOpen"
      placement="left"
      style="width: 260px"
    >
      <div class="drawer-menu">
        <router-link
          to="/"
          class="drawer-item"
          @click="isMobileMenuOpen = false"
        >
          <n-icon>
            <Ribbon />
          </n-icon>
          <span>首页</span>
        </router-link>
        <router-link
          to="/admin/dashboard"
          class="drawer-item"
          @click="isMobileMenuOpen = false"
        >
          <n-icon>
            <Settings />
          </n-icon>
          <span>控制台</span>
        </router-link>
        <router-link
          to="/admin/game-features"
          class="drawer-item"
          @click="isMobileMenuOpen = false"
        >
          <n-icon>
            <Cube />
          </n-icon>
          <span>游戏功能</span>
        </router-link>
        <router-link
          to="/tokens"
          class="drawer-item"
          @click="isMobileMenuOpen = false"
        >
          <n-icon>
            <PersonCircle />
          </n-icon>
          <span>Token管理</span>
        </router-link>
        <router-link
          to="/changelog"
          class="drawer-item"
          @click="isMobileMenuOpen = false"
        >
          <n-icon>
            <Ribbon />
          </n-icon>
          <span>更新日志</span>
        </router-link>
        <div class="drawer-actions">
          <n-button
            type="primary"
            block
            @click="
              router.push('/login');
              isMobileMenuOpen = false;
            "
            >登录</n-button
          >
          <n-button
            type="primary"
            block
            @click="
              router.push('/register');
              isMobileMenuOpen = false;
            "
            >注册</n-button
          >
        </div>
      </div>
    </n-drawer>

    <!-- 主要内容 -->
    <main class="main-content">
      <!-- 英雄区域 -->
      <section class="hero-section">
        <div class="container">
          <div class="hero-content">
            <div class="hero-text">
              <h1 class="hero-title">战魂小助手 ✦</h1>
              <p class="hero-subtitle">
                咸鱼之王俱乐部 · 多窗口游戏与 Token 管理，一起轻松开工～
              </p>
              <div class="hero-actions">
                <n-button
                  type="primary"
                  size="large"
                  class="hero-button"
                  @click="
                    router.push(
                      authStore.isAuthenticated
                        ? '/admin/dashboard'
                        : '/register',
                    )
                  "
                >
                  {{ authStore.isAuthenticated ? "进入控制台" : "立即开工" }} ✨
                </n-button>
                <n-button
                  text
                  type="primary"
                  size="large"
                  class="hero-button home-text-button"
                  @click="scrollToFeatures"
                >
                  了解更多
                </n-button>
              </div>
            </div>

            <div class="hero-visual">
              <div class="feature-cards">
                <div
                  v-for="card in featureCards"
                  :key="card.id"
                  class="feature-card"
                >
                  <div class="card-icon">
                    <component :is="card.icon" />
                  </div>
                  <div class="card-content">
                    <h3>{{ card.title }}</h3>
                    <p>{{ card.description }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 功能特性 -->
      <section ref="featuresSection" class="features-section">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">能帮你做什么 ✨</h2>
            <p class="section-subtitle">
              多窗口、脚本、Token，一站式打理俱乐部日常
            </p>
          </div>

          <div class="features-grid">
            <div
              v-for="feature in features"
              :key="feature.id"
              class="feature-item"
            >
              <div class="feature-icon">
                <component :is="feature.icon" />
              </div>
              <h3 class="feature-title">
                {{ feature.title }}
              </h3>
              <p class="feature-description">
                {{ feature.description }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- 统计数据 -->
      <section class="stats-section">
        <div class="container">
          <div class="stats-grid">
            <div v-for="stat in stats" :key="stat.id" class="stat-item">
              <div class="stat-number">
                {{ stat.number }}
              </div>
              <div class="stat-label">
                {{ stat.label }}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- 页脚 -->
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <img
              src="/icons/xiaoyugan.png"
              alt="战魂小助手"
              class="footer-logo"
            />
            <span class="footer-text">战魂小助手</span>
          </div>
          <div class="footer-links">
            <router-link to="/changelog" class="footer-link">
              更新日志
            </router-link>
            <router-link to="/admin/about" class="footer-link">
              关于
            </router-link>
            <span class="footer-link footer-contact"> 💬 有问题联系小雪 </span>
          </div>
        </div>
        <div class="footer-bottom">
          <p>
            &copy; 2026 战魂小助手 · 基于 {{ ORIGINAL_PROJECT.name }} 二次开发 ·
            {{ ORIGINAL_PROJECT.license }}
          </p>
          <p class="footer-contact-detail">
            {{ CONTACT_XIAOXUE_LABEL }}：{{ CONTACT_XIAOXUE }}
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { Cube, Menu, PersonCircle, Ribbon, Settings } from "@vicons/ionicons5";
import { markRaw, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { CONTACT_XIAOXUE, CONTACT_XIAOXUE_LABEL } from "@/constants/contact";
import { ORIGINAL_PROJECT } from "@/constants/release";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const authStore = useAuthStore();
const featuresSection = ref(null);
const isMobileMenuOpen = ref(false);

// 功能卡片数据
const featureCards = ref([
  {
    id: 1,
    icon: markRaw(PersonCircle),
    title: "角色管理",
    description: "统一管理游戏角色",
  },
  {
    id: 2,
    icon: markRaw(Cube),
    title: "任务系统",
    description: "自动化日常任务",
  },
  {
    id: 3,
    icon: markRaw(Ribbon),
    title: "数据统计",
    description: "全面的数据分析",
  },
]);

// 功能特性数据
const features = ref([
  {
    id: 1,
    icon: markRaw(PersonCircle),
    title: "角色管理",
    description: "轻松管理多个游戏角色，统一查看角色信息、等级进度和装备状态",
  },
  {
    id: 2,
    icon: markRaw(Cube),
    title: "任务自动化",
    description: "智能日常任务系统，自动完成重复性任务，节省您的宝贵时间",
  },
  {
    id: 3,
    icon: markRaw(Ribbon),
    title: "数据分析",
    description: "详细的数据统计和分析报告，帮助您更好地了解游戏进度",
  },
  {
    id: 4,
    icon: markRaw(Settings),
    title: "个性化设置",
    description: "灵活的配置选项，根据您的需求定制最适合的管理方案",
  },
]);

// 统计数据
const stats = ref([
  { id: 1, number: "多开", label: "窗口并排游戏" },
  { id: 2, number: "本地", label: "Token 存储" },
  { id: 3, number: "双主题", label: "深浅随心切换" },
  { id: 4, number: "v0.2", label: "当前版本" },
]);

// 滚动到功能区域
const scrollToFeatures = () => {
  if (featuresSection.value) {
    featuresSection.value.scrollIntoView({
      behavior: "smooth",
    });
  }
};

onMounted(() => {
  // 初始化认证状态
  authStore.initAuth();
});
</script>

<style scoped lang="scss">
.home-page {
  min-height: 100dvh;
  background:
    radial-gradient(
      circle at 12% 12%,
      rgba(255, 143, 177, 0.12),
      transparent 34%
    ),
    radial-gradient(
      circle at 88% 8%,
      rgba(199, 184, 234, 0.12),
      transparent 30%
    ),
    var(--bg-primary);
  color: var(--text-primary);
  position: relative;
  overflow-x: hidden;
  padding-bottom: calc(var(--spacing-md) + env(safe-area-inset-bottom));
}

.drawer-menu {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding: var(--spacing-md);
}

.drawer-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--border-radius-medium);
  color: var(--text-secondary);
  color: color-mix(in srgb, var(--text-secondary) 55%, var(--text-primary));
  text-decoration: none;
}

.drawer-item.router-link-active {
  background: var(--primary-color-light);
  color: var(--primary-color);
}

.drawer-actions {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin-top: var(--spacing-md);
}

// 导航栏
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-fixed);
  padding: var(--spacing-md) 0;
  background: var(--nav-bg);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border-light);
  box-shadow: var(--clay-shadow-sm);
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.mobile-menu-button {
  display: none;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.brand-logo {
  width: 32px;
  height: 32px;
  border-radius: var(--border-radius-small);
}

.brand-text {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  color: var(--text-primary);
}

.nav-actions {
  display: flex;
  gap: var(--spacing-sm);

  // 文字按钮避免粉色在奶油底上过淡
  :deep(.n-button--text-type) {
    --n-text-color: var(--text-primary);
    color: var(--text-primary);

    .n-button__content {
      color: var(--text-primary) !important;
    }

    &:hover,
    &:hover .n-button__content {
      color: var(--primary-color-hover) !important;
    }
  }
}

// 主要内容
.main-content {
  padding-top: 80px;
}

// 英雄区域
.hero-section {
  padding: var(--spacing-2xl) 0;
  min-height: 80vh;
  display: flex;
  align-items: center;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-2xl);
  align-items: center;
}

.hero-text {
  color: var(--text-primary);
}

.hero-title {
  font-size: 3.5rem;
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  margin-bottom: var(--spacing-md);
  // 回退色：渐变的 background-clip 失效时仍是可读的正文色
  color: var(--text-primary);
  // 奶油底上用偏深的粉→紫渐变；深色主题下 text-primary 变浅，渐变自动提亮
  background-image: linear-gradient(
    135deg,
    var(--primary-color-hover),
    var(--secondary-color)
  );
  background-image: linear-gradient(
    135deg,
    color-mix(in srgb, var(--primary-color) 40%, var(--text-primary)),
    color-mix(in srgb, var(--secondary-color) 35%, var(--text-primary))
  );
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-subtitle {
  font-size: var(--font-size-xl);
  color: var(--text-secondary);
  color: color-mix(in srgb, var(--text-secondary) 60%, var(--text-primary));
  margin-bottom: var(--spacing-xl);
  line-height: var(--line-height-relaxed);
}

.hero-actions {
  display: flex;
  gap: var(--spacing-md);

  // 次要文字按钮：避免浅粉字落在奶油底上
  :deep(.n-button--text-type) {
    --n-text-color: var(--text-primary);
    color: var(--text-primary);

    .n-button__content {
      color: var(--text-primary) !important;
    }

    &:hover,
    &:hover .n-button__content {
      color: var(--primary-color-hover) !important;
    }
  }
}

.hero-button {
  padding: var(--spacing-md) var(--spacing-xl);
  font-size: var(--font-size-lg);
}

:deep(.home-text-button .n-button__content) {
  color: var(--text-primary) !important;
}

:deep(.home-text-button:hover .n-button__content) {
  color: var(--primary-color-hover) !important;
}

// 功能卡片
.feature-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-md);
}

.feature-card {
  background: var(--bg-secondary);
  backdrop-filter: blur(10px);
  border: 1px solid var(--border-light);
  border-radius: var(--border-radius-large);
  box-shadow: var(--clay-shadow-sm);
  padding: var(--spacing-lg);
  transition: all var(--transition-normal);

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--clay-shadow-hover);
  }
}

.card-icon {
  width: 48px;
  height: 48px;
  color: var(--primary-color);
  margin-bottom: var(--spacing-md);

  :deep(svg) {
    width: 100%;
    height: 100%;
  }
}

.card-content h3 {
  color: var(--text-primary);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--spacing-sm);
}

.card-content p {
  color: var(--text-secondary);
  color: color-mix(in srgb, var(--text-secondary) 60%, var(--text-primary));
  font-size: var(--font-size-sm);
  line-height: var(--line-height-relaxed);
}

// 功能特性区域
.features-section {
  padding: var(--spacing-2xl) 0;
  background: var(--bg-primary);
}

.section-header {
  text-align: center;
  margin-bottom: var(--spacing-2xl);
}

.section-title {
  font-size: var(--font-size-3xl);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
}

.section-subtitle {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
  color: color-mix(in srgb, var(--text-secondary) 60%, var(--text-primary));
  max-width: 600px;
  margin: 0 auto;
  line-height: var(--line-height-relaxed);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-xl);
}

.feature-item {
  text-align: center;
  padding: var(--spacing-xl);
  background: var(--bg-secondary);
  border: 1px solid var(--border-light);
  border-radius: var(--border-radius-large);
  box-shadow: var(--clay-shadow-sm);
  transition: all var(--transition-normal);

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--clay-shadow-hover);
  }
}

.feature-icon {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--spacing-lg);
  color: var(--primary-color);

  :deep(svg) {
    width: 100%;
    height: 100%;
  }
}

.feature-title {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-semibold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-md);
}

.feature-description {
  color: var(--text-secondary);
  color: color-mix(in srgb, var(--text-secondary) 60%, var(--text-primary));
  line-height: var(--line-height-relaxed);
}

// 统计区域
.stats-section {
  padding: var(--spacing-2xl) 0;
  // 浅色为柔粉带，深色为深梅带（--primary-color-light 已按主题反相）
  background: var(--primary-color-light);
  border-top: 1px solid var(--border-light);
  border-bottom: 1px solid var(--border-light);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-xl);
}

.stat-item {
  text-align: center;
  color: var(--text-primary);
}

.stat-number {
  font-size: 3rem;
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--spacing-sm);
  color: var(--primary-color-hover);
  color: color-mix(in srgb, var(--primary-color) 55%, var(--text-primary));
}

.stat-label {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
  color: color-mix(in srgb, var(--text-secondary) 60%, var(--text-primary));
}

// 页脚
.footer {
  background: var(--bg-secondary);
  color: var(--text-primary);
  border-top: 1px solid var(--border-light);
  padding: var(--spacing-xl) 0;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.footer-logo {
  width: 24px;
  height: 24px;
}

.footer-text {
  font-weight: var(--font-weight-medium);
}

.footer-links {
  display: flex;
  gap: var(--spacing-lg);
}

.footer-link {
  color: var(--text-secondary);
  color: color-mix(in srgb, var(--text-secondary) 60%, var(--text-primary));
  transition: color var(--transition-fast);

  &:hover {
    color: var(--primary-color-hover);
  }
}

.footer-bottom {
  text-align: center;
  padding-top: var(--spacing-lg);
  border-top: 1px solid var(--border-light);
  color: var(--text-secondary);
  color: color-mix(in srgb, var(--text-secondary) 60%, var(--text-primary));

  p {
    margin: 0;
  }
}

.footer-contact {
  cursor: default;
}

.footer-bottom .footer-contact-detail {
  margin-top: var(--spacing-xs);
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
  color: color-mix(in srgb, var(--text-tertiary) 55%, var(--text-primary));
}

// 响应式设计
@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .mobile-menu-button {
    display: inline-flex;
    margin-left: auto;
  }

  .nav-actions {
    display: none;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-actions {
    justify-content: center;
  }

  .footer-content {
    flex-direction: column;
    gap: var(--spacing-lg);
  }

  .nav-actions {
    flex-direction: column;
    gap: var(--spacing-xs);
  }

  .footer-links {
    flex-direction: column;
    gap: var(--spacing-md);
  }
}
</style>
