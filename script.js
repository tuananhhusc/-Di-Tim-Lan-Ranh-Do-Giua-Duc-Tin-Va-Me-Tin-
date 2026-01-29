// --- State Management ---
const state = {
    currentScenario: 'core',
    currentPlatform: 'Facebook'
};

// --- Data Store ---
const radarData = {
    core: {
        label: 'Lý thuyết Căn bản',
        faith: [90, 20, 10, 80, 5], // Trust, Fear, Ritual-Magic, Community, Self-Gain
        superstition: [20, 90, 85, 30, 95],
        desc: 'Đức tin dựa trên sự tín thác và cộng đoàn. Mê tín dựa trên nỗi sợ và tìm kiếm lợi ích cá nhân qua nghi thức ma thuật.'
    },
    health: {
        label: 'Khi Gặp Bệnh Tật',
        faith: [85, 30, 15, 75, 10],
        superstition: [10, 95, 90, 20, 100],
        desc: 'Người có Đức tin cầu nguyện xin ơn chữa lành nhưng phó thác theo ý Chúa và vẫn đi bác sĩ. Mê tín tìm đến thầy bùa, uống nước thánh thay thuốc.'
    },
    business: {
        label: 'Làm Ăn & Tiền Bạc',
        faith: [80, 40, 5, 70, 40],
        superstition: [15, 80, 95, 10, 100],
        desc: 'Đức tin: Làm việc chăm chỉ, cầu xin ơn khôn ngoan. Mê tín: Cúng kiếng, phong thuỷ cực đoan, tin rằng thần tài quyết định tất cả.'
    },
    ritual: {
        label: 'Thực Hành Nghi Lễ',
        faith: [95, 10, 20, 90, 5],
        superstition: [30, 60, 100, 40, 80],
        desc: 'Đức tin: Tham dự Thánh lễ để gặp gỡ Chúa. Mê tín: Đi lễ chỉ để "xin xăm", "lấy lộc", coi nghi thức là công cụ đổi chác.'
    }
};

const mediaData = {
    Facebook: {
        labels: ['Giáo lý/Suy niệm', 'Tin tức Giáo hội', 'Tranh luận thần học', 'Phép lạ chưa kiểm chứng', 'Lời đe dọa/Tận thế'],
        dogma: [200, 350, 150, 0, 0], // Engagement metrics
        sensational: [0, 0, 0, 900, 650]
    },
    Youtube: {
        labels: ['Bài giảng Lời Chúa', 'Thánh ca', 'Giải đáp thắc mắc', 'Video trừ tà', 'Lời tiên tri bí ẩn'],
        dogma: [500, 800, 300, 0, 0],
        sensational: [0, 0, 0, 1200, 950]
    },
    TikTok: {
        labels: ['Quote Thánh Kinh', 'Giới thiệu Nhà thờ', 'Thử thách đức tin', 'Biến cố tâm linh', 'Clip gây sốc'],
        dogma: [150, 400, 100, 0, 0],
        sensational: [0, 0, 0, 2500, 1800]
    }
};

// --- Charts Initialization ---
let faithRadarChart;
let mediaBarChart;

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('faithRadar')) initRadarChart();
    if (document.getElementById('mediaChart')) initMediaChart();
    initAnimations();
});

function initRadarChart() {
    const ctx = document.getElementById('faithRadar').getContext('2d');
    faithRadarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Sự Tín Thác', 'Nỗi Sợ Hãi', 'Tính Ma Thuật', 'Tính Cộng Đoàn', 'Lợi Ích Cá Nhân'],
            datasets: [{
                label: 'Đức Tin Chân Chính',
                data: radarData.core.faith,
                fill: true,
                backgroundColor: 'rgba(139, 38, 53, 0.2)', // faith-primary
                borderColor: 'rgb(139, 38, 53)',
                pointBackgroundColor: 'rgb(139, 38, 53)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgb(139, 38, 53)',
                borderWidth: 2
            }, {
                label: 'Xu Hướng Mê Tín',
                data: radarData.core.superstition,
                fill: true,
                backgroundColor: 'rgba(74, 74, 74, 0.2)', // faith-neutral
                borderColor: 'rgb(74, 74, 74)',
                pointBackgroundColor: 'rgb(74, 74, 74)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgb(74, 74, 74)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(0,0,0,0.1)' },
                    grid: { color: 'rgba(0,0,0,0.1)' },
                    pointLabels: {
                        font: {
                            size: 11,
                            family: "'Inter', sans-serif",
                            weight: '600'
                        },
                        color: '#4A4A4A'
                    },
                    ticks: { display: false, max: 100 }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { family: "'Inter', sans-serif", usePointStyle: true }
                }
            }
        }
    });
}

function initMediaChart() {
    const ctx = document.getElementById('mediaChart').getContext('2d');
    // Initial dummy data, will be updated immediately

    mediaBarChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'Nội dung Chính thống',
                data: [],
                backgroundColor: '#8B2635',
                borderRadius: 4,
                stack: 'Stack 0',
            },
            {
                label: 'Nội dung Giật gân/Mê tín',
                data: [],
                backgroundColor: '#D4AF37',
                borderRadius: 4,
                stack: 'Stack 0',
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            scales: {
                x: {
                    beginAtZero: true,
                    title: { display: true, text: 'Lượt Tương tác (Likes, Shares)' },
                    grid: { display: false }
                },
                y: {
                    grid: { display: false }
                }
            },
            plugins: {
                legend: { position: 'bottom' },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            }
        }
    });
    updateMediaChart('Facebook');
}

// --- Interaction Functions ---

function updateRadar(scenarioKey) {
    // Update Data
    const data = radarData[scenarioKey];
    faithRadarChart.data.datasets[0].data = data.faith;
    faithRadarChart.data.datasets[1].data = data.superstition;
    faithRadarChart.update();

    // Update UI Text
    const explanation = document.getElementById('radar-explanation');
    explanation.style.opacity = 0;
    setTimeout(() => {
        explanation.innerText = data.desc;
        explanation.style.opacity = 1;
        explanation.style.transition = 'opacity 0.3s ease';
    }, 200);

    // Update Active Button Style
    document.querySelectorAll('.scenario-btn').forEach(btn => {
        if (btn.dataset.type === scenarioKey) {
            btn.classList.add('bg-faith-secondary', 'text-white', 'shadow-md', 'transform', 'scale-[1.02]');
            btn.classList.remove('bg-white');
        } else {
            btn.classList.remove('bg-faith-secondary', 'text-white', 'shadow-md', 'transform', 'scale-[1.02]');
            btn.classList.add('bg-white');
        }
    });
}

function updateMediaChart(platform) {
    const data = mediaData[platform];
    document.getElementById('chart-title').innerText = `Mức độ Tương tác & Lan truyền (${platform})`;

    mediaBarChart.data.labels = data.labels;

    // Generate datasets with correct mapping
    // Assumption: in data.dogma/sensational, 0 means not applicable for that category

    const dogmaSet = [0, 0, 0, 0, 0];
    const sensSet = [0, 0, 0, 0, 0];

    // Logic: The first 3 items are usually Dogma, last 2 are Sensational.
    // But we will use the non-zero values from the source arrays to determine.
    for (let i = 0; i < 5; i++) {
        if (data.dogma && data.dogma[i] > 0) dogmaSet[i] = data.dogma[i];
        if (data.sensational && data.sensational[i] > 0) sensSet[i] = data.sensational[i];
    }

    mediaBarChart.data.datasets[0].data = dogmaSet;
    mediaBarChart.data.datasets[1].data = sensSet;
    mediaBarChart.update('active'); // Animate changes

    // Update button styles
    document.querySelectorAll('.platform-btn').forEach(btn => {
        if (btn.innerText.includes(platform)) {
            btn.style.opacity = '1';
            btn.style.transform = 'scale(1.05)';
        } else {
            btn.style.opacity = '0.7';
            btn.style.transform = 'scale(1)';
        }
    });
}

function highlightPillar(pillar) {
    const container = document.getElementById('pillar-detail-container');
    const textElement = document.getElementById('pillar-text');

    let text = "";
    if (pillar === 'tinly') text = "Tín lý (Dogma) đóng vai trò là 'Cái thắng' và 'La bàn'. Nó ngăn cản đức tin biến chất thành cuồng tín và định hướng cho các thực hành văn hoá.";
    if (pillar === 'vanhoa') text = "Văn hoá là 'Mảnh đất'. Đức tin gieo vào đất này. Nếu đất tốt (văn hoá lành mạnh), hạt giống trổ sinh. Nếu đất nhiều cỏ dại (tập tục mê tín), hạt giống bị bóp nghẹt.";
    if (pillar === 'truyenthong') text = "Truyền thông là 'Gió'. Nó có thể mang hạt giống đi xa (Loan báo Tin Mừng) nhưng cũng có thể tạo ra bão tố (Hoang mang dư luận) nếu không được kiểm soát.";

    // Animate text change
    textElement.style.opacity = 0;
    setTimeout(() => {
        textElement.innerText = text;
        textElement.style.opacity = 1;
        textElement.style.transition = 'opacity 0.3s ease';
    }, 200);

    // Open accordion if closed
    container.classList.add('open');
}

function toggleCultureCard(card) {
    const detail = card.querySelector('.detail-content');
    const arrow = card.querySelector('.icon-arrow');

    if (detail.classList.contains('open')) {
        detail.classList.remove('open');
        arrow.style.transform = 'rotate(0deg)';
        card.classList.remove('ring-2', 'ring-faith-primary');
    } else {
        // Optional: Close others
        // document.querySelectorAll('.culture-card .detail-content').forEach(el => el.classList.remove('open'));

        detail.classList.add('open');
        arrow.style.transform = 'rotate(180deg)';
        card.classList.add('ring-2', 'ring-faith-primary');
    }
}

function scrollToSection(id) {
    const element = document.getElementById(id);
    const navHeight = 80; // Approximate nav height
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - navHeight;

    window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
    });
}

// Simple Intersection Observer for fade-in animations
function initAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-enter-active');
                entry.target.classList.remove('fade-enter'); // clean up
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-on-scroll').forEach(el => {
        el.classList.add('fade-enter');
        observer.observe(el);
    });
}
