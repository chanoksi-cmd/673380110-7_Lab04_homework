$(document).ready(function() {

    // 1. เลือกเฉพาะ div ที่มี class="demo" 
    // $("div").filter(".demo").css("background-color", "green");

    // 2. เลือกเฉพาะ div ที่ ไม่มี class="demo"
    $("div").not(".demo").css("background-color", "green");

});
