window.addEventListener('DOMContentLoaded', function (event) {
    let q = document.getElementsByName("quantity");
    let c = document.getElementsByName("cost");
    let s = document.getElementById("summ");
    let e = document.getElementById("Extras")
    let t = document.getElementById("taste")
    t.style.display = "none";
    e.style.display = "none";
    q[0].addEventListener("change", function(event){
      update()
    })
    c[0].addEventListener("change", function(event){
      let target = event.target;
      update();
    });
    let tas = document.getElementsByName("thistaste");
    tas.forEach(function(radio){
      radio.addEventListener("change", function(event){
        let r = event.target;
        update();
      })
    })
    let ex = document.getElementsByName("extras");
    ex.forEach(function(checkbox){
      checkbox.addEventListener("change", function(event){
        let k = event.target;
        update();
      })
    });
    return false;
});

function update(){
  let q = document.getElementsByName("quantity");
  let c = document.getElementsByName("cost");
  let cs = c[0];
  let price = 0;
  let prices = get();
  let priceIndex = parseInt(cs.value) - 1;
  let e = document.getElementById("Extras")
  let t = document.getElementById("taste")
  if(priceIndex >= 0){
    price = prices.cost[priceIndex];
  }
  if(cs.value == 2){
    e.style.display = "none";
    t.style.display = "block";
    let tas = document.getElementsByName("thistaste");
    tas.forEach(function(radio){
      if(radio.checked){
        let tasteprice = prices.taste[radio.value];
        if(tasteprice !== undefined){
          price += tasteprice;
        }
      }
    });
  }
  if(cs.value == 3){
    t.style.display = "none";
    e.style.display = "block";
    let ex = document.getElementsByName("extras");
    ex.forEach(function(checkbox){
      if(checkbox.checked){
        let exprice = prices.extra[checkbox.value];
        if(exprice !== undefined){
          price += exprice;
        }
      }
    });
  }
  if(cs.value == 1){
    t.style.display = "none";
    e.style.display = "none";
  }
  let s = document.getElementById("summ");
  
  let m = q[0].value.match(/^\d+$/);
  if (m !== null){
    s.innerHTML = "Сумма: " + (q[0].value * price) + " руб.";
  }
  else s.innerHTML = "Сумма: Ошибка, некоректные данные"; 
}

function get(){
  return{
    cost: [100, 125, 150],
    extra: [5, 7, 9],
    taste: [1, 6, 11]
  }
}