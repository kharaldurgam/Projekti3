$(document).ready(function () {
  // jQuery Event Listener: button click
  $('#btn').on('click', function () {
    loadAdvice();
  });

  function loadAdvice() {
    // jQuery Effect: slide box up
    $('#box').slideUp(200, function () {

      // jQuery AJAX: get JSON from free API
      $.getJSON(`https://api.adviceslip.com/advice?t=${Date.now()}`)
        .done(function (res) {
          // jQuery DOM: update text and Id
          $('#text').text(`"${res.slip.advice}"`);
          $('#num').text(`#${res.slip.id}`);
          // jQuery Effect: slide box down
          $('#box').slideDown(300);
        })
        .fail(function () {
          // Error message if API fails
          $('#text').text('Error loading advice. Try again.');
          $('#num').text('');
          $('#box').slideDown(300);
        });

    });
  }
});
