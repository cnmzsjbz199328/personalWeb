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
                    <div class="url-input-container">
                        <div class="url-input-row">
                            <input 
                                type="url" 
                                id="website-url-input"
                                class="website-url-input"
                                placeholder="输入网站URL (例如: https://example.com)"
                                value="${project.demo}"
                            />
                            <button 
                                onclick="loadWebsite()"
                                class="load-button"
                            >
                                加载
                            </button>
                            <button 
                                onclick="resetToDefault()"
                                class="reset-button"
                            >
                                重置
                            </button>
                        </div>
                        <div id="loading-indicator" class="loading-indicator">
                            🔄 正在加载网站...
                        </div>
                        <div id="error-message" class="error-message"></div>
                    </div>
                    <iframe 
                        id="website-iframe"
                        class="website-iframe"
                        src="${project.demo}" 
                        frameborder="0" 
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                        loading="lazy"
                        onload="handleIframeLoad()"
                        onerror="handleIframeError()">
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

// 加载网站到iframe
function loadWebsite() {
    const input = document.getElementById('website-url-input');
    const iframe = document.getElementById('website-iframe');
    const loadingIndicator = document.getElementById('loading-indicator');
    const errorMessage = document.getElementById('error-message');
    
    const url = input.value.trim();
    
    // 隐藏之前的消息
    loadingIndicator.style.display = 'none';
    errorMessage.style.display = 'none';
    
    // 验证URL
    if (!url) {
        showError('请输入有效的网站URL');
        return;
    }
    
    // 添加协议前缀（如果没有的话）
    let finalUrl = url;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        finalUrl = 'https://' + url;
        input.value = finalUrl;
    }
    
    // 显示加载状态
    loadingIndicator.style.display = 'block';
    
    // 更新iframe
    iframe.src = finalUrl;
}

// 重置到默认网站
function resetToDefault() {
    if (!currentProject) return;
    
    const project = projectData[currentProject];
    const input = document.getElementById('website-url-input');
    const iframe = document.getElementById('website-iframe');
    
    input.value = project.demo;
    iframe.src = project.demo;
    
    // 隐藏消息
    document.getElementById('loading-indicator').style.display = 'none';
    document.getElementById('error-message').style.display = 'none';
}

// iframe加载完成处理
function handleIframeLoad() {
    const loadingIndicator = document.getElementById('loading-indicator');
    if (loadingIndicator) {
        loadingIndicator.style.display = 'none';
    }
}

// iframe加载错误处理
function handleIframeError() {
    showError('无法加载该网站，可能是由于CORS限制或网站不存在');
}

// 显示错误消息
function showError(message) {
    const loadingIndicator = document.getElementById('loading-indicator');
    const errorMessage = document.getElementById('error-message');
    
    if (loadingIndicator) loadingIndicator.style.display = 'none';
    if (errorMessage) {
        errorMessage.textContent = message;
        errorMessage.style.display = 'block';
    }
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
    } else if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'website-url-input') {
        e.preventDefault();
        loadWebsite();
        return;
    }
});