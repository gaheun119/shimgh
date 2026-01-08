$(function () {
  const $win  = $(window);
  const $body = $("body");
  const $menu = $(".header-inner .gnb a");
  const ids = [];

  $menu.each(function () {
    const href = $(this).attr("href");
    if (href && href.startsWith("#")) {
      ids.push(href);
    }
  });

  const headerH = () => $("#header").outerHeight() || 0;
  const setActiveByScroll = () => {
    const y = $win.scrollTop() + headerH() + 2;
    const $first = $(ids[0]);
    const startTop = $first.length ? $first.offset().top : 0;
    if (y < startTop) {
      $menu.removeClass("active");
      return;
    }

    let current = ids[0];
    for (let i = 0; i < ids.length; i++) {
      const $sec = $(ids[i]);
      if ($sec.length && $sec.offset().top <= y) current = ids[i];
    }

    $menu.removeClass("active")
        .filter(`[href="${current}"]`).addClass("active");
  };

  const setHeaderState = () => {
    $body.toggleClass("active", $win.scrollTop() > 60);
  };

  const render = () => {
    setActiveByScroll();
    setHeaderState();
  };

  render();
  $win.on("scroll", render);
  $win.on("resize", setActiveByScroll);
});
