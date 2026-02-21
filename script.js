/**
 * 김민수 자기소개 페이지 - 인터랙션 스크립트
 */

document.addEventListener('DOMContentLoaded', function() {
    // 모바일 네비게이션 토글
    initMobileNav();
    
    // 스크롤 시 네비게이션 스타일 변경
    initNavbarScroll();
    
    // 스크롤 시 섹션 페이드인 애니메이션
    initScrollReveal();
    
    // 부드러운 스크롤 (앵커 링크)
    initSmoothScroll();
});

/**
 * 모바일 메뉴 토글
 */
function initMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (!navToggle || !navLinks) return;

    navToggle.addEventListener('click', function() {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // 메뉴 링크 클릭 시 모바일 메뉴 닫기
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/**
 * 스크롤 시 네비게이션 배경 효과
 */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // 초기 상태 체크
}

/**
 * 스크롤 시 요소 페이드인 애니메이션
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.section-title, .intro-content, .card, ' +
        '.philosophy-quote, .philosophy-desc, .timeline-item, .vision-card'
    );

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px', // 뷰포트 하단 80px 전에 트리거
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

/**
 * 앵커 링크 부드러운 스크롤
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}
