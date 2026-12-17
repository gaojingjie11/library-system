<template>
  <div class="guide-shell page-shell">
    <div class="page-heading guide-heading">
      <div>
        <h2>项目与学习指南</h2>
        <p>一图看懂「实验室图书馆」的系统框架、技术栈作用，以及前端 / 后端两个学习方向</p>
      </div>
    </div>

    <!-- 一、基础系统框架图 -->
    <section class="guide-section">
      <div class="section-title">
        <span class="title-dot"></span>
        <h3>基础项目框架</h3>
        <span class="title-sub">最基础版本只需在本地跑通这三层</span>
      </div>

      <div class="diagram-row">
        <template v-for="(layer, idx) in systemLayers" :key="layer.step">
          <div class="diagram-node">
            <div class="node-head">
              <span class="node-step">{{ layer.step }}</span>
              <h4>{{ layer.title }}</h4>
            </div>
            <div class="node-tech">{{ layer.tech }}</div>
            <p class="node-desc">{{ layer.desc }}</p>
          </div>
          <div v-if="idx < systemLayers.length - 1" class="diagram-arrow" aria-hidden="true">
            <el-icon><ArrowRight /></el-icon>
          </div>
        </template>
      </div>

      <div class="upgrade-note">
        <span class="upgrade-badge">{{ deployUpgradeNote.badge }}</span>
        <span>{{ deployUpgradeNote.text }}</span>
      </div>
    </section>

    <!-- 二、学习路径与方向（仿照系统框架图） -->
    <section class="guide-section">
      <div class="section-title">
        <span class="title-dot"></span>
        <h3>学习路径与方向</h3>
        <span class="title-sub">先掌握基础完成本项目，再按兴趣选择前端或后端进阶</span>
      </div>

      <!-- 共同起步节点 -->
      <div class="foundation-bar">
        <div class="foundation-top">
          <span class="foundation-badge">{{ learningFoundation.label }}</span>
          <div class="foundation-chips">
            <span v-for="item in learningFoundation.items" :key="item" class="foundation-chip">{{ item }}</span>
          </div>
        </div>
        <p class="foundation-tip">{{ learningFoundation.tip }}</p>
      </div>

      <div class="fork-connector" aria-hidden="true">
        <span class="fork-stem"></span>
        <span class="fork-label">本地基础项目跑通后，按方向选择拓展</span>
        <span class="fork-stem"></span>
      </div>

      <!-- 两条并列流程图 -->
      <div class="path-list">
        <div
          v-for="path in learningPaths"
          :key="path.id"
          class="path-lane"
          :class="`lane-${path.id}`"
        >
          <div class="lane-header">
            <span class="lane-badge">{{ path.badge }}</span>
            <span class="lane-sub">{{ path.subtitle }}</span>
          </div>

          <div class="lane-flow">
            <template v-for="(node, idx) in path.steps" :key="node.stage">
              <div class="lane-node">
                <div class="lane-stage">{{ node.stage }}</div>
                <div class="lane-techs">
                  <span v-for="tech in node.techs" :key="tech" class="tech-pill">{{ tech }}</span>
                </div>
                <p class="node-desc">{{ node.desc }}</p>
              </div>
              <div v-if="idx < path.steps.length - 1" class="diagram-arrow" aria-hidden="true">
                <el-icon><ArrowRight /></el-icon>
              </div>
            </template>
          </div>
        </div>
      </div>
    </section>

    <!-- 三、技术栈作用速览 -->
    <section class="guide-section">
      <div class="section-title">
        <span class="title-dot"></span>
        <h3>各技术栈的作用</h3>
        <span class="title-sub">前后端职责清晰分开，按需学习</span>
      </div>

      <div class="stack-columns">
        <div
          v-for="group in stackGroups"
          :key="group.id"
          class="stack-column"
          :class="`col-${group.id}`"
        >
          <div class="col-header">
            <h4>{{ group.title }}</h4>
            <p>{{ group.desc }}</p>
          </div>

          <ul class="stack-list">
            <li v-for="item in group.items" :key="item.name" class="stack-row">
              <div class="row-top">
                <strong>{{ item.name }}</strong>
                <span class="row-tag" :class="{ adv: item.tag.includes('拓展') }">{{ item.tag }}</span>
              </div>
              <p>{{ item.role }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import {
  systemLayers,
  deployUpgradeNote,
  learningFoundation,
  learningPaths,
  stackGroups,
} from '../data/projectGuide';
</script>

<style lang="less" scoped>
.guide-shell {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.guide-heading {
  margin-bottom: 0;
  padding-bottom: 18px;
  border-bottom: 1px solid #edf1f6;
}

.guide-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.section-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;

  h3 {
    margin: 0;
    font-size: 17px;
    font-weight: 600;
    color: #1f2d3d;
  }
}

.title-dot {
  width: 4px;
  height: 16px;
  border-radius: 999px;
  background: #426fe8;
}

.title-sub {
  font-size: 13px;
  color: #8b99ac;
}

/* 系统框架横向图 */
.diagram-row {
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr;
  gap: 10px;
  align-items: stretch;
}

.upgrade-note {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 9px;
  background: #f5f9f7;
  border: 1px dashed #cde5d8;
  font-size: 12.5px;
  line-height: 1.55;
  color: #4f665b;
}

.upgrade-badge {
  flex-shrink: 0;
  padding: 2px 8px;
  border-radius: 5px;
  background: #e6f7ef;
  color: #167a50;
  font-size: 11.5px;
  font-weight: 600;
}

.diagram-node {
  padding: 16px;
  border-radius: 12px;
  background: #f8fafd;
  border: 1px solid #e4ecf6;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.node-head {
  display: flex;
  align-items: center;
  gap: 8px;

  h4 {
    margin: 0;
    font-size: 15px;
    color: #1f2d3d;
  }
}

.node-step {
  flex-shrink: 0;
  padding: 2px 7px;
  border-radius: 5px;
  background: #426fe8;
  color: #fff;
  font-size: 11px;
  font-weight: 600;
}

.node-tech {
  font-size: 12.5px;
  font-weight: 600;
  color: #365fd6;
}

.node-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.6;
  color: #607086;
}

.diagram-arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #9baac0;
  font-size: 17px;
}

/* 学习路径分叉图 */
.foundation-bar {
  padding: 15px 18px;
  border-radius: 12px;
  background: #f4f7fc;
  border: 1px solid #e0e8f5;
}

.foundation-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.foundation-badge {
  padding: 4px 10px;
  border-radius: 6px;
  background: #182537;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
}

.foundation-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.foundation-chip {
  padding: 4px 10px;
  border-radius: 6px;
  background: #fff;
  border: 1px solid #dce5f2;
  font-size: 12.5px;
  font-weight: 500;
  color: #2c3e58;
}

.foundation-tip {
  margin: 8px 0 0;
  font-size: 12.5px;
  color: #65768e;
}

.fork-connector {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 2px 0;
}

.fork-stem {
  flex: 1;
  max-width: 140px;
  height: 1px;
  background: #dce5f2;
}

.fork-label {
  font-size: 12px;
  color: #7d8da3;
}

.path-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.path-lane {
  padding: 18px;
  border-radius: 12px;
  border: 1px solid #e4ecf6;
  background: #fafcff;
  display: flex;
  flex-direction: column;
  gap: 14px;

  &.lane-frontend {
    border-left: 4px solid #426fe8;
  }

  &.lane-backend {
    border-left: 4px solid #1e9c68;
  }
}

.lane-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.lane-badge {
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 600;
  background: #eaf1ff;
  color: #3560d8;

  .lane-backend & {
    background: #e6f7ef;
    color: #167a50;
  }
}

.lane-sub {
  font-size: 13px;
  color: #66778e;
}

.lane-flow {
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr;
  gap: 10px;
  align-items: stretch;
}

.lane-node {
  padding: 14px 16px;
  border-radius: 10px;
  background: #fff;
  border: 1px solid #e6edf6;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.lane-stage {
  font-size: 13px;
  font-weight: 600;
  color: #1f2d3d;
}

.lane-techs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tech-pill {
  padding: 3px 8px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 500;
  background: #eef3ff;
  color: #3560d8;

  .lane-backend & {
    background: #e9f8f0;
    color: #167a50;
  }
}

/* 技术栈双栏说明 */
.stack-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.stack-column {
  padding: 18px 20px;
  border-radius: 12px;
  background: #fafcff;
  border: 1px solid #e5ecf6;
}

.col-header {
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid #ebf0f6;

  h4 {
    margin: 0;
    font-size: 15.5px;
    color: #1f2d3d;
  }

  p {
    margin: 4px 0 0;
    font-size: 12.5px;
    color: #7c8ca1;
  }
}

.stack-list {
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.stack-row {
  padding: 10px 0;
  border-bottom: 1px dashed #e6edf5;

  &:last-child {
    padding-bottom: 0;
    border-bottom: 0;
  }

  p {
    margin: 4px 0 0;
    font-size: 12.5px;
    line-height: 1.55;
    color: #5e6f85;
  }
}

.row-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  strong {
    font-size: 13.5px;
    color: #1f2d3d;
  }
}

.row-tag {
  padding: 2px 8px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 500;
  background: #eef3fa;
  color: #5b6d86;

  &.adv {
    background: #eaf1ff;
    color: #3660d6;

    .col-backend & {
      background: #e7f7ef;
      color: #187a52;
    }
  }
}

@media (max-width: 1024px) {
  .diagram-row,
  .lane-flow {
    grid-template-columns: 1fr;
  }

  .diagram-arrow {
    transform: rotate(90deg);
    padding: 2px 0;
  }

  .stack-columns {
    grid-template-columns: 1fr;
  }
}
</style>
