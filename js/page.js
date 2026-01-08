/* swiper */
if (window.Swiper && document.querySelector('.swiper')) {
  const swiper = new Swiper('.swiper', {
    direction: 'horizontal',
    loop: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    on: {
      slideChange(sw) {
        activateParticipate(sw);
      },
    },
  });

  const badges = document.querySelectorAll('.swiper .participate');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const badge = entry.target;
          const slide = badge.closest('.swiper-slide');
          if (!slide) return;

          if (entry.isIntersecting) {
            if (!slide.classList.contains('swiper-slide-active')) return;

            badge.classList.remove('is-active');
            void badge.offsetWidth;
            badge.classList.add('is-active');
          } else {
            // 화면 밖으로 나가면 리셋
            badge.classList.remove('is-active');
          }
        });
      },
      { threshold: 0.35 }
    );

    badges.forEach((b) => io.observe(b));
  } else {
    function checkBadgesVisible() {
      const vh = window.innerHeight || document.documentElement.clientHeight;

      document.querySelectorAll('.swiper .participate').forEach((badge) => {
        const rect = badge.getBoundingClientRect();
        const slide = badge.closest('.swiper-slide');
        if (!slide) return;

        const visible =
          rect.top < vh * 0.75 && rect.bottom > vh * 0.25;

        if (visible && slide.classList.contains('swiper-slide-active')) {
          badge.classList.remove('is-active');
          void badge.offsetWidth;
          badge.classList.add('is-active');
        } else {
          badge.classList.remove('is-active');
        }
      });
    }

    checkBadgesVisible();
    window.addEventListener('scroll', checkBadgesVisible);
    window.addEventListener('resize', checkBadgesVisible);
  }
}

function activateParticipate(swiperInstance) {
  if (!swiperInstance) return;

  swiperInstance.slides.forEach((slide) => {
    const badges = slide.querySelectorAll('.participate');
    badges.forEach((badge) => {
      badge.classList.remove('is-active');
    });
  });

  const activeSlide = swiperInstance.slides[swiperInstance.activeIndex];
  if (!activeSlide) return;

  const activeBadges = activeSlide.querySelectorAll('.participate');
  activeBadges.forEach((badge) => {
    badge.classList.remove('is-active');
    void badge.offsetWidth;
    badge.classList.add('is-active');
  });
}


/* about */
$(function () {
  var $fills = $(".bar-fill");

  function fill($el){
    var v = parseFloat($el.attr("data-progress")) || 0;
    v = Math.max(0, Math.min(100, v));
    $el.css("width", v + "%");
  }

  function reset($el){
    $el.css("width", "0%");
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        var $el = $(entry.target);
        if (entry.isIntersecting) fill($el);
        else reset($el);
      });
    }, { threshold: 0.35 });

    $fills.each(function(){ io.observe(this); });

  } else {
    function check(){
      var winTop = $(window).scrollTop();
      var winBottom = winTop + $(window).height();

      $fills.each(function(){
        var $el = $(this);
        var top = $el.offset().top;
        if (top < winBottom - 60) fill($el);
        else reset($el);
      });
    }

    check();
    $(window).on("scroll resize", check);
  }
});

/* modal_graphic */
$(function () {

  $(".section.s2").each(function () {
    const $section = $(this);
    const $thumbs  = $section.find(".thumb");
    const $modal   = $section.find(".modal");
    const $box     = $section.find(".modalBox");
    const $slides  = $section.find(".modal-content > li");
    const $btnWrap = $section.find(".modal-btn");
    const $btnClose = $btnWrap.find(".close");
    const $btnPrev  = $btnWrap.find(".pre");
    const $btnNext  = $btnWrap.find(".next");
    const $cur   = $btnWrap.find(".cur");
    const $total = $btnWrap.find(".total");

    let page = 0;
    let total = $slides.length;

    $total.text(total);
    $slides.hide();
    $btnWrap.removeClass("is-open");

    let scrollY = 0;
    function lockBody(){
      scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      $("body").addClass("modal-open").css({
        position: "fixed",
        top: -scrollY + "px",
        left: 0,
        right: 0,
        width: "100%"
      });
    }

    function unlockBody(){
      const html = document.documentElement;
      const prev = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";

      $("body").removeClass("modal-open").css({
        position: "",
        top: "",
        left: "",
        right: "",
        width: ""
      });

      window.scrollTo(0, scrollY);
      requestAnimationFrame(() => window.scrollTo(0, scrollY));
      requestAnimationFrame(() => {
        html.style.scrollBehavior = prev;
      });
    }

    function render(){
      total = $slides.length;
      if (!total) return;
      page = (page + total) % total;
      $slides.hide().eq(page).show();
      $cur.text(page + 1);
      $total.text(total);
      $modal.scrollTop(0);
    }

    function openAt(index){
      page = index || 0;
      render();
      lockBody();

      $modal.stop(true,true).fadeIn(150, function(){
        $modal.css("display","flex");
      }).attr("aria-hidden","false");
      $btnWrap.addClass("is-open");
    }

    function closeModal(){
      $modal.stop(true,true).fadeOut(150, function(){
        $modal.css("display","none").attr("aria-hidden","true");
        $slides.hide();
        $btnWrap.removeClass("is-open");
        unlockBody();
        page = 0;
      });
    }

    function prev(){ page--; render(); }
    function next(){ page++; render(); }

    $thumbs.on("click", function(){
      openAt($(this).index());
    });

    $btnPrev.on("click", function(e){ e.stopPropagation(); prev(); });
    $btnNext.on("click", function(e){ e.stopPropagation(); next(); });
    $btnClose.on("click", function(e){ e.stopPropagation(); closeModal(); });

    $modal.on("click", function(e){
      if (e.target === this) closeModal();
    });
    $box.on("click", function(e){
      e.stopPropagation();
    });

  });

});

/* s3.s4 modal */
$(function () {
  let scrollY = 0;

  function lockBody(){
    scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    $("body").addClass("modal-open").css({
      position: "fixed",
      top: -scrollY + "px",
      left: 0,
      right: 0,
      width: "100%"
    });
  }

  function unlockBody(){
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";

    $("body").removeClass("modal-open").css({
      position: "",
      top: "",
      left: "",
      right: "",
      width: ""
    });

    window.scrollTo(0, scrollY);
    requestAnimationFrame(() => window.scrollTo(0, scrollY));
    requestAnimationFrame(() => { html.style.scrollBehavior = prev; });
  }

  function initSectionModal($section){

    const $modal  = $section.find(".modal");
    const $box    = $modal.find(".modalBox");
    const $panels = $modal.find(".modal-panel");
    const $btnWrap = $modal.find(".modal-btn");
    const $btnClose = $btnWrap.find(".close");

    $panels.hide();
    $btnWrap.removeClass("is-open");


    function openPanel(id){
      const $target = $panels.filter('[data-modal-id="'+ id +'"]');
      if(!$target.length) return;
      $panels.hide();
      $target.show();
      lockBody();

      $modal
        .attr("aria-hidden","false")
        .stop(true,true)
        .fadeIn(150);
      $btnWrap.addClass("is-open");
    }


    function closeModal(){
      $modal
        .stop(true,true)
        .fadeOut(150,function(){
          $modal.attr("aria-hidden","true");
          $panels.hide();
          $btnWrap.removeClass("is-open");
          unlockBody();
        });
    }

    $section.on("click", ".open-modal", function(e){
      e.preventDefault();
      const id = $(this).data("modal");
      if(!id) return;
      openPanel(id);
    });

    $btnClose.on("click", function(e){
      e.preventDefault();
      closeModal();
    });

    $modal.on("click", function(e){
      if(e.target === this) closeModal();
    });

    $box.on("click", function(e){
      e.stopPropagation();
    });

    $(document).on("keydown", function(e){
      if(e.key === "Escape" && $modal.is(":visible")){
        closeModal();
      }
    });
  }

  initSectionModal($(".section.s3"));
  initSectionModal($(".section.s4"));
});



/* yut */
document.addEventListener('DOMContentLoaded', () => {
  const yutSlide = document.querySelector('.section.s5 .swiper-slide.yut');
  if (!yutSlide) return;

  const topItems    = yutSlide.querySelectorAll('.img-top > div');
  const bottomItems = yutSlide.querySelectorAll('.img-bottom > div');

  if (!topItems.length || !bottomItems.length) return;

  let topIndex = 0;
  let bottomIndex = 0;
  let step = 0;
  const INTERVAL = 3000;

  function setActive(list, activeIndex){
    list.forEach((el, i) => {
      el.classList.toggle('is-active', i === activeIndex);
    });
  }

  setActive(topItems, topIndex);
  setActive(bottomItems, bottomIndex);

  setInterval(() => {
    if (step % 2 === 0) {
      topIndex = (topIndex + 1) % topItems.length;
      setActive(topItems, topIndex);
    } else {
      bottomIndex = (bottomIndex + 1) % bottomItems.length;
      setActive(bottomItems, bottomIndex);
    }
    step++;
  }, INTERVAL);
});
