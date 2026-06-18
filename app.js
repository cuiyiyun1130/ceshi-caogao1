let currentQuestionIndex = 0;
let scores = { F: 0, C: 0, R: 0, G: 0, E: 0, S: 0, M: 0, P: 0 };
let answers = {};

function init() {
  renderStartScreen();
}

function renderStartScreen() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="container start-screen">
      <h1>✨ 第二人生</h1>
      <p class="subtitle">人生重启测试</p>
      <p class="description">
        70道深度灵魂拷问，探索你的人生原型。<br/>
        重新定义你的人生优先级。
      </p>
      <button class="start-btn" onclick="startTest()">
        开始测试
      </button>
    </div>
  `;
}

function startTest() {
  currentQuestionIndex = 0;
  scores = { F: 0, C: 0, R: 0, G: 0, E: 0, S: 0, M: 0, P: 0 };
  answers = {};
  renderQuestion();
}

function renderQuestion() {
  const question = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const selectedAnswer = answers[question.id];

  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="container question-screen">
      <div class="progress-text">${currentQuestionIndex + 1} / ${questions.length}</div>
      <div class="progress-bar">
        <div class="progress" style="width: ${progress}%"></div>
      </div>
      <div class="part-label">${question.part}</div>
      <h2>${question.question}</h2>
      <div class="options">
        ${question.options.map((option, index) => `
          <button 
            class="option-btn ${selectedAnswer === index ? 'selected' : ''}"
            onclick="selectOption(${index})"
          >
            ${option.text}
          </button>
        `).join('')}
      </div>
      <div class="nav-buttons">
        <button 
          class="nav-btn prev" 
          onclick="prevQuestion()"
          ${currentQuestionIndex === 0 ? 'disabled' : ''}
        >
          上一题
        </button>
        <button 
          class="nav-btn next" 
          onclick="nextQuestion()"
        >
          ${currentQuestionIndex === questions.length - 1 ? '完成' : '下一题'}
        </button>
      </div>
    </div>
  `;
}

function selectOption(index) {
  const question = questions[currentQuestionIndex];
  const previousAnswer = answers[question.id];

  if (previousAnswer !== undefined) {
    const previousScores = question.options[previousAnswer].scores;
    Object.keys(previousScores).forEach(key => {
      scores[key] -= previousScores[key];
    });
  }

  answers[question.id] = index;
  const newScores = question.options[index].scores;
  Object.keys(newScores).forEach(key => {
    scores[key] += newScores[key];
  });

  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
  } else {
    showLoading();
    return;
  }
  
  renderQuestion();
}

function prevQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    renderQuestion();
  }
}

function nextQuestion() {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    renderQuestion();
  } else {
    showLoading();
  }
}

function showLoading() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="container result-screen">
      <div class="loading">
        <div class="loading-spinner"></div>
        <p class="loading-text">正在生成你的人生报告...</p>
      </div>
    </div>
  `;

  setTimeout(() => {
    renderResult();
  }, 1500);
}

function renderResult() {
  const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const primaryDimension = sortedScores[0][0];
  const secondaryDimension = sortedScores[1][0];
  
  const scorePercentages = sortedScores.map(([key, value]) => {
    const maxScore = maxPossibleScores[key];
    const percentage = maxScore > 0 ? Math.max(0, Math.min(100, (value / maxScore) * 100)) : 0;
    return { key, percentage };
  });
  
  const reportKey = `${primaryDimension}-${secondaryDimension}`;
  const report = personalityReports[reportKey];
  
  const randomId = Math.floor(1000 + Math.random() * 9000);
  
  let reportContent = '';
  if (report) {
    reportContent = `
      <div class="report-section report-hero">
        <h2 class="report-title">${report.title}</h2>
        <div class="report-meta">
          <div class="meta-item">
            <span class="meta-icon">📁</span>
            <span class="meta-text">No. 2026-${randomId}</span>
          </div>
        </div>
        
        <!-- PROMINENT DOUBLE STAR DISPLAY -->
        <div class="double-star-display">
          <div class="double-star-label">[ YOUR DOUBLE STAR ]</div>
          <div class="double-star-main">★ ${dimensionNames[primaryDimension]} (${primaryDimension})</div>
          <div class="double-star-secondary">+ ${dimensionNames[secondaryDimension]} (${secondaryDimension})</div>
        </div>
        
        <div class="soul-quote">
          ${report.soul}
        </div>
      </div>
      
      <div class="report-section">
        <div class="section-header">
          <div class="section-icon">💡</div>
          <h3 class="section-title">隐藏天赋解构</h3>
        </div>
        <div class="section-content">
          ${report.talents.map((talent, i) => `
            <div class="talent-item">
              <div class="talent-number">${i + 1}</div>
              <div class="talent-content">${talent}</div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="report-section warning">
        <div class="section-header">
          <div class="section-icon">⚠️</div>
          <h3 class="section-title">命运风险提示</h3>
        </div>
        <div class="section-content">
          <p style="line-height: 1.7; color: #2A2A2A; margin: 0;">${report.warning}</p>
        </div>
      </div>
      
      <div class="report-section">
        <div class="section-header">
          <div class="section-icon">🗺️</div>
          <h3 class="section-title">理想副本投射</h3>
        </div>
        <div class="section-content">
          ${report.ideals.map(ideal => `
            <div class="ideal-item">
              <div class="ideal-icon">💼</div>
              <div class="ideal-content">${ideal}</div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <div class="report-section mission">
        <div class="section-header">
          <div class="section-icon">🚀</div>
          <h3 class="section-title">第二人生 · 升级主线任务</h3>
        </div>
        <div class="section-content">
          <div class="mission-content">
            <div class="mission-label">📋 落地行动</div>
            <p>${report.mission}</p>
          </div>
        </div>
      </div>
    `;
  } else {
    reportContent = `
      <div class="report-section">
        <h2 class="report-title">${archetypes[primaryDimension].name}</h2>
        <p class="report-archetype">${archetypes[primaryDimension].label}</p>
      </div>
      <div class="report-section">
        <p class="placeholder-text">完整版报告正在开发中...</p>
      </div>
    `;
  }
  
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="container result-screen">
      <h1>测试完成!</h1>
      ${reportContent}
      
      <div class="radar-container">
        <div class="radar-title">人格雷达图</div>
        <canvas id="radarCanvas" width="400" height="400" style="width: 100%; max-width: 400px; display: block; margin: 0 auto;"></canvas>
      </div>
      
      <div style="margin-bottom: 12px; font-size: 0.85em; color: #666; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">属性得分</div>
      <div style="display: grid; gap: 8px;">
        ${scorePercentages.map(({ key, percentage }) => `
          <div class="score-item">
            <div class="score-header">
              <span class="score-label">${dimensionNames[key]} (${key})</span>
              <span class="score-value">${Math.round(percentage)}%</span>
            </div>
            <div class="score-bar-container">
              <div class="score-bar" style="width: ${percentage}%;"></div>
            </div>
          </div>
        `).join('')}
      </div>
      
      <div style="margin-top: 32px; text-align: center;">
        <button class="start-btn" onclick="renderStartScreen()">
          重新测试
        </button>
      </div>
    </div>
  `;
  
  drawRadarChart(scorePercentages);
}

function drawRadarChart(scorePercentages) {
  const canvas = document.getElementById('radarCanvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = Math.min(centerX, centerY) - 40;
  
  const dimensions = ['F', 'C', 'R', 'G', 'E', 'S', 'M', 'P'];
  const dimensionOrder = ['F', 'R', 'E', 'S', 'G', 'M', 'C', 'P'];
  
  const angleStep = (2 * Math.PI) / 8;
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  for (let i = 1; i <= 4; i++) {
    const r = (radius * i) / 4;
    ctx.beginPath();
    ctx.strokeStyle = '#E8E8E8';
    ctx.lineWidth = 2;
    
    for (let j = 0; j <= 8; j++) {
      const angle = j * angleStep - Math.PI / 2;
      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);
      
      if (j === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.closePath();
    ctx.stroke();
  }
  
  for (let i = 0; i < 8; i++) {
    const angle = i * angleStep - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    
    ctx.beginPath();
    ctx.strokeStyle = '#E8E8E8';
    ctx.lineWidth = 2;
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(x, y);
    ctx.stroke();
  }
  
  const scoreMap = {};
  scorePercentages.forEach(({ key, percentage }) => {
    scoreMap[key] = percentage;
  });
  
  ctx.beginPath();
  ctx.fillStyle = 'rgba(42, 42, 42, 0.15)';
  ctx.strokeStyle = '#2A2A2A';
  ctx.lineWidth = 3;
  
  for (let i = 0; i <= 8; i++) {
    const idx = i % 8;
    const key = dimensionOrder[idx];
    const percentage = scoreMap[key] || 0;
    const r = (radius * percentage) / 100;
    const angle = idx * angleStep - Math.PI / 2;
    const x = centerX + r * Math.cos(angle);
    const y = centerY + r * Math.sin(angle);
    
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  
  for (let i = 0; i < 8; i++) {
    const key = dimensionOrder[i];
    const percentage = scoreMap[key] || 0;
    const r = (radius * percentage) / 100;
    const angle = i * angleStep - Math.PI / 2;
    const x = centerX + r * Math.cos(angle);
    const y = centerY + r * Math.sin(angle);
    
    ctx.beginPath();
    ctx.fillStyle = '#2A2A2A';
    ctx.arc(x, y, 5, 0, 2 * Math.PI);
    ctx.fill();
  }
  
  for (let i = 0; i < 8; i++) {
    const key = dimensionOrder[i];
    const angle = i * angleStep - Math.PI / 2;
    const x = centerX + (radius + 20) * Math.cos(angle);
    const y = centerY + (radius + 20) * Math.sin(angle);
    
    ctx.fillStyle = '#2A2A2A';
    ctx.font = 'bold 12px Courier New';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(key, x, y);
  }
}

document.addEventListener('DOMContentLoaded', init);
