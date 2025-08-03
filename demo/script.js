// 项目详细数据
const projectData = {
    'creative-canvas': {
        icon: '🎨',
        title: '创意画板',
        description: '这是一个功能丰富的在线绘画应用，灵感来源于传统的画布和颜料。用户可以使用各种画笔工具，调节透明度和大小，支持图层管理，让数字绘画变得简单而有趣。界面设计追求简洁优雅，让创作者能够专注于艺术本身。',
        highlights: '使用Canvas API和WebGL实现了流畅的绘画体验，通过优化算法确保在高分辨率下也能保持良好的性能。',
        github: 'https://github.com/username/creative-canvas',
        demo: 'https://creative-canvas.demo.com'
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
    return `
        <div class="detail-header">
            <span class="detail-icon">${project.icon}</span>
            <h1 class="detail-title">${project.title}</h1>
        </div>

        <div class="detail-section">
            <div class="section-content">
                <div class="website-preview">
                    <iframe 
                        src="${project.demo}" 
                        frameborder="0" 
                        style="width: 100%; height: 500px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.2);"
                        sandbox="allow-scripts allow-same-origin"
                        loading="lazy">
                    </iframe>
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