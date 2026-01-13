   $(document).ready(function(){
     let cartCount = 0;
  $ (".add").click (function(){
   cartCount++;

$("#count").text(cartCount)
$("#msg") .text("product added to carts!");
  });
$(".addcart").click (function(){

 $("#message").text("product added to carts susscuefully!");
 $("#message").css ("color", "dark");
});

   });
   
   
   
   
   
//    $(document).ready(function(){

//             let cartCount = 0;

//             $(".add").click(function(){
//                 cartCount++;
//                 $("#count").text(cartCount);
//                 $("#msg").text("✔ Product added to cart!");
//             });

//             $(".addCart").click(function(){
//                 $("#message").text("✔ Product added to cart successfully!");
//                 $("#message").css("color","green");
//             });

//         });