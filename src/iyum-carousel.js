(() => {
  const iyumSlides = [{"id": "signup", "label": "회원가입", "title": "이메일로 시작하는 회원가입", "description": "약관 동의와 회원정보 입력을 거쳐 이메일 인증으로 이어지는 가입 흐름입니다.", "src": "images/projects/iyum/signup.png", "alt": "회원정보 입력 화면", "kind": "검증용 화면"}, {"id": "verification", "label": "이메일 인증", "title": "가입을 마무리하는 이메일 인증", "description": "인증 링크 확인 후 가입 완료 상태를 안내합니다.", "src": "images/projects/iyum/verification.png", "alt": "이메일 인증 완료 화면", "kind": "검증용 화면"}, {"id": "login", "label": "로그인", "title": "이메일로 로그인", "description": "이메일과 비밀번호로 로그인하고 회원 기능을 이용합니다.", "src": "images/projects/iyum/login.png", "alt": "IYUM 로그인 화면", "kind": "검증용 화면"}, {"id": "community", "label": "커뮤니티", "title": "게시글 탐색과 검색", "description": "관심 있는 생활 정보와 경험을 찾아보세요. 커서 기반 피드 조회와 공개 게시글 검색을 구현했습니다.", "src": "images/projects/iyum-community.png", "alt": "커뮤니티 게시글 목록 화면", "kind": "서비스 화면"}, {"id": "comments", "label": "댓글·대댓글", "title": "댓글과 좋아요로 이어지는 대화", "description": "댓글·대댓글 작성과 좋아요, 베스트 댓글을 통해 경험을 나누는 기능입니다.", "src": "images/projects/iyum/comments.jpg", "alt": "댓글과 좋아요가 표시된 커뮤니티 화면", "kind": "서비스 화면"}, {"id": "posts", "label": "게시글 관리", "title": "게시글 공개 상태 관리", "description": "게시글 본문과 댓글을 확인하고 공개 상태를 관리합니다.", "src": "images/projects/iyum/posts-current.jpg", "alt": "최신 IYUM 게시글 상세 관리 화면", "kind": "실제 실행 화면"}, {"id": "reports", "label": "신고 처리", "title": "신고 접수부터 관리자 처리까지", "description": "접수된 신고를 검토하고 처리 사유와 이력을 남기는 흐름입니다.", "src": "images/projects/iyum/reports-current.jpg", "alt": "최신 IYUM 신고 상세 및 처리 화면", "kind": "실제 실행 화면"}];
  function initializeGallery(gallery, slides) {
  if (!gallery) return;
  const cards = [...gallery.querySelectorAll('[data-slide]')];
  const selectors = [...gallery.querySelectorAll('[data-select]')];
  const dialog = gallery.parentElement.querySelector('.iyum-lightbox');
  let active = 0;
  function show(index) {
    active = (index + slides.length) % slides.length;
    const slide = slides[active];
    cards.forEach((card, i) => {
      let delta = (i - active + slides.length) % slides.length;
      if (delta > slides.length / 2) delta -= slides.length;
      const visible = Math.abs(delta) <= 2;
      card.setAttribute('aria-pressed', String(i === active));
      card.setAttribute('aria-hidden', String(!visible));
      card.tabIndex = visible ? 0 : -1;
      card.style.pointerEvents = visible ? 'auto' : 'none';
      const styles = {'--x': `${delta * 6}%`, '--y': `${Math.abs(delta)*9}px`, '--angle': `${delta*5}deg`, '--scale': i === active ? '1' : '.92', '--opacity': visible ? '1' : '0', '--z': String(10-Math.abs(delta)), '--fan-x': `${delta*10}%`, '--fan-angle': `${delta*8}deg`};
      Object.entries(styles).forEach(([key,value]) => card.style.setProperty(key,value));
    });
    selectors.forEach((button,i) => button.setAttribute('aria-pressed',String(i===active)));
    gallery.querySelector('[data-title]').textContent = slide.title;
    gallery.querySelector('[data-description]').textContent = slide.description;
    gallery.querySelector('[data-kind]').textContent = slide.kind;
    gallery.querySelector('[data-kind]').hidden = !slide.kind;
    gallery.querySelector('[data-counter]').textContent = `${String(active+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
    if (dialog.open) updateLightbox();
  }
  cards.forEach((card,i) => card.addEventListener('click',()=>show(i)));
  selectors.forEach((button,i) => button.addEventListener('click',()=>show(i)));
  gallery.querySelector('[data-prev]').addEventListener('click',()=>show(active-1));
  gallery.querySelector('[data-next]').addEventListener('click',()=>show(active+1));
  gallery.addEventListener('keydown',event=>{
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    show(event.key==='Home'?0:event.key==='End'?slides.length-1:active+(event.key==='ArrowRight'?1:-1));
    if (event.target.matches('[data-slide]')) cards[active].focus();
  });
  let start = null;
  let swiped = false;
  const fan = gallery.querySelector('.iyum-fan');
  fan.addEventListener('pointerdown',event=>{start={x:event.clientX,y:event.clientY,id:event.pointerId}; swiped=false;});
  fan.addEventListener('pointerup',event=>{
    if (!start || start.id!==event.pointerId) return;
    const dx=event.clientX-start.x, dy=event.clientY-start.y;
    if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.3) { swiped=true; show(active+(dx<0?1:-1)); }
    start=null;
  });
  fan.addEventListener('pointercancel',()=>{start=null;});
  fan.addEventListener('click',event=>{if(swiped){event.preventDefault();event.stopPropagation();swiped=false;}},true);
  function updateLightbox() {
    const slide=slides[active];
    dialog.querySelector('h4').textContent=slide.title;
    const image=dialog.querySelector('img'); image.src=slide.src; image.alt=slide.alt;
    dialog.querySelector('[data-lightbox-note]').textContent=[slide.kind,slide.description].filter(Boolean).join(' · ');
    dialog.querySelector('[data-lightbox-counter]').textContent=`${active+1} / ${slides.length}`;
    dialog.scrollTop=0;
  }
  gallery.querySelector('[data-expand]').addEventListener('click',()=>{
    updateLightbox();
    dialog.showModal();
  });
  dialog.querySelector('[data-lightbox-prev]').addEventListener('click',()=>show(active-1));
  dialog.querySelector('[data-lightbox-next]').addEventListener('click',()=>show(active+1));
  dialog.addEventListener('keydown',event=>{
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    show(event.key==='Home'?0:event.key==='End'?slides.length-1:active+(event.key==='ArrowRight'?1:-1));
  });
  let lightboxStart=null;
  const lightboxImage=dialog.querySelector('img');
  lightboxImage.addEventListener('pointerdown',event=>{
    if (!event.isPrimary || event.button!==0) { lightboxStart=null; return; }
    lightboxStart={x:event.clientX,y:event.clientY,id:event.pointerId};
    lightboxImage.setPointerCapture(event.pointerId);
  });
  lightboxImage.addEventListener('pointerup',event=>{
    if (!lightboxStart || lightboxStart.id!==event.pointerId) return;
    const dx=event.clientX-lightboxStart.x, dy=event.clientY-lightboxStart.y;
    lightboxStart=null;
    if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.3) show(active+(dx<0?1:-1));
  });
  lightboxImage.addEventListener('pointercancel',()=>{lightboxStart=null;});
  dialog.addEventListener('close',()=>{lightboxStart=null;});
  dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  show(0);
  }
  const galleries = document.querySelectorAll('.iyum-gallery');
  initializeGallery(galleries[0], iyumSlides);
  initializeGallery(galleries[1], [{"id": "home", "label": "홈", "title": "쇼핑의 시작, 홈", "description": "추천 상품과 카테고리를 통해 쇼핑을 시작합니다.", "src": "images/projects/shoppingmall/home.jpg", "alt": "쇼핑몰 홈 실제 실행 화면", "kind": "실제 실행 화면"}, {"id": "products", "label": "상품 목록", "title": "카테고리별 상품 탐색", "description": "상품 목록에서 가격과 할인 정보, 판매 상태를 확인합니다.", "src": "images/projects/shoppingmall/products.jpg", "alt": "쇼핑몰 상품 목록 실제 실행 화면", "kind": "실제 실행 화면"}, {"id": "detail", "label": "상품 상세", "title": "상품 정보와 구매 수량 확인", "description": "상품 설명과 가격, 재고를 확인하고 구매 수량을 선택합니다.", "src": "images/projects/shoppingmall/detail.jpg", "alt": "쇼핑몰 상품 상세 실제 실행 화면", "kind": "실제 실행 화면"}, {"id": "add-to-cart", "label": "장바구니 담기", "title": "선택한 상품을 장바구니에 담기", "description": "담기 완료 안내를 확인하고 장바구니로 이동합니다.", "src": "images/projects/shoppingmall/add-to-cart.jpg", "alt": "쇼핑몰 장바구니 담기 실제 실행 화면", "kind": "실제 실행 화면"}, {"id": "cart", "label": "장바구니 화면", "title": "장바구니와 주문 금액 확인", "description": "담은 상품의 수량을 변경하고 주문 금액을 확인합니다.", "src": "images/projects/shoppingmall/cart.jpg", "alt": "쇼핑몰 장바구니 화면 실제 실행 화면", "kind": "실제 실행 화면"}, {"id": "login", "label": "로그인 화면", "title": "로그인 후 주문 이어가기", "description": "로그인 후 장바구니의 상품을 이어서 주문합니다.", "src": "images/projects/shoppingmall/login.jpg", "alt": "쇼핑몰 로그인 화면 실제 실행 화면", "kind": "실제 실행 화면"}, {"id": "shipping", "label": "배송지 입력", "title": "주문을 위한 배송 정보 입력", "description": "받는 분과 배송 주소를 입력하고 최종 주문 금액을 확인합니다.", "src": "images/projects/shoppingmall/shipping.jpg", "alt": "쇼핑몰 배송지 입력 실제 실행 화면", "kind": "실제 실행 화면"}, {"id": "complete", "label": "결제완료 화면", "title": "주문 및 결제완료 안내", "description": "주문 생성 결과와 배송 정보를 안내합니다. 외부 결제 승인 없이 로컬 데모로 실행한 화면입니다.", "src": "images/projects/shoppingmall/complete.jpg", "alt": "쇼핑몰 결제완료 화면 실제 실행 화면", "kind": "실제 실행 화면"}]);
})();
