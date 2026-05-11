/* ========================================
   campgearsreview.com - JavaScript 主文件
   处理导航、搜索、移动端菜单等交互
   ======================================== */

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initSearch();
    initSmoothScroll();
    initScrollEffects();
    initFAQ();
    initCategoryFilter();
});

/* ========================================
   移动端汉堡菜单
   ======================================== */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (!hamburger || !navLinks) return;
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // 点击导航链接后关闭菜单
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // 点击页面其他地方关闭菜单
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

/* ========================================
   搜索功能
   ======================================== */
function initSearch() {
    const searchInput = document.querySelector('.search-box input');
    if (!searchInput) return;
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.trim();
            if (query) {
                // 跳转到评测列表页并传递搜索参数
                window.location.href = `reviews.html?search=${encodeURIComponent(query)}`;
            }
        }
    });
}

/* ========================================
   平滑滚动
   ======================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ========================================
   滚动效果
   ======================================== */
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    // 导航栏滚动效果
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // 添加阴影效果
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(44, 44, 44, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // 元素进入视口动画
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    });
    
    // 为卡片添加动画
    document.querySelectorAll('.gear-card, .review-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// 添加淡入动画样式
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

/* ========================================
   FAQ手风琴
   ======================================== */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                // 关闭其他FAQ
                faqItems.forEach(other => {
                    if (other !== item) {
                        other.classList.remove('active');
                    }
                });
                // 切换当前FAQ
                item.classList.toggle('active');
            });
        }
    });
}

/* ========================================
   分类筛选
   ======================================== */
function initCategoryFilter() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const gearCards = document.querySelectorAll('.gear-card');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            
            // 更新按钮状态
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // 筛选卡片
            gearCards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* ========================================
   装备数据（用于动态渲染）
   ======================================== */
const reviewsData = [
    // Tents 类别
    {
        id: 'best-4-person-tents-under-300',
        name: 'Best 4-Person Tents Under $300',
        icon: '⛺',
        iconColor: '#2D5016',
        category: 'tents',
        tags: ['Best Value', 'Family Camping'],
        description: 'Top-rated 4-person tents that won\'t break the bank. Perfect for weekend getaways and longer trips.',
        readTime: '15 min',
        rating: 4.8
    },
    {
        id: 'ultralight-backpacking-tent-review',
        name: 'Ultralight Backpacking Tent Review: Big Agnes vs MSR',
        icon: '🏔️',
        iconColor: '#3D6A22',
        category: 'tents',
        tags: ['Ultralight', 'Comparison', 'Backpacking'],
        description: 'Detailed comparison of Big Agnes and MSR ultralight tents for serious backpackers.',
        readTime: '18 min',
        rating: 4.9
    },
    {
        id: 'best-camping-tents-rainy-weather',
        name: 'Best Camping Tents for Rainy Weather',
        icon: '🌧️',
        iconColor: '#4A7C59',
        category: 'tents',
        tags: ['Weatherproof', 'Durable', 'Rain Protection'],
        description: 'Stay dry in any storm with these top-performing waterproof camping tents.',
        readTime: '14 min',
        rating: 4.7
    },
    // Sleeping Bags 类别
    {
        id: 'top-5-sleeping-bags-cold-weather',
        name: 'Top 5 Sleeping Bags for Cold Weather Camping',
        icon: '❄️',
        iconColor: '#1D3A10',
        category: 'sleeping-bags',
        tags: ['Cold Weather', 'Winter Ready', 'Top Picks'],
        description: 'Keep warm even when temperatures drop with these premium cold-weather sleeping bags.',
        readTime: '16 min',
        rating: 4.9
    },
    {
        id: 'down-vs-synthetic-sleeping-bags',
        name: 'Down vs Synthetic Sleeping Bags: Which Is Better?',
        icon: '🛏️',
        iconColor: '#8B6914',
        category: 'sleeping-bags',
        tags: ['Buying Guide', 'Comparison', 'Materials'],
        description: 'Comprehensive guide comparing down and synthetic sleeping bags for different conditions.',
        readTime: '12 min',
        rating: 4.6
    },
    {
        id: 'best-budget-sleeping-bags-under-100',
        name: 'Best Budget Sleeping Bags Under $100',
        icon: '💰',
        iconColor: '#6B5010',
        category: 'sleeping-bags',
        tags: ['Budget', 'Value', 'Beginner Friendly'],
        description: 'Quality sleeping bags that won\'t drain your wallet. Perfect for casual campers.',
        readTime: '11 min',
        rating: 4.5
    },
    // Backpacks 类别
    {
        id: 'best-hiking-backpacks-multi-day',
        name: 'Best Hiking Backpacks for Multi-Day Treks',
        icon: '🎒',
        iconColor: '#2D5016',
        category: 'backpacks',
        tags: ['Multi-Day', 'Fitting System', 'Load Capacity'],
        description: 'Engineered for extended adventures. These backpacks carry heavy loads comfortably.',
        readTime: '17 min',
        rating: 4.8
    },
    {
        id: 'osprey-atmos-ag-65-review',
        name: 'Osprey Atmos AG 65 Review',
        icon: '🦅',
        iconColor: '#3D6A22',
        category: 'backpacks',
        tags: ['Osprey', 'Anti-Gravity', 'Premium'],
        description: 'In-depth review of the popular Osprey Atmos AG 65 backpack for backcountry trips.',
        readTime: '14 min',
        rating: 4.9
    },
    {
        id: 'best-daypacks-day-hiking',
        name: 'Best Daypacks for Day Hiking',
        icon: '🚶',
        iconColor: '#4A7C59',
        category: 'backpacks',
        tags: ['Day Use', 'Lightweight', 'Hydration'],
        description: 'Compact and comfortable daypacks for quick hikes and short adventures.',
        readTime: '10 min',
        rating: 4.7
    },
    // Cooking Gear 类别
    {
        id: 'best-camping-stoves-outdoor-cooking',
        name: 'Best Camping Stoves for Outdoor Cooking',
        icon: '🔥',
        iconColor: '#E8751A',
        category: 'cooking',
        tags: ['Stove', 'Cooking', 'Fuel Types'],
        description: 'From lightweight canister stoves to robust liquid fuel options for all your camp kitchen needs.',
        readTime: '15 min',
        rating: 4.8
    },
    {
        id: 'jetboil-flash-review',
        name: 'Jetboil Flash Review: Is It Worth It?',
        icon: '☕',
        iconColor: '#F08530',
        category: 'cooking',
        tags: ['Jetboil', 'Boiling', 'Fast'],
        description: 'Detailed review of the Jetboil Flash backpacking stove system performance.',
        readTime: '12 min',
        rating: 4.7
    },
    {
        id: 'best-portable-camp-grills',
        name: 'Best Portable Camp Grills',
        icon: '🍖',
        iconColor: '#8B6914',
        category: 'cooking',
        tags: ['Grill', 'Cooking', 'Portable'],
        description: 'Take the BBQ on the road with these compact and portable camp grills.',
        readTime: '13 min',
        rating: 4.6
    },
    // Lighting 类别
    {
        id: 'best-led-camping-lanterns',
        name: 'Best LED Camping Lanterns',
        icon: '🏮',
        iconColor: '#D4A017',
        category: 'lighting',
        tags: ['Lantern', 'LED', 'Campsite Light'],
        description: 'Brighten up your campsite with these reliable LED camping lanterns.',
        readTime: '11 min',
        rating: 4.7
    },
    {
        id: 'best-headlamps-night-hiking',
        name: 'Best Headlamps for Night Hiking',
        icon: '🔦',
        iconColor: '#A67C00',
        category: 'lighting',
        tags: ['Headlamp', 'Hands-Free', 'Night Use'],
        description: 'Leave your hands free with these powerful headlamps for night hiking and camping.',
        readTime: '10 min',
        rating: 4.8
    },
    {
        id: 'best-rechargeable-camp-lights',
        name: 'Best Rechargeable Camp Lights',
        icon: '💡',
        iconColor: '#6B5010',
        category: 'lighting',
        tags: ['Rechargeable', 'Eco-Friendly', 'USB'],
        description: 'Sustainable lighting solutions with these rechargeable camp lights.',
        readTime: '9 min',
        rating: 4.5
    },
    // Camping Furniture 类别
    {
        id: 'best-camping-chairs-bad-backs',
        name: 'Best Camping Chairs for Bad Backs',
        icon: '🪑',
        iconColor: '#2D5016',
        category: 'furniture',
        tags: ['Ergonomic', 'Back Support', 'Comfort'],
        description: 'Comfortable camping chairs designed specifically for people with back issues.',
        readTime: '12 min',
        rating: 4.7
    },
    {
        id: 'best-portable-camping-tables',
        name: 'Best Portable Camping Tables',
        icon: '📋',
        iconColor: '#3D6A22',
        category: 'furniture',
        tags: ['Table', 'Portable', 'Camping Kitchen'],
        description: 'Essential campsite surfaces for cooking, eating, and games.',
        readTime: '10 min',
        rating: 4.6
    },
    {
        id: 'best-camping-cots-comfort',
        name: 'Best Camping Cots for Comfort',
        icon: '🛌',
        iconColor: '#4A7C59',
        category: 'furniture',
        tags: ['Cot', 'Elevated', 'Sleep Comfort'],
        description: 'Elevate your camping sleep experience with these comfortable camping cots.',
        readTime: '13 min',
        rating: 4.8
    },
    // Footwear 类别
    {
        id: 'best-hiking-boots-men',
        name: 'Best Hiking Boots for Men',
        icon: '🥾',
        iconColor: '#8B6914',
        category: 'footwear',
        tags: ['Boots', 'Ankle Support', 'Durable'],
        description: 'Rugged hiking boots for men that handle tough terrain and heavy loads.',
        readTime: '14 min',
        rating: 4.8
    },
    {
        id: 'best-waterproof-hiking-shoes-women',
        name: 'Best Waterproof Hiking Shoes for Women',
        icon: '👟',
        iconColor: '#2D5016',
        category: 'footwear',
        tags: ['Shoes', 'Waterproof', 'Women Specific'],
        description: 'Lightweight and waterproof hiking shoes designed for women\'s feet.',
        readTime: '12 min',
        rating: 4.7
    },
    // Accessories 类别
    {
        id: 'best-camping-multitools',
        name: 'Best Camping Multitools',
        icon: '🔧',
        iconColor: '#6B5010',
        category: 'accessories',
        tags: ['Multitool', 'Essential', 'Versatile'],
        description: 'The ultimate camp companions: quality multitools for every outdoor situation.',
        readTime: '11 min',
        rating: 4.8
    },
    {
        id: 'essential-camping-accessories-under-25',
        name: 'Essential Camping Accessories Under $25',
        icon: '🎒',
        iconColor: '#A67C00',
        category: 'accessories',
        tags: ['Budget', 'Essentials', 'Value Pack'],
        description: 'Must-have camping accessories that won\'t cost a fortune.',
        readTime: '10 min',
        rating: 4.6
    }
];

/* ========================================
   渲染函数
   ======================================== */

/**
 * 渲染装备卡片
 */
function renderGearCard(review) {
    return `
        <a href="reviews/${review.id}.html" class="gear-card" data-category="${review.category}">
            <div class="gear-card-icon" style="background: ${review.iconColor}15; color: ${review.iconColor};">
                ${review.icon}
            </div>
            <h3>${review.name}</h3>
            <p class="gear-card-description">${review.description}</p>
            <div class="gear-card-meta">
                <span>⏱️ ${review.readTime} read</span>
                <span>⭐ ${review.rating}</span>
            </div>
            <div class="gear-card-tags">
                ${review.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </a>
    `;
}

/**
 * 渲染最新评测列表
 */
function renderReviewCard(review) {
    return `
        <a href="reviews/${review.id}.html" class="review-card">
            <div class="review-card-icon" style="background: ${review.iconColor}15; color: ${review.iconColor};">
                ${review.icon}
            </div>
            <div class="review-card-content">
                <h3>${review.name}</h3>
                <p>${review.description}</p>
                <div class="review-card-meta">
                    <span>⏱️ ${review.readTime} read</span>
                    <span>⭐ ${review.rating}</span>
                    <span class="tag">${review.category.replace('-', ' ')}</span>
                </div>
            </div>
        </a>
    `;
}

/**
 * 初始化首页内容
 */
function initHomePage() {
    const popularGrid = document.getElementById('popularReviews');
    const latestList = document.getElementById('latestReviews');
    
    if (popularGrid) {
        // 显示热门评测（前6个）
        const popularReviews = reviewsData.slice(0, 6);
        popularGrid.innerHTML = popularReviews.map(renderGearCard).join('');
    }
    
    if (latestList) {
        // 显示最新评测（全部，按时间排序）
        const latestReviews = [...reviewsData].sort((a, b) => b.rating - a.rating);
        latestList.innerHTML = latestReviews.slice(0, 5).map(renderReviewCard).join('');
    }
}

/**
 * 初始化评测列表页
 */
function initReviewsPage() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (!reviewsGrid) return;
    
    // 获取URL中的搜索参数
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search') || '';
    const categoryFilter = urlParams.get('category') || 'all';
    
    // 筛选评测
    let filteredReviews = reviewsData;
    
    if (searchQuery) {
        filteredReviews = reviewsData.filter(r => 
            r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            r.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
        );
    }
    
    if (categoryFilter !== 'all') {
        filteredReviews = filteredReviews.filter(r => r.category === categoryFilter);
    }
    
    // 渲染结果
    reviewsGrid.innerHTML = filteredReviews.map(renderGearCard).join('');
    
    // 更新结果计数
    const resultCount = document.getElementById('resultCount');
    if (resultCount) {
        resultCount.textContent = `${filteredReviews.length} reviews found`;
    }
}

// 根据页面初始化内容
if (document.getElementById('popularReviews') || document.getElementById('latestReviews')) {
    initHomePage();
}

if (document.getElementById('reviewsGrid')) {
    initReviewsPage();
}
