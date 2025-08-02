// 项目详细数据
const projectData = {
    'creative-canvas': {
        icon: '🎨',
        title: '创意画板',
        subtitle: '释放你的艺术天赋，在数字世界中自由创作',
        description: '这是一个功能丰富的在线绘画应用，灵感来源于传统的画布和颜料。用户可以使用各种画笔工具，调节透明度和大小，支持图层管理，让数字绘画变得简单而有趣。界面设计追求简洁优雅，让创作者能够专注于艺术本身。',
        features: [
            '🖌️ 多种画笔工具：铅笔、画笔、马克笔、水彩笔',
            '🎨 丰富的调色板和颜色选择器',
            '📑 图层管理系统，支持混合模式',
            '↩️ 撤销/重做功能',
            '💾 作品保存和导出功能',
            '📱 响应式设计，支持触屏绘画'
        ],
        tech: ['React', 'Canvas API', 'WebGL', 'Fabric.js', 'Color.js'],
        highlights: '使用Canvas API和WebGL实现了流畅的绘画体验，通过优化算法确保在高分辨率下也能保持良好的性能。',
        github: 'https://github.com/username/creative-canvas',
        demo: 'https://creative-canvas.demo.com'
    },
    'sky-diary': {
        icon: '🌙',
        title: '天空之城日记',
        subtitle: '记录生活中的美好时光，就像宫崎骏电影中的温暖故事',
        description: '灵感源自宫崎骏的《天空之城》，这个日记应用让用户能够记录日常生活中的点点滴滴。支持文字、图片、心情标签，还有天气记录功能。界面设计充满了吉卜力动画的温暖色调和细腻质感。',
        features: [
            '📝 富文本编辑器，支持格式化文字',
            '📸 图片上传和相册管理',
            '😊 心情标签和情感分析',
            '🌤️ 自动天气记录',
            '🔍 智能搜索和标签分类',
            '📊 生活轨迹和心情统计'
        ],
        tech: ['Vue.js', 'Quill.js', 'Node.js', 'MongoDB', 'Express', 'Weather API'],
        highlights: '采用渐进式Web应用(PWA)技术，支持离线写作。独特的心情分析算法能够帮助用户了解自己的情感变化趋势。',
        github: 'https://github.com/username/sky-diary',
        demo: 'https://sky-diary.demo.com'
    },
    'forest-music': {
        icon: '🎵',
        title: '森林音乐盒',
        subtitle: '在代码的世界里，也要聆听大自然的声音',
        description: '这个音乐播放器不仅能播放你喜爱的音乐，还能混合各种自然音效，如雨声、鸟鸣、海浪声等。设计理念是为程序员和创作者提供一个能够提高专注力的音频环境。',
        features: [
            '🎧 高质量音频播放',
            '🌲 丰富的自然音效库',
            '🎛️ 音效混合器，可自定义环境音',
            '⏰ 专注计时器和番茄钟',
            '📜 播放列表管理',
            '🎨 可视化音频频谱'
        ],
        tech: ['JavaScript', 'Web Audio API', 'PWA', 'IndexedDB', 'Canvas'],
        highlights: '使用Web Audio API实现了低延迟的音频处理，支持实时音效混合。通过机器学习算法分析用户的使用习惯，自动推荐适合的音乐和环境音搭配。',
        github: 'https://github.com/username/forest-music',
        demo: 'https://forest-music.demo.com'
    },
    'sakura-calendar': {
        icon: '🌸',
        title: '樱花日历',
        subtitle: '让时间变得诗意，每一天都值得纪念',
        description: '一个充满诗意的移动端日历应用，以樱花为主题，融合了日本传统美学和现代UI设计。不仅是日历，更是一个生活美学的记录工具。',
        features: [
            '🌸 樱花主题动画效果',
            '📅 直观的日历视图',
            '📝 事件和待办事项管理',
            '🌙 农历和节气显示',
            '🎨 多种主题皮肤',
            '🔔 智能提醒系统'
        ],
        tech: ['React Native', 'Expo', 'AsyncStorage', 'Moment.js', 'Animated API'],
        highlights: '采用React Native开发，实现了跨平台兼容。独特的樱花飘落动画使用了高性能的原生动画API，即使在低端设备上也能流畅运行。',
        github: 'https://github.com/username/sakura-calendar',
        demo: 'https://apps.apple.com/sakura-calendar'
    },
    'plant-ai': {
        icon: '🌿',
        title: '植物识别助手',
        subtitle: '用AI的眼睛，认识身边的绿色朋友',
        description: '基于深度学习的植物识别应用，用户只需拍摄植物照片，就能获得详细的植物信息，包括名称、习性、养护方法等。是园艺爱好者和植物学习者的好帮手。',
        features: [
            '📷 拍照识别植物',
            '🧠 AI深度学习模型',
            '📖 详细的植物百科信息',
            '💡 个性化养护建议',
            '📊 识别历史记录',
            '🌱 植物成长追踪'
        ],
        tech: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'SQLite', 'React'],
        highlights: '训练了一个包含超过10,000种植物的深度学习模型，识别准确率达到95%以上。使用迁移学习技术，大大减少了训练时间和计算资源需求。',
        github: 'https://github.com/username/plant-ai',
        demo: 'https://plant-ai.demo.com'
    },
    'castle-game': {
        icon: '🏰',
        title: '天空之城探险',
        subtitle: '在像素世界中重现宫崎骏的奇幻之旅',
        description: '一个2D平台跳跃游戏，玩家控制角色在天空之城中冒险。游戏充满了吉卜力动画的风格元素，包括飞行石、机器人兵、绿色植物等经典元素。',
        features: [
            '🎮 流畅的平台跳跃玩法',
            '🎨 手绘风格的像素艺术',
            '🎵 原创的背景音乐',
            '🏰 多个关卡和隐藏区域',
            '⚡ 特殊能力和道具系统',
            '👥 本地多人合作模式'
        ],
        tech: ['Unity', 'C#', '2D Graphics', 'Unity Audio', 'Cinemachine'],
        highlights: '使用Unity的2D工具链开发，实现了流畅的物理引擎和粒子效果。所有美术素材都是手工绘制，音乐也是原创作品，营造出浓厚的吉卜力风格氛围。',
        github: 'https://github.com/username/castle-game',
        demo: 'https://itch.io/castle-game'
    },
    'code-wand': {
        icon: '⚡',
        title: '代码魔法棒',
        subtitle: '让编程变得更加高效和愉快',
        description: '一个VS Code扩展插件，集成了多种提高开发效率的工具。包括智能代码生成、快速重构、美化工具等功能，是程序员的得力助手。',
        features: [
            '🚀 智能代码片段生成',
            '🔧 一键代码重构',
            '🎨 代码格式化和美化',
            '📊 代码质量分析',
            '🔍 高级搜索和替换',
            '📝 自动文档生成'
        ],
        tech: ['TypeScript', 'VS Code API', 'Node.js', 'ESLint', 'Prettier'],
        highlights: '插件已被超过10,000名开发者使用，在VS Code市场获得4.8星评分。通过分析用户编码习惯，能够智能推荐最适合的代码片段。',
        github: 'https://github.com/username/code-wand',
        demo: 'https://marketplace.visualstudio.com/code-wand'
    },
    'knowledge-garden': {
        icon: '📚',
        title: '知识花园',
        subtitle: '种植知识的种子，收获智慧的果实',
        description: '一个个人知识管理系统，帮助用户构建自己的知识网络。支持笔记整理、思维导图、知识图谱等功能，让学习变得更加系统化和可视化。',
        features: [
            '📝 富文本笔记编辑',
            '🗺️ 交互式思维导图',
            '🔗 知识点关联和图谱',
            '🏷️ 智能标签系统',
            '🔍 全文搜索功能',
            '📊 学习进度统计'
        ],
        tech: ['Vue.js', 'D3.js', 'Firebase', 'Markdown', 'Elasticsearch'],
        highlights: '使用图数据库存储知识关系，通过D3.js实现了美观的知识图谱可视化。集成了间隔重复算法，帮助用户更好地记忆和复习知识点。',
        github: 'https://github.com/username/knowledge-garden',
        demo: 'https://knowledge-garden.demo.com'
    }
};

let currentProject = null;

// 显示项目详情
function showProject(projectId) {
    const project = projectData[projectId];
    if (!project) return;

    currentProject = projectId;

    // 更新按钮状态
    document.querySelectorAll('.project-button').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.project-button').classList.add('active');

    // 隐藏欢迎页面
    document.getElementById('welcome-section').style.display = 'none';
    
    // 显示项目详情
    const detailSection = document.getElementById('project-detail');
    detailSection.innerHTML = generateProjectDetail(project);
    detailSection.classList.add('active');
}

// 生成项目详情HTML
function generateProjectDetail(project) {
    const featuresHtml = project.features.map(feature => 
        `<div style="margin-bottom: 0.5rem; padding: 0.5rem; background: rgba(255,255,255,0.5); border-radius: 8px; border-left: 4px solid #32CD32;">${feature}</div>`
    ).join('');

    const techHtml = project.tech.map(tech => 
        `<span class="tech-item">${tech}</span>`
    ).join('');

    return `
        <div class="detail-header">
            <span class="detail-icon">${project.icon}</span>
            <h1 class="detail-title">${project.title}</h1>
            <p class="detail-subtitle">${project.subtitle}</p>
        </div>

        <div class="detail-section">
            <h3 class="section-title">
                <span>📖</span>
                项目简介
            </h3>
            <div class="section-content">
                ${project.description}
            </div>
        </div>

        <div class="detail-section">
            <h3 class="section-title">
                <span>✨</span>
                核心功能
            </h3>
            <div class="section-content">
                ${featuresHtml}
            </div>
        </div>

        <div class="detail-section">
            <h3 class="section-title">
                <span>🛠️</span>
                技术栈
            </h3>
            <div class="section-content">
                <div class="tech-stack">
                    ${techHtml}
                </div>
            </div>
        </div>

        <div class="detail-section">
            <h3 class="section-title">
                <span>🌟</span>
                项目亮点
            </h3>
            <div class="section-content">
                ${project.highlights}
            </div>
        </div>

        <div class="project-links">
            <a href="${project.github}" class="project-link github" target="_blank">
                <span>📁</span>
                查看源码
            </a>
            <a href="${project.demo}" class="project-link demo" target="_blank">
                <span>🚀</span>
                在线演示
            </a>
        </div>
    `;
}

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    // 添加页面加载动画
    const items = document.querySelectorAll('.project-item');
    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        setTimeout(() => {
            item.style.transition = 'all 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 100);
    });

    // 默认显示第一个项目
    setTimeout(() => {
        const firstButton = document.querySelector('.project-button');
        if (firstButton) {
            firstButton.click();
        }
    }, 1000);
});

// 添加鼠标跟随效果
document.addEventListener('mousemove', function(e) {
    // 创建鼠标跟随光点效果
    if (Math.random() < 0.08) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.width = '4px';
        sparkle.style.height = '4px';
        sparkle.style.background = '#90EE90';
        sparkle.style.borderRadius = '50%';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.animation = 'sparkle 1.5s ease-out forwards';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1500);
    }
});

// 添加键盘导航支持
document.addEventListener('keydown', function(e) {
    const projects = Object.keys(projectData);
    const currentIndex = projects.indexOf(currentProject);
    
    if (e.key === 'ArrowUp' && currentIndex > 0) {
        e.preventDefault();
        const prevProject = projects[currentIndex - 1];
        const prevButton = document.querySelector(`[onclick="showProject('${prevProject}')"]`);
        if (prevButton) prevButton.click();
    } else if (e.key === 'ArrowDown' && currentIndex < projects.length - 1) {
        e.preventDefault();
        const nextProject = projects[currentIndex + 1];
        const nextButton = document.querySelector(`[onclick="showProject('${nextProject}')"]`);
        if (nextButton) nextButton.click();
    }
});