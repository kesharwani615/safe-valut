$(document).ready(function(){
    $("#FilterOpen").click(function(){
        $("body").addClass("side-open");  
        $(".FilterArea").css({"transform": "translate(0%, 0px)"});
    }); 
    $(".Close").click(function(){
        $("body").removeClass("side-open");  
        $(".FilterArea").css({"transform": "translate(120%, 0px)"});
    });  
}); 