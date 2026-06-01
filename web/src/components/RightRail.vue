<template>
  <aside class="right-rail">
    <section class="panel rail-card" :style="chapterStyle">
      <p class="eyebrow">当前阶段</p>
      <h3>{{ currentChapter.title }}</h3>
      <p>{{ currentChapter.outcome }}</p>
      <div class="mini-progress">
        <span :style="{ width: currentChapter.progress + '%' }"></span>
      </div>
      <small>章节进度 {{ currentChapter.progress }}%</small>
    </section>

    <section class="panel rail-card">
      <p class="eyebrow">今日练习</p>
      <h3>先完成这 3 步</h3>
      <div class="mini-list">
        <article class="mini-list__item" v-for="item in todayPlan" :key="item.title">
          <strong>{{ item.title }}</strong>
          <p>{{ item.detail }}</p>
        </article>
      </div>
    </section>

    <section class="panel rail-card">
      <p class="eyebrow">本节材料</p>
      <h3>图卡与资源</h3>
      <div class="tag-row">
        <span class="tag" v-for="item in quickResources" :key="item">{{ item }}</span>
      </div>
    </section>

    <section class="panel rail-card rail-card--coach">
      <p class="eyebrow">教师批注</p>
      <h3>这节课真正该盯住什么</h3>
      <p>{{ currentLesson.coach }}</p>
    </section>
  </aside>
</template>

<script>
export default {
  name: "RightRail",
  props: {
    currentChapter: {
      type: Object,
      required: true
    },
    currentLesson: {
      type: Object,
      required: true
    },
    todayPlan: {
      type: Array,
      required: true
    },
    quickResources: {
      type: Array,
      required: true
    }
  },
  computed: {
    chapterStyle() {
      return {
        "--chapter-accent": this.currentChapter.accent
      };
    }
  }
};
</script>
