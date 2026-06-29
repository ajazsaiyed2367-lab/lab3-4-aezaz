var tabTop = "<table><thead><tr><th>Name</th><th>Product</th><th>Quantity</th><th>Sub Total</th><th>Total</th></tr></thead><tbody>";
var tabCt = "";
var tabBot = "</tbody></table>";


function getPrice(type) {
  if (type == "Laptop") {
    return 1000;
  } else if (type == "Tablet") {
    return 600;
  } else {
    return 400;
  }
}

function calculateDiscount(subTotal, promoCode) {
  promoCode = promoCode.toUpperCase();
  if (promoCode == "SAVE20") {
    subTotal = subTotal - 20;
  }
  return subTotal;
}

function calculateFinalTotal(subTotal, taxes) {
  return subTotal * (1 + taxes / 100);
}

function regTest(value, regEx) {
  return regEx.test(value);
}

function processForm() {

  var subTotal = 0;
  var total = 0;
  var errors = "";

  var postPattern = /^[a-zA-Z]\d[a-zA-Z]\s\d[a-zA-Z]\d$/;
  var phonePattern = /^\d{3}(\s|-)\d{3}(\s|-)\d{4}$/;

  var fm = document.forms["custform"];
  var name = fm["cname"].value;
  var type = fm["prod"].value;
  var qty = parseInt(fm["qty"].value);
  var promo = fm["promo"].value;
  var postal = fm["postal"].value;
  var phone = fm["phone"].value;

  if (name.length < 2) {
    errors = errors + "<h3>Name should be at least 2 characters</h3>";
  }

  if (qty < 1) {
    errors = errors + "<h3>Quantity should be at least 1</h3>";
  }

  if (regTest(postal, postPattern) == false) {
    errors = errors + "<h3>Postal Code is incorrect, the format should be A1B 3X4</h3>";
  }

  if (regTest(phone, phonePattern) == false) {
    errors = errors + "<h3>Phone Number is incorrect, the format should be 123 456 7890</h3>";
  }

  if (errors != "") {
    document.getElementById("right").innerHTML = errors;
  } else {
    document.getElementById("right").innerHTML = "";

    subTotal = getPrice(type) * qty;
    subTotal = calculateDiscount(subTotal, promo);
    subTotal = subTotal.toFixed(2);

    total = calculateFinalTotal(subTotal, 13);
    total = total.toFixed(2);

    tabCt = "<tr><td>" + name + "</td><td>" + type + "</td><td>" + qty + "</td><td>" + subTotal + "</td><td>" + total + "</td></tr>";

    document.getElementById("right").innerHTML = tabTop + tabCt + tabBot;
  }

  return false;
}