import './App.css';
import useInteractions from './useInteractions';

export default function App() {
  useInteractions();

  return (
    <>
      {/* Navigation */}
      <nav className="navbar" id="navbar">
        <a href="#" className="logo">위드홈</a>
        <div className="nav-links" id="navLinks">
          <a href="#home" className="nav-link active">홈</a>
          <a href="#services" className="nav-link">서비스 <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1L6 6L11 1" stroke="currentColor" strokeWidth="2" /></svg></a>
          <a href="#property" className="nav-link">매물</a>
          <a href="#about" className="nav-link">소개</a>
          <a href="#contact" className="nav-link">문의</a>
        </div>
        <div className="nav-icons">
          <button className="icon-btn" aria-label="전화">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
          </button>
          <button className="icon-btn" aria-label="검색">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
          </button>
          <button className="hamburger" id="hamburger" aria-label="메뉴">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80&fit=crop" alt="히어로 배경" />
        </div>
        <div className="hero-gradient"></div>
        <div className="hero-content">
          <div className="hero-text" data-animate="fade-up">
            <div className="hero-tag">프리미엄 부동산</div>
            <h1>최고의 집을<br />함께 <em>선택하세요</em></h1>
            <p className="hero-subtitle">13년 이상의 부동산 전문 경험으로<br />당신만의 완벽한 공간을 찾아드립니다</p>
            <div className="hero-buttons">
              <a href="#property" className="btn btn-primary">매물 둘러보기 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a>
              <a href="#contact" className="btn btn-outline">무료 상담 신청 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg></a>
            </div>
          </div>
        </div>
        <div className="hero-social">
          <a href="#" aria-label="LinkedIn"><svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg></a>
          <a href="#" aria-label="Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg></a>
          <a href="#" aria-label="Facebook"><svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg></a>
        </div>
      </section>

      {/* Build Your Dream Section */}
      <section className="services" id="services">
        <div className="container">
          <div className="services-grid">
            <div className="services-image" data-animate="fade-right">
              <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80&fit=crop" alt="드림 하우스" />
              <div className="services-image-bg"></div>
            </div>
            <div className="services-content" data-animate="fade-left">
              <h2>꿈의 집을<br /><span>만들어</span> 드립니다</h2>
              <ul className="feature-list">
                <li data-animate="fade-up" data-delay="100">
                  <span className="feature-icon">&#10022;</span>
                  합리적인 비용
                </li>
                <li data-animate="fade-up" data-delay="200">
                  <span className="feature-icon">&#10022;</span>
                  풍부한 경험
                </li>
                <li data-animate="fade-up" data-delay="300">
                  <span className="feature-icon">&#10022;</span>
                  완벽한 프로젝트 수행
                </li>
                <li data-animate="fade-up" data-delay="400">
                  <span className="feature-icon">&#10022;</span>
                  맞춤형 디자인
                </li>
                <li data-animate="fade-up" data-delay="500">
                  <span className="feature-icon">&#10022;</span>
                  최고의 설계 제공
                </li>
                <li data-animate="fade-up" data-delay="600">
                  <span className="feature-icon">&#10022;</span>
                  친환경 자재 사용
                </li>
                <li data-animate="fade-up" data-delay="700">
                  <span className="feature-icon">&#10022;</span>
                  스마트홈 시스템
                </li>
                <li data-animate="fade-up" data-delay="800">
                  <span className="feature-icon">&#10022;</span>
                  무상 A/S 보장
                </li>
              </ul>
              <a href="#contact" className="btn btn-light">더 알아보기</a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats" data-animate="fade-up">
          <div className="stat-item">
            <span className="stat-number" data-target="200000">0</span>
            <span className="stat-label">행복한 가정</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number" data-target="6000">0</span><span className="stat-suffix">+ 평</span>
            <span className="stat-label">보유 토지</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number" data-target="100">0</span><span className="stat-suffix">K+</span>
            <span className="stat-label">완공 프로젝트</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number" data-target="500">0</span><span className="stat-suffix">+</span>
            <span className="stat-label">전문 인력</span>
          </div>
        </div>
      </section>

      {/* Apartment Gallery + Featured Properties */}
      <section className="apartments" id="property">
        <div className="container">
          <div className="section-label" data-animate="fade-up">매물</div>
          <h2 className="section-heading" data-animate="fade-up">엄선된 프리미엄 매물</h2>
          <div className="gallery-controls">
            <div className="gallery-progress">
              <div className="progress-bar" id="galleryProgress"></div>
            </div>
            <div className="gallery-arrows">
              <button className="arrow-btn" id="prevBtn" aria-label="이전">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
              </button>
              <button className="arrow-btn" id="nextBtn" aria-label="다음">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
          <div className="gallery-wrapper">
            <div className="gallery" id="gallery">
              <div className="gallery-item large">
                <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80&fit=crop" alt="럭셔리 레지던스" />
                <div className="gallery-overlay"><span>럭셔리 레지던스</span></div>
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80&fit=crop" alt="시티 타워" />
                <div className="gallery-overlay">
                  <span>시티 타워</span>
                  <button className="play-btn" aria-label="영상 재생"><svg width="24" height="24" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3" /></svg></button>
                </div>
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80&fit=crop" alt="모던 빌라" />
                <div className="gallery-overlay"><span>모던 빌라</span></div>
              </div>
              <div className="gallery-item large">
                <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80&fit=crop" alt="프리미엄 하우스" />
                <div className="gallery-overlay"><span>프리미엄 하우스</span></div>
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80&fit=crop" alt="가든 하우스" />
                <div className="gallery-overlay"><span>가든 하우스</span></div>
              </div>
              <div className="gallery-item">
                <img src="https://images.unsplash.com/photo-1494526585095-c41746248156?w=800&q=80&fit=crop" alt="미니멀 하우스" />
                <div className="gallery-overlay"><span>미니멀 하우스</span></div>
              </div>
            </div>
          </div>
          <h3 className="subsection-title" data-animate="fade-up">추천 매물</h3>
          <div className="featured-grid">
            <div className="featured-card" data-animate="fade-up" data-delay="100">
              <div className="featured-img">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&fit=crop" alt="강남 프리미엄 빌라" />
                <span className="featured-tag">인기</span>
              </div>
              <div className="featured-info">
                <h3>강남 프리미엄 빌라</h3>
                <p className="featured-location">서울 강남구</p>
                <div className="featured-details"><span>4룸</span><span>2욕실</span><span>185㎡</span></div>
                <p className="featured-price">25억 원</p>
              </div>
            </div>
            <div className="featured-card" data-animate="fade-up" data-delay="200">
              <div className="featured-img">
                <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80&fit=crop" alt="판교 모던 하우스" />
                <span className="featured-tag">신규</span>
              </div>
              <div className="featured-info">
                <h3>판교 모던 하우스</h3>
                <p className="featured-location">경기도 성남시</p>
                <div className="featured-details"><span>3룸</span><span>2욕실</span><span>142㎡</span></div>
                <p className="featured-price">18억 원</p>
              </div>
            </div>
            <div className="featured-card" data-animate="fade-up" data-delay="300">
              <div className="featured-img">
                <img src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80&fit=crop" alt="해운대 오션뷰" />
                <span className="featured-tag">추천</span>
              </div>
              <div className="featured-info">
                <h3>해운대 오션뷰 펜트하우스</h3>
                <p className="featured-location">부산 해운대구</p>
                <div className="featured-details"><span>5룸</span><span>3욕실</span><span>260㎡</span></div>
                <p className="featured-price">32억 원</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us">
        <div className="container">
          <h2 className="section-title" data-animate="fade-up">왜 위드홈인가요?</h2>
          <p className="section-desc" data-animate="fade-up">13년간 쌓아온 신뢰와 전문성으로 여러분의 꿈을 현실로 만듭니다</p>
          <div className="why-grid">
            <div className="why-card" data-animate="fade-up" data-delay="100">
              <div className="why-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
              </div>
              <h3>맞춤형 설계</h3>
              <p>고객의 라이프스타일에 최적화된 공간 설계를 제공합니다. 가족 구성원 수, 취미, 업무 환경 등을 모두 고려합니다.</p>
            </div>
            <div className="why-card" data-animate="fade-up" data-delay="200">
              <div className="why-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              </div>
              <h3>안전 보장</h3>
              <p>최고 등급의 내진 설계와 방화 시스템을 적용합니다. 가족의 안전이 최우선입니다.</p>
            </div>
            <div className="why-card" data-animate="fade-up" data-delay="300">
              <div className="why-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><path d="M8 12l3 3 5-5" /></svg>
              </div>
              <h3>투명한 가격</h3>
              <p>숨겨진 비용 없이 명확한 견적을 제공합니다. 합리적인 가격으로 최상의 품질을 경험하세요.</p>
            </div>
            <div className="why-card" data-animate="fade-up" data-delay="400">
              <div className="why-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></svg>
              </div>
              <h3>전문 팀</h3>
              <p>건축, 인테리어, 조경 분야의 최고 전문가들이 하나의 팀으로 움직입니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="process">
        <div className="container">
          <div className="section-label" data-animate="fade-up">프로세스</div>
          <h2 className="section-title" data-animate="fade-up">진행 과정</h2>
          <p className="section-desc" data-animate="fade-up">체계적인 프로세스로 완벽한 결과를 만들어냅니다</p>
          <div className="process-timeline">
            <div className="process-step" data-animate="fade-up" data-delay="100">
              <div className="step-number">01</div>
              <h3>상담 & 기획</h3>
              <p>고객의 요구사항을 꼼꼼히 분석하고 최적의 솔루션을 제안합니다.</p>
            </div>
            <div className="process-step" data-animate="fade-up" data-delay="200">
              <div className="step-number">02</div>
              <h3>설계 & 디자인</h3>
              <p>3D 모델링을 통해 완성될 공간을 미리 확인하고 수정합니다.</p>
            </div>
            <div className="process-step" data-animate="fade-up" data-delay="300">
              <div className="step-number">03</div>
              <h3>시공 & 관리</h3>
              <p>전문 시공팀이 최고 품질의 자재로 꼼꼼하게 시공합니다.</p>
            </div>
            <div className="process-step" data-animate="fade-up" data-delay="400">
              <div className="step-number">04</div>
              <h3>완공 & 입주</h3>
              <p>최종 검수 후 입주를 지원하며, 무상 A/S를 제공합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Showcase / Portfolio */}
      <section className="showcase" id="portfolio">
        <div className="container">
          <div className="section-label" data-animate="fade-up">포트폴리오</div>
          <div className="showcase-header">
            <h2 className="section-title" data-animate="fade-up">최근 완공 프로젝트</h2>
            <p className="section-desc" data-animate="fade-up">건축부터 인테리어까지, 고객의 꿈을 실현한 대표 프로젝트를 소개합니다</p>
          </div>
          <div className="showcase-masonry">
            <div className="masonry-col">
              <div className="showcase-card sc-tall" data-animate="fade-up" data-delay="100">
                <img src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80&fit=crop" alt="한남동 레지던스" />
                <div className="showcase-overlay">
                  <span className="showcase-category">건축</span>
                  <h3>한남동 프라이빗 레지던스</h3>
                  <p>지하 1층~지상 3층, 520㎡. 중정 설계와 루프탑 정원.</p>
                  <div className="showcase-meta"><span>2024</span><span>520㎡</span></div>
                </div>
              </div>
              <div className="showcase-card" data-animate="fade-up" data-delay="300">
                <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80&fit=crop" alt="제주 세컨드홈" />
                <div className="showcase-overlay">
                  <span className="showcase-category">세컨드 홈</span>
                  <h3>제주 오름뷰 하우스</h3>
                  <p>현무암과 노출 콘크리트의 조화.</p>
                  <div className="showcase-meta"><span>2023</span><span>210㎡</span></div>
                </div>
              </div>
            </div>
            <div className="masonry-col">
              <div className="showcase-card" data-animate="fade-up" data-delay="150">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&fit=crop" alt="판교 듀플렉스" />
                <div className="showcase-overlay">
                  <span className="showcase-category">건축</span>
                  <h3>판교 힐사이드 듀플렉스</h3>
                  <p>경사지를 활용한 스킵플로어 구조.</p>
                  <div className="showcase-meta"><span>2024</span><span>340㎡</span></div>
                </div>
              </div>
              <div className="showcase-card sc-tall" data-animate="fade-up" data-delay="350">
                <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80&fit=crop" alt="청담 인테리어" />
                <div className="showcase-overlay">
                  <span className="showcase-category">인테리어</span>
                  <h3>청담 펜트하우스 리노베이션</h3>
                  <p>럭셔리 호텔 감성으로 탈바꿈한 280㎡ 공간.</p>
                  <div className="showcase-meta"><span>2024</span><span>280㎡</span></div>
                </div>
              </div>
            </div>
            <div className="masonry-col">
              <div className="showcase-card sc-medium" data-animate="fade-up" data-delay="200">
                <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80&fit=crop" alt="양평 전원주택" />
                <div className="showcase-overlay">
                  <span className="showcase-category">전원주택</span>
                  <h3>양평 리버사이드 전원주택</h3>
                  <p>남한강 조망, 목구조와 스틸의 하이브리드 공법.</p>
                  <div className="showcase-meta"><span>2023</span><span>430㎡</span></div>
                </div>
              </div>
              <div className="showcase-card" data-animate="fade-up" data-delay="400">
                <img src="https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80&fit=crop" alt="용인 스마트홈" />
                <div className="showcase-overlay">
                  <span className="showcase-category">스마트홈</span>
                  <h3>용인 IoT 스마트 하우스</h3>
                  <p>음성 인식 조명, 자동 온도 조절, 원격 보안.</p>
                  <div className="showcase-meta"><span>2024</span><span>360㎡</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials" id="about">
        <div className="container">
          <div className="section-label" data-animate="fade-up">후기</div>
          <h2 className="section-title" data-animate="fade-up">고객 후기</h2>
          <div className="testimonial-slider" id="testimonialSlider">
            <div className="testimonial-track" id="testimonialTrack">
              <div className="testimonial-card">
                <div className="quote-icon">{"\u201C"}</div>
                <h3>최저가로 최고 품질의 시공을 받았습니다</h3>
                <p>처음 집을 지으면서 많이 걱정했는데, 위드홈 팀이 처음부터 끝까지 꼼꼼하게 관리해주셔서 정말 만족스러운 결과를 얻었습니다.</p>
                <div className="testimonial-author">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&fit=crop&crop=face" alt="김민수" />
                  <div>
                    <strong>김민수</strong>
                    <span>강남 거주</span>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="quote-icon">{"\u201C"}</div>
                <h3>최고의 시공과 인테리어, 역대급 만족도</h3>
                <p>인테리어부터 조경까지 원스톱 서비스가 정말 편리했습니다. 디자인 감각이 뛰어나고, 세부 사항까지 신경 써주는 모습에 감동받았습니다.</p>
                <div className="testimonial-author">
                  <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&fit=crop&crop=face" alt="이수진" />
                  <div>
                    <strong>이수진</strong>
                    <span>판교 거주</span>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="quote-icon">{"\u201C"}</div>
                <h3>친환경 자재와 스마트홈, 미래형 주거</h3>
                <p>에너지 효율이 높은 친환경 자재를 사용해주셔서 관리비가 크게 절감되었습니다. 스마트홈 시스템도 완벽하게 구축되어 생활이 편리해졌습니다.</p>
                <div className="testimonial-author">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80&fit=crop&crop=face" alt="박준혁" />
                  <div>
                    <strong>박준혁</strong>
                    <span>분당 거주</span>
                  </div>
                </div>
              </div>
              <div className="testimonial-card">
                <div className="quote-icon">{"\u201C"}</div>
                <h3>소통이 정말 잘 되는 업체입니다</h3>
                <p>시공 과정에서 매주 진행 상황을 공유해주시고, 변경 사항에 대해서도 빠르게 대응해주셨습니다. 투명한 비용 관리와 일정 준수에 큰 신뢰를 느꼈습니다.</p>
                <div className="testimonial-author">
                  <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80&fit=crop&crop=face" alt="최유진" />
                  <div>
                    <strong>최유진</strong>
                    <span>용인 거주</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="testimonial-dots" id="testimonialDots"></div>
        </div>
      </section>

      {/* Partners & Awards */}
      <section className="partners">
        <div className="container">
          <div className="section-label" data-animate="fade-up">신뢰의 파트너</div>
          <h2 className="section-title" data-animate="fade-up">수상 & 인증</h2>
          <p className="section-desc" data-animate="fade-up">업계 최고 기관들의 인정을 받은 검증된 전문 기업입니다</p>
          <div className="awards-grid" data-animate="fade-up">
            <div className="award-card">
              <div className="award-year">2024</div>
              <div className="award-icon"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg></div>
              <h3>대한민국 건축대상</h3>
              <p>주거 부문 최우수상</p>
            </div>
            <div className="award-card">
              <div className="award-year">2024</div>
              <div className="award-icon"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 15l-2 5 2-1 2 1-2-5z" /><path d="M20 4H4a2 2 0 00-2 2v4a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2z" /><path d="M12 12v3" /></svg></div>
              <h3>ISO 9001 인증</h3>
              <p>품질경영시스템 국제 인증</p>
            </div>
            <div className="award-card">
              <div className="award-year">2023</div>
              <div className="award-icon"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg></div>
              <h3>그린빌딩 인증</h3>
              <p>친환경 건축물 최우수 등급</p>
            </div>
            <div className="award-card">
              <div className="award-year">2023</div>
              <div className="award-icon"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg></div>
              <h3>고객 만족도 1위</h3>
              <p>한국소비자평가 3년 연속</p>
            </div>
            <div className="award-card">
              <div className="award-year">2022</div>
              <div className="award-icon"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><path d="M8 21h8" /><path d="M12 17v4" /></svg></div>
              <h3>스마트홈 어워드</h3>
              <p>IoT 주거 혁신 부문 수상</p>
            </div>
          </div>
          <div className="partner-logos" data-animate="fade-up">
            <div className="partner-track">
              <div className="partner-item">Samsung C&T</div>
              <div className="partner-item">Hyundai E&C</div>
              <div className="partner-item">POSCO E&C</div>
              <div className="partner-item">Hanssem</div>
              <div className="partner-item">LG Hausys</div>
              <div className="partner-item">KCC</div>
              <div className="partner-item">Duravit</div>
              <div className="partner-item">Miele</div>
              <div className="partner-item">Samsung C&T</div>
              <div className="partner-item">Hyundai E&C</div>
              <div className="partner-item">POSCO E&C</div>
              <div className="partner-item">Hanssem</div>
              <div className="partner-item">LG Hausys</div>
              <div className="partner-item">KCC</div>
              <div className="partner-item">Duravit</div>
              <div className="partner-item">Miele</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <div className="container">
          <div className="faq-layout">
            <div className="faq-left" data-animate="fade-right">
              <div className="section-label">FAQ</div>
              <h2 className="section-title">자주 묻는<br />질문</h2>
              <p className="section-desc">궁금한 점이 있으시면 언제든 문의해주세요. 아래에서 자주 묻는 질문에 대한 답변을 확인하실 수 있습니다.</p>
              <a href="#contact" className="btn btn-outline">1:1 문의하기</a>
            </div>
            <div className="faq-right" data-animate="fade-left">
              <div className="faq-item" data-animate="fade-up" data-delay="100">
                <button className="faq-question">
                  <span>시공 기간은 보통 얼마나 걸리나요?</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className="faq-answer">
                  <p>프로젝트 규모에 따라 다르지만, 일반적으로 단독주택 기준 8~14개월, 인테리어 리노베이션은 3~6개월 정도 소요됩니다. 초기 상담 시 정확한 공정표를 제공해 드리며, 주간 단위로 진행 상황을 공유합니다.</p>
                </div>
              </div>
              <div className="faq-item" data-animate="fade-up" data-delay="200">
                <button className="faq-question">
                  <span>견적은 어떻게 받을 수 있나요?</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className="faq-answer">
                  <p>홈페이지 상담 신청 또는 전화 문의를 통해 무료 현장 방문 견적을 받으실 수 있습니다. 토지 매입부터 설계, 시공까지 원스톱으로 진행하며, 항목별 세부 견적서를 투명하게 제공합니다.</p>
                </div>
              </div>
              <div className="faq-item" data-animate="fade-up" data-delay="300">
                <button className="faq-question">
                  <span>A/S 기간과 범위는 어떻게 되나요?</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className="faq-answer">
                  <p>준공 후 2년간 무상 A/S를 제공하며, 구조체 관련 하자는 10년까지 보증합니다. 입주 후 1개월, 6개월, 1년 시점에 정기 점검 서비스를 무료로 진행합니다. 긴급 하자 발생 시 24시간 이내 출동합니다.</p>
                </div>
              </div>
              <div className="faq-item" data-animate="fade-up" data-delay="400">
                <button className="faq-question">
                  <span>자재 선택은 직접 할 수 있나요?</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className="faq-answer">
                  <p>물론입니다. 국내외 프리미엄 자재 브랜드와 파트너십을 맺고 있어 쇼룸 방문을 통해 직접 보시고 선택하실 수 있습니다. 전담 디자이너가 동행하여 공간에 맞는 자재를 추천해 드립니다.</p>
                </div>
              </div>
              <div className="faq-item" data-animate="fade-up" data-delay="500">
                <button className="faq-question">
                  <span>중간에 설계 변경이 가능한가요?</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className="faq-answer">
                  <p>설계 단계에서는 자유롭게 변경 가능하며, 시공 중에도 구조에 영향을 주지 않는 범위 내에서 변경 가능합니다. 변경에 따른 추가 비용과 일정 영향을 사전에 안내드린 후 진행합니다.</p>
                </div>
              </div>
              <div className="faq-item" data-animate="fade-up" data-delay="600">
                <button className="faq-question">
                  <span>토지 매입 단계부터 도움받을 수 있나요?</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className="faq-answer">
                  <p>네, 토지 선정부터 법률 검토, 인허가, 설계, 시공, 입주까지 전 과정을 원스톱으로 지원합니다. 지역별 전문 부동산 네트워크를 통해 최적의 토지를 추천해 드립니다.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-text" data-animate="fade-right">
              <h2>함께<br />프로젝트를<br /><span>시작</span>해볼까요?</h2>
              <div className="contact-image">
                <img src="https://images.unsplash.com/photo-1431576901776-e539bd916ba2?w=1200&q=80&fit=crop" alt="프로젝트 이미지" />
              </div>
            </div>
            <div className="contact-form-wrapper" data-animate="fade-left">
              <form className="contact-form" id="contactForm">
                <div className="form-group">
                  <input type="text" id="name" required placeholder=" " />
                  <label htmlFor="name">이름</label>
                  <div className="form-line"></div>
                </div>
                <div className="form-group">
                  <input type="tel" id="phone" required placeholder=" " />
                  <label htmlFor="phone">연락처</label>
                  <div className="form-line"></div>
                </div>
                <div className="form-group">
                  <input type="email" id="email" required placeholder=" " />
                  <label htmlFor="email">이메일</label>
                  <div className="form-line"></div>
                </div>
                <div className="form-group">
                  <textarea id="message" rows="3" required placeholder=" "></textarea>
                  <label htmlFor="message">메시지</label>
                  <div className="form-line"></div>
                </div>
                <button type="submit" className="btn btn-light">보내기</button>
              </form>
              <p className="contact-note">상담 요청을 남겨주시면 24시간 이내에 전문 상담사가 연락드립니다. 무료 상담으로 꿈의 공간을 설계해보세요.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-divider"></div>
        <div className="container footer-content">
          <a href="#" className="logo">위드홈</a>
          <div className="footer-links">
            <a href="#home">홈</a>
            <a href="#services">서비스</a>
            <a href="#property">매물</a>
            <a href="#about">소개</a>
            <a href="#contact">문의</a>
          </div>
          <div className="footer-right">
            <span className="footer-divider-v"></span>
            <span>withhome.co.kr © All rights reserved</span>
          </div>
        </div>
      </footer>

      {/* Scroll to top */}
      <button className="scroll-top" id="scrollTop" aria-label="맨 위로">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 15l-6-6-6 6" /></svg>
      </button>
    </>
  );
}
