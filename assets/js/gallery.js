if (window.jQuery && window.jQuery.fn.magnificPopup) {
  window.jQuery(function ($) {
    $('.photo-gallery__photo').magnificPopup({
      type: 'image',
      gallery: {
        enabled: true,
        navigateByImgClick: false,
        preload: [0, 0]
      }
    });
  });
}
