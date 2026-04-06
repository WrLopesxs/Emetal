function getHttpBasePath() {
  if (typeof HTTP_HOST !== "string" || !HTTP_HOST.length) {
    return "";
  }

  return HTTP_HOST
    .replace(/index\.html?$/i, "")
    .replace(/\/?$/, "/");
}

$(document).ready(function(){

  window.sr = new scrollReveal(); 

  $('.zoom-gallery').magnificPopup({
        delegate: 'a',
        type: 'image',
        tLoading: 'Loading image #%curr%...',
        mainClass: 'mfp-img-mobile',
        gallery: {
          enabled: true,
          navigateByImgClick: true,
          preload: [0,1] // Will preload 0 - before current, and 1 after the current image
        },
        image: {
          tError: '<a href="%url%">The image #%curr%</a> could not be loaded.',
          
        }
      });

  $('.to-top a').click(function () {
    $('body,html').animate({
      scrollTop: 0
    }, 800);
    return false;
  });

  $('.fixed-nav-content').perfectScrollbar({
    wheelPropagation: true,
    wheelSpeed: 2,
  });

  $("#fenviarcontato").click(function () {
        var valores = $("#formcontato").serialize();
        var basePath = getHttpBasePath();
        var endpoint = `${basePath}enviar-contato`;

        $("#formcontato .content-response").html('enviando...');

        $.post(endpoint, valores, function(data){
          $("#formcontato .content-response").html(data);
        }).fail(function (xhr) {
          if (xhr && xhr.status === 405) {
            $("#formcontato .content-response").html('<div class="alert">Este formulario depende de um backend de envio, e a rota atual nao aceita POST.</div>');
            return;
          }

          $("#formcontato .content-response").html('<div class="alert">Nao foi possivel enviar a mensagem no momento.</div>');
        });
      });


  $(".animsition").animsition({
    inClass: 'overlay-slide-in-right',
    outClass: 'overlay-slide-out-right',
    inDuration: 850,
    outDuration: 850,
    linkElement: '.animsition-link',
    loading: false,
    loadingParentElement: 'body',
    timeout: false,
    timeoutCountdown: 5000,
    onLoadEvent: true,
    browser: [ 'animation-duration', '-webkit-animation-duration'],
    overlay : true,
    overlayClass : 'animsition-overlay-slide',
    overlayParentElement : 'body',
    transition: function(url){ window.location.href = url; }
  });

      $('.sub-menu').on('click', function(event) {
        $('.sub-menu-content').slideToggle();
      });


  $(".form-select").select2();


  $('.company-photos-slider').slick({
    dots: false,
            arrows: true,
            infinite: true,
            speed: 500,
            autoplay: true,
            autoplaySpeed: 3000,
            slidesToShow: 1,
            slidesToScroll: 1,
            swipeToSlide: true,
             prevArrow: $('.about .empresa-arrow-left'),
    nextArrow: $('.about .empresa-arrow-right'),
  })

    $('.main-slider').slick({
    arrows: true,
    dots: true,
    autoplay: true,
    autoplaySpeed: 3000,

    prevArrow: $('.slider-prev'),
    nextArrow: $('.slider-next'),

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          infinite: true,
          dots: false
        }
      },
      {
        breakpoint: 600,
        settings: {
          dots: false,
          infinite: true,
          arrows: false
        }
      }
    ],
  });


    


  $('.slider-content').slick({
        slidesToShow: 1,
        centerMode: true,
        centerPadding: "0px",
        speed: 1000,
        autoplay: true,
        autoplaySpeed: 5000,
        dots: true, 
        arrows: true,
      }); 


    $('.clients-slider').slick({
        dots: true,
            arrows: true,
            infinite: true,
            speed: 500,
            autoplay: true,
            autoplaySpeed: 5000,
            slidesToShow: 6,
            slidesToScroll: 1,
            prevArrow: '<button type="button" class="client-arrow client-arrow-left" aria-label="Clientes anteriores"><i class="icon-left"></i></button>',
            nextArrow: '<button type="button" class="client-arrow client-arrow-right" aria-label="Proximos clientes"><i class="icon-right"></i></button>',
            responsive: [
                {
                  breakpoint: 990,
                  settings: {
                    slidesToShow: 4,
                  }
                },
                {
                  breakpoint: 768,
                  settings: {
                    slidesToShow: 2,
                    arrows: false,
                  }
                },
                {
                  breakpoint: 500,
                  settings: {
                    slidesToShow: 1,
                    arrows: false,
                  }
                }
              ]
      }); 


    $('.obra-slider').slick({
         dots: false,
            arrows: true,
            infinite: true,
            speed: 500,
            autoplay: true,
            autoplaySpeed: 3000,
            slidesToShow: 3,
            slidesToScroll: 1,
            swipeToSlide: true,

         prevArrow: $('.slider-custom-buttons .obra-arrow-left'),
    nextArrow: $('.slider-custom-buttons .obra-arrow-right'),
            responsive: [
                {
                  breakpoint: 990,
                  settings: {
                    slidesToShow: 2,
                  }
                },
                {
                  breakpoint: 768,
                  settings: {
                    slidesToShow: 1,
                  }
                }
              ]
    })





    $('.slider-content ul').slick({
      arrows: true,
      dots: true,
        autoplay: true,
        autoplaySpeed: 5000,
        slidesToShow: 8,
        slidesToScroll: 1,

         prevArrow: $('.arrow-left'),
    nextArrow: $('.arrow-right'),

        responsive: [
        {
          breakpoint: 1024,
          settings: {
            infinite: true,
            dots: true,
            slidesToShow: 4,
          }
        },
        {
          breakpoint: 550,
          settings: {
            dots: false,
            infinite: true,
            arrows: false,
            slidesToShow: 3,
          }
        },
        {
          breakpoint: 410,
          settings: {
            dots: false,
            infinite: true,
            arrows: false,
            slidesToShow: 2,
          }
        }
      ],
    });



   




    $('.next-events .slider').slick({
      arrows: true,
      dots: false,
        autoplay: true,
        autoplaySpeed: 5000,
        slidesToShow: 1,
        slidesToScroll: 1,

         prevArrow: $('.next-events-header .arrow-left'),
    nextArrow: $('.next-events-header .arrow-right'),

    });


    $('.close-menu').on('click',  function(event) {
      $('.menu-overlay').fadeOut('fast');
      $('body').toggleClass('overflow-body');
    });

    $('.menu-link').on('click', function(event) {
      event.preventDefault();

      $('body,html').animate({
      scrollTop: 0
    }, 800);


        $('.menu-overlay').fadeIn('fast');
        

      
      
      $('body').toggleClass('overflow-body');
    });


   
});




if ($("#localization").length){

  var map;
  function getLatitudeLongitudePromise (address){
    return new Promise(function(resolve, reject){
      geocoder = new google.maps.Geocoder();
      if (geocoder) {
        geocoder.geocode({
          'address': address
        }, function (results, status) {
          if (status == google.maps.GeocoderStatus.OK) {
            resolve(results);
          }else{
            reject(status);
          }
        });
      }
    });
  }

   map = new google.maps.Map(document.getElementById('localization'), {
        zoom: 14, 
        center: new google.maps.LatLng(-23.49694, -47.455845),

      });

  function initMap(address) {

    


    //wrap all the requests in Promise.all
    Promise.all([
      // getLatitudeLongitudePromise('R dr. joao tavares, 69 , sorocaba -sp')
      getLatitudeLongitudePromise(address)
    ]).then(function (results) {
      //once all the requests have been performed, we then initiate the map
     

      
      //run through each result and set the click event handler
      results.forEach(function(result){

        map.setCenter(result[0].geometry.location); 

        var marker = new google.maps.Marker({
          position: new google.maps.LatLng(result[0].geometry.location.lat(), result[0].geometry.location.lng()),
          map: map,
          title: 'Recreativo', 
              map: map,
              icon: getHttpBasePath() + 'assets/images/pin-marker.png'
        });
        
        var infowindow = new google.maps.InfoWindow();

        google.maps.event.addListener(marker, 'click', function () {
          // infowindow.setContent("<div class='googlemap-windowinfo'><div class='googlemap-title'>" + result[0].formatted_address + "</div>");
          infowindow.open(map, marker);
        });
      });
    })
    
  }

  //initiate the map
  initMap('R affonso celso dias, 100 , sorocaba -sp');

}
