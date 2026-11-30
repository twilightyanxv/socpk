<script setup>
import { ref, computed, onMounted } from 'vue'
import RankingView from './components/RankingView.vue'

const TABS = [
  { id: 'eff-cpu1', tab: '日常能效', key: 'cpu1' },
  { id: 'eff-cpu', tab: '多任务能效', key: 'cpu' },
  { id: 'eff-gpu', tab: '游戏能效', key: 'gpu' },
]

const activeTab = ref(0)
const eff = ref(null)
const loading = ref(true)
const errorMsg = ref('')

const cfg = computed(() => TABS[activeTab.value])

const HIDDEN_GROUPS = ['华为']

const chart = computed(() => {
  const c = eff.value ? eff.value[cfg.value.key] : null
  if (!c) return null
  const rows = (c.rows || []).filter((r) => !HIDDEN_GROUPS.includes(r.group))
  return { ...c, rows }
})

onMounted(async () => {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}data/efficiency.json`)
    if (!res.ok) throw new Error(`efficiency.json: HTTP ${res.status}`)
    eff.value = await res.json()
  } catch (e) {
    errorMsg.value = String(e)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="app">
    <header class="top">
      <div class="brand">
        <span class="logo">SOC 能效榜</span>
        <span class="sub">谁更省电，一眼就知道</span>
      </div>
      <nav class="tabs">
        <button v-for="(c, i) in TABS" :key="c.id" :class="{ active: activeTab === i }" @click="activeTab = i">
          {{ c.tab }}
        </button>
      </nav>
    </header>

    <div v-if="loading" class="state">加载中…</div>
    <div v-else-if="errorMsg" class="state error">加载失败：{{ errorMsg }}</div>

    <main v-else class="body">
      <section class="main">
        <div class="meta">
          <!-- <h1>{{ chart.title }}</h1> -->
          <p class="subtitle">
            以「{{ chart.ref }}」为 100 分基准 · 功耗区间 {{ chart.bandLabel }}
            <!-- · 数据参考Geekbench + 极客湾<a class="link" href="https://www.socpk.com" target="_blank"
              rel="noopener noreferrer">socpk.com</a> -->
          </p>
        </div>

        <p class="tips">
          得分越高＝<span class="hl">日常使用下越省电、同时性能越强</span>。
          蓝色虚线是 <b>{{ chart.ref }}</b> 的 100 分基准线，越靠右越省电。
        </p>

        <RankingView :chart="chart" />

        <footer class="foot">
          本榜单数据参考Geekbench 与极客湾
          <a class="link" href="https://www.socpk.com" target="_blank" rel="noopener noreferrer">socpk.com</a>
          的公开实测结果整理，
          测试环境、散热与样本差异均会影响成绩，仅供横向对比参考，不构成购买建议；
          最终体验请以实际使用为准。
        </footer>
      </section>
    </main>
  </div>
</template>

<style scoped>
.app {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.top {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 10px 18px;
  border-bottom: 1px solid var(--line);
  background: var(--panel);
}

.brand {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.logo {
  font-weight: 800;
  letter-spacing: 1px;
  color: var(--accent);
  font-size: 17px;
}

.sub {
  color: var(--muted);
  font-size: 12px;
}

.tabs {
  display: flex;
  gap: 6px;
  margin-left: auto;
}

.tabs button {
  background: transparent;
  border: 1px solid transparent;
  color: var(--muted);
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  white-space: nowrap;
}

.tabs button:hover {
  color: var(--text);
}

.tabs button.active {
  color: var(--text);
  background: var(--panel-2);
  border-color: var(--line);
}

.state {
  padding: 40px;
  text-align: center;
  color: var(--muted);
}

.state.error {
  color: #ff6b6b;
}

.body {
  flex: 1;
  overflow-y: auto;
  display: block;
  min-height: 0;
}

.main {
  max-width: 1180px;
  margin: 0 auto;
  padding: 16px 18px 28px;
}

.meta h1 {
  margin: 0 0 4px;
  font-size: 18px;
}

.subtitle {
  margin: 0 0 10px;
  color: var(--muted);
  font-size: 12px;
}

.tips {
  margin: 0 0 12px;
  color: var(--muted);
  font-size: 11.5px;
  line-height: 1.7;
}

.tips b {
  color: var(--text);
}

.hl {
  color: var(--accent);
  border-bottom: 1px solid rgba(59, 161, 255, 0.55);
}

.link {
  color: var(--accent);
  text-decoration: none;
  border-bottom: 1px solid rgba(59, 161, 255, 0.55);
}

.link:hover {
  border-bottom-color: var(--accent);
}

.foot {
  margin-top: 12px;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.7;
  border-top: 1px solid var(--line);
  padding-top: 10px;
}

code {
  background: var(--panel-2);
  padding: 1px 5px;
  border-radius: 4px;
}

@media (max-width: 720px) {
  .top {
    flex-wrap: wrap;
    gap: 8px;
  }

  .tabs {
    margin-left: 0;
    width: 100%;
  }

  .tabs button {
    flex: 1;
  }

  .main {
    padding: 12px 10px 24px;
  }
}
</style>
