<template>
  <main id="mainContent" class="main-column">
    <section class="lesson-hero panel" :style="chapterStyle">
      <div class="lesson-hero__copy">
        <p class="eyebrow">第 {{ currentChapter.id }} 章 · {{ currentChapter.title }}</p>
        <h2>{{ currentLesson.id }} {{ currentLesson.title }}</h2>
        <p class="lesson-hero__summary">{{ currentLesson.summary }}</p>
        <p class="lesson-hero__hook">{{ currentLesson.hook }}</p>
        <p
          v-if="lessonStatus"
          class="lesson-inline-status"
          :class="{ 'is-error': lessonStatusError }"
        >
          {{ lessonStatus }}
        </p>
        <div class="chip-row">
          <span class="chip chip--accent">{{ currentLesson.type }}</span>
          <span class="chip">{{ currentLesson.duration }}</span>
          <span class="chip">{{ currentLesson.level }}</span>
          <span class="chip">{{ currentLesson.bpm }}</span>
        </div>
      </div>

      <div class="lesson-hero__meta">
        <div class="hero-meter">
          <div class="hero-meter__ring" :style="{ '--progress': currentChapter.progress + '%' }">
            <strong>{{ currentChapter.progress }}%</strong>
          </div>
          <div>
            <h3>{{ currentChapter.outcome }}</h3>
            <p>当前阶段重点：{{ currentChapter.description }}</p>
          </div>
        </div>
        <div class="tag-row">
          <span class="tag" v-for="tag in currentLesson.tags" :key="tag">{{ tag }}</span>
        </div>
      </div>
    </section>

    <section class="panel visual-stage">
      <div class="section-head">
        <div>
          <p class="eyebrow">图文示意</p>
          <h2>把抽象动作和概念看成具体画面</h2>
        </div>
      </div>
      <div class="visual-stage__grid">
        <div class="visual-stage__canvas" v-html="illustration"></div>
        <div class="visual-stage__notes">
          <article class="visual-note" v-for="item in currentLesson.visualNotes" :key="item.title">
            <strong>{{ item.title }}</strong>
            <p>{{ item.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <div class="content-grid">
      <section class="panel content-card">
        <div class="section-head">
          <div>
            <p class="eyebrow">学习目标</p>
            <h2>这一课学完应该会什么</h2>
          </div>
        </div>
        <div class="goal-list">
          <article class="goal-item" v-for="(goal, index) in currentLesson.goals" :key="goal">
            <span>{{ index + 1 }}</span>
            <p>{{ goal }}</p>
          </article>
        </div>
      </section>

      <section class="panel content-card">
        <div class="section-head">
          <div>
            <p class="eyebrow">知识拆解</p>
            <h2>本节关键知识点</h2>
          </div>
        </div>
        <div class="concept-grid">
          <article class="concept-card" v-for="concept in currentLesson.concepts" :key="concept.title">
            <strong>{{ concept.title }}</strong>
            <p>{{ concept.body }}</p>
          </article>
        </div>
      </section>
    </div>

    <section class="panel content-card">
      <div class="section-head">
        <div>
          <p class="eyebrow">练习步骤</p>
          <h2>按顺序练，避免无效重复</h2>
        </div>
      </div>
      <div class="practice-timeline">
        <article class="practice-step" v-for="step in currentLesson.practice" :key="step.title">
          <span class="practice-step__time">{{ step.time }}</span>
          <div class="practice-step__copy">
            <strong>{{ step.title }}</strong>
            <p>{{ step.detail }}</p>
          </div>
        </article>
      </div>
    </section>

    <div class="content-grid">
      <section class="panel content-card">
        <div class="section-head">
          <div>
            <p class="eyebrow">常见错误</p>
            <h2>这节课最容易踩的坑</h2>
          </div>
        </div>
        <div class="mistake-list">
          <article class="mistake-item" v-for="item in currentLesson.mistakes" :key="item">
            <strong>注意</strong>
            <p>{{ item }}</p>
          </article>
        </div>
      </section>

      <section class="panel content-card">
        <div class="section-head">
          <div>
            <p class="eyebrow">练习任务</p>
            <h2>检验是否真正掌握</h2>
          </div>
        </div>
        <div class="assignment-card">
          <div class="assignment-card__block">
            <span>Checkpoint</span>
            <p>{{ currentLesson.checkpoint }}</p>
          </div>
          <div class="assignment-card__block">
            <span>作业任务</span>
            <p>{{ currentLesson.assignment }}</p>
          </div>
        </div>
      </section>
    </div>

    <section class="panel content-card">
      <div class="section-head">
        <div>
          <p class="eyebrow">全课程总览</p>
          <h2>20 节课程一屏速览</h2>
        </div>
      </div>
      <div class="lesson-atlas">
        <button
          v-for="lesson in flatLessons"
          :key="lesson.id"
          class="atlas-card"
          :class="{ 'is-active': lesson.id === currentLesson.id }"
          type="button"
          :style="{ '--atlas-accent': lesson.accent }"
          @click="$emit('select-lesson', lesson.id)"
        >
          <span>{{ lesson.id }}</span>
          <strong>{{ lesson.title }}</strong>
          <p>{{ lesson.summary }}</p>
        </button>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  name: "LessonContent",
  props: {
    currentChapter: {
      type: Object,
      required: true
    },
    currentLesson: {
      type: Object,
      required: true
    },
    illustration: {
      type: String,
      required: true
    },
    flatLessons: {
      type: Array,
      required: true
    },
    lessonStatus: {
      type: String,
      default: ""
    },
    lessonStatusError: {
      type: Boolean,
      default: false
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
