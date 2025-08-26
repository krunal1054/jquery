$(function () {
  function runEffect() {
    var selectedEffect = $("#effectTypes").val();

    var options = {};
    if (selectedEffect === "scale") {
      options = { percent: 50 };
    } else if (selectedEffect === "size") {
      options = { to: { width: 200, height: 60 } };
    }

    $("#effect").effect(selectedEffect, options, 500, callback);
  }

  function callback() {
    setTimeout(function () {
      $("#effect").removeAttr("style").hide().fadeIn();
    }, 1000);
  }

  $("#button").on("click", function () {
    runEffect();
    return false;
  });
});
