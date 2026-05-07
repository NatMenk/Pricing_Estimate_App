function calculateTotal(discount_dataset) {

  //App prices per user dictionary
  let prices_per_user = {
    0 : 0,
    1 : 20000,
    2 : 36000,
    3 : 51000,
    4 : 66000,
    5 : 81000,
    6 : 96000,
    7 : 111000,
    8 : 126000,
    9 : 141000,
    10 : 156000,
    11 : 171000,
    12 : 186000,
    13 : 201000,
    14 : 216000,
    15 : 231000,
    16 : 246000,
    17 : 261000,
    18 : 276000,
    19 : 291000,
    20 : 306000,  
    21 : 321000,
    22 : 336000,
    23 : 351000,
    24 : 366000,
    25 : 381000,
    26 : 396000,
    27 : 441000,
    28 : 426000,
    29 : 441000,
    30 : 456000,
      };

  let resource_plays = [
    "Montney",
    "Duvernay",
    "Cardium",
    "Viking",
    "CANBakken",
    "DeepBasinCretaceous",
    "SAGD",
    "Clearwater",
    "Vertical",
    "Mississippian",
    "CharlieLake",
    "SouthWestSaskatchewan",
    "LloydOil",
    "PalliserOil",
    "Devonian",
    "Shaunovan",
    "Dunvegan",
    "HRLiard",
    "Midstream",
 
]

  let calc_price={}


  //industry
  var selectedIndustry = $('input[name="optIndustry"]:checked').val();
  var selectedBusinessSize = $('input[name="optBusinessSize"]:checked').val();
  var selectedPerUserorSitePricing = $('input[name="optPerUserorSite"]:checked').val();
  var industryMultiplier;

 //if selectedIndustry = Finance then 3 radio buttons pop up (Small, Medium Large) 123
 if (selectedIndustry == 1 || selectedIndustry == 3 || selectedIndustry == 4 || selectedIndustry == 5) {
   $("#financeSRadioButtons").css('visibility', 'visible');
   $("#OilGasNGLBoxes").css('visibility', 'hidden');
   $("#BOERatioRadioButtons").css('visibility', 'hidden');
   $("#BOEratiocalc").css('visibility', 'hidden');

   //nullify hidden fields

   $("#Oil_in_bbld").val(0);
   $("#NGL_in_bbld").val(0);
   $("#Gas_in_Mcfd").val(0);
 }
 if (selectedIndustry == 2 && selectedPerUserorSitePricing == 2) {
   $("#financeSRadioButtons").css('visibility', 'hidden');
   $("#OilGasNGLBoxes").css('visibility', 'visible');
   $("#BOERatioRadioButtons").css('visibility', 'visible');
   $("#BOEratiocalc").css('visibility', 'visible');

   //nullify hidden fields

   selectedBusinessSize = 0;
   $("#number_of_users").val(0);
   $("#Custom_Discount").val(0);
   $("#MultiYearDiscountCoreAppSoftware_discount").val(0);
    $('input[name="optBusinessSize"]:checked').prop('checked', false);
// $("#").val(0);
 }

//Per User vs Site Licence price_SingleYearSubscription

if (selectedPerUserorSitePricing == 1 || selectedPerUserorSitePricing === '') {
  $("#PerUserPricingTable").css('visibility', 'visible');
  $("#financeSRadioButtons").css('visibility', 'hidden');
  $("#OilGasNGLBoxes").css('visibility', 'hidden');
  $("#BOERatioRadioButtons").css('visibility', 'hidden');
  $("#BOEratiocalc").css('visibility', 'hidden');

  //nullify hidden fields
  selectedBusinessSize = 0;
  $("#Oil_in_bbld").val(0);
  $("#NGL_in_bbld").val(0);
  $("#Gas_in_Mcfd").val(0);
   $("#Custom_Discount_Site_Licence").val(0);
    $("#MultiYearDiscountCoreAppSoftware_discountSiteLicence").val(0);

}
else{
  $("#PerUserPricingTable").css('visibility', 'hidden');
}

if (selectedPerUserorSitePricing == 2) {
  $("#SiteLicencePricingTable").css('visibility', 'visible');

    //nullify hidden fields
  $("#number_of_users").val(0);
  $("#Custom_Discount").val(0);
  $("#MultiYearDiscountCoreAppSoftware_discount").val(0);

}
else {
  $("#SiteLicencePricingTable").css('visibility', 'hidden');
}


if (selectedIndustry == 1) {
  industryMultiplier = 2;
}
else {
  industryMultiplier = 1;
}

//boe ratio calc
var selectedBOERadioButton = $('input[name="optBOE"]:checked').val();

  var oil = $("#Oil_in_bbld").val();
  var ngl =  $("#NGL_in_bbld").val();
  var gas = $("#Gas_in_Mcfd").val();

  if (oil === ''){
    oil = 0;
  }
  if (ngl === ''){
    ngl = 0;
  }
  if (gas === ''){
    gas = 0;
  }

  if (isNaN(parseInt(oil)) || isNaN(parseInt(ngl)) || isNaN(parseInt(gas))) {
  }
  else {
    BOERatioCalc = Math.round((parseInt(oil) + parseInt(ngl) + (parseInt(gas)/(selectedBOERadioButton))) *10) / 10;
    $("#boe_ratio").text(BOERatioCalc.toLocaleString('en'));
}

  if (BOERatioCalc == 0 || selectedBusinessSize === '' || selectedBusinessSize == 0) {
    price_site_licence = 0;
  }

  if (BOERatioCalc > 0 && BOERatioCalc < 20000) {
    price_site_licence = 55000 * industryMultiplier;
  }
  if (BOERatioCalc >= 20000 && BOERatioCalc < 30000) {
    price_site_licence = 80000 * industryMultiplier;
  }
  if ((BOERatioCalc >= 30000 && BOERatioCalc < 40000) || (selectedBusinessSize == 1)) {
    price_site_licence = 105000 * industryMultiplier;
  }
  if (BOERatioCalc >= 40000 && BOERatioCalc < 50000) {
    price_site_licence = 130000 * industryMultiplier;
  }
  if (BOERatioCalc >= 50000 && BOERatioCalc < 75000) {
    price_site_licence = 150000 * industryMultiplier;
  }
  if ((BOERatioCalc >= 75000 && BOERatioCalc < 100000) || (selectedBusinessSize == 2)) {
    price_site_licence = 170000 * industryMultiplier;
  }
  if (BOERatioCalc >= 100000 && BOERatioCalc < 125000) {
    price_site_licence = 190000 * industryMultiplier;
  }
  if (BOERatioCalc >= 125000 && BOERatioCalc < 150000) {
    price_site_licence = 210000 * industryMultiplier;
  }
  if (BOERatioCalc >= 150000 && BOERatioCalc < 200000) {
    price_site_licence = 230000 * industryMultiplier;
  }
  if (BOERatioCalc >= 200000 && BOERatioCalc < 250000) {
    price_site_licence = 250000 * industryMultiplier;
  }
  if (BOERatioCalc >= 250000 && BOERatioCalc < 300000) {
    price_site_licence = 270000 * industryMultiplier;
  }
  if (BOERatioCalc >= 300000 && BOERatioCalc < 350000) {
    price_site_licence = 290000 * industryMultiplier;
  }
  if (BOERatioCalc >= 350000 && BOERatioCalc < 400000) {
    price_site_licence = 310000 * industryMultiplier;
  }
  if (BOERatioCalc >= 400000 && BOERatioCalc < 450000) {
    price_site_licence = 330000 * industryMultiplier;
  }
  if (BOERatioCalc >= 450000 && BOERatioCalc < 500000) {
    price_site_licence = 350000 * industryMultiplier;
  }
  if (BOERatioCalc >= 500000 && BOERatioCalc < 550000) {
    price_site_licence = 370000 * industryMultiplier;
  }
  if (BOERatioCalc >= 550000 && BOERatioCalc < 600000) {
    price_site_licence = 390000 * industryMultiplier;
  }
  if (BOERatioCalc >= 600000 && BOERatioCalc < 650000) {
    price_site_licence = 410000 * industryMultiplier;
  }
  if (BOERatioCalc >= 650000 && BOERatioCalc < 700000) {
    price_site_licence = 430000 * industryMultiplier;
  }
  if (BOERatioCalc >= 700000 && BOERatioCalc < 750000) {
    price_site_licence = 450000 * industryMultiplier;
  }
  if (BOERatioCalc >= 750000 && BOERatioCalc < 800000) {
    price_site_licence = 470000 * industryMultiplier;
  }
  if (BOERatioCalc >= 800000 && BOERatioCalc < 850000) {
    price_site_licence = 490000 * industryMultiplier;
  }
  if (BOERatioCalc >= 850000 && BOERatioCalc < 900000) {
    price_site_licence = 510000 * industryMultiplier;
  }
  if (BOERatioCalc >= 900000 && BOERatioCalc < 950000) {
    price_site_licence = 530000 * industryMultiplier;
  }
  if (BOERatioCalc >= 950000 && BOERatioCalc < 1000000) {
    price_site_licence = 550000 * industryMultiplier;
  }

  if (BOERatioCalc > 960000 || (selectedBusinessSize == 3)) {
    price_site_licence = 550000 * industryMultiplier;
  }

    $("#price_site_licence").text(price_site_licence.toLocaleString('en'));


var geoViewerCheckbox = document.querySelector('input[id="CheckboxGeoViewer"]');
if (geoViewerCheckbox.checked === true) {
  geoviewerPrice = parseInt(geoViewerCheckbox.value) 
  geoviewerPriceWithDiscount = geoviewerPrice * ((100-$("#Custom_Discount").val()) / 100)
  $("#price_geo_viewer").text(geoviewerPrice.toLocaleString('en'));
  console.log(geoviewerPrice)
}
else {
  geoviewerPrice = 0
  $("#price_geo_viewer").text(geoviewerPrice.toLocaleString('en'));
}
  
geoviewerPriceWithDiscount_SiteLicence = 0
var geoViewerCheckbox_SiteLicence = document.querySelector('input[id="CheckboxGeoViewer_SiteLicence"]');
if (geoViewerCheckbox_SiteLicence.checked === true) {
  geoviewerPrice_SiteLicence = parseInt(geoViewerCheckbox_SiteLicence.value) 
  geoviewerPriceWithDiscount_SiteLicence = geoviewerPrice_SiteLicence * ((100-$("#Custom_Discount_Site_Licence").val()) / 100)
  $("#price_geo_viewer_SiteLicence").text(geoviewerPrice_SiteLicence.toLocaleString('en'));
  console.log(geoviewerPrice_SiteLicence)
}
else {
  geoviewerPrice_SiteLicence = 0
  $("#price_geo_viewer_SiteLicence").text(geoviewerPrice_SiteLicence.toLocaleString('en'));
}


discount_dollars_site_licence =  (price_site_licence + geoviewerPrice_SiteLicence) * ($("#Custom_Discount_Site_Licence").val() / 100);
$("#price_Custom_Discount_site_licence").text(discount_dollars_site_licence.toLocaleString('en'));

if ($("#Custom_Discount_Site_Licence").val() === "0" || $("#Custom_Discount_Site_Licence").val() === null || $("#Custom_Discount_Site_Licence").val() === "") {
    $("#dollar_sign_price_custom_discount_site_licence").text("$");
}
else {
  $("#dollar_sign_price_custom_discount_site_licence").text("-$");
}



    SingleYearSubscriptionSiteLicence = price_site_licence + geoviewerPrice_SiteLicence - discount_dollars_site_licence;
    $("#price_SingleYearSubscription_site_licence").text(SingleYearSubscriptionSiteLicence.toLocaleString('en'));


    multi_year_discount_dollars_site_licence = SingleYearSubscriptionSiteLicence * ($("#MultiYearDiscountCoreAppSoftware_discountSiteLicence").val() / 100);
    $("#price_MultiYearDiscountCoreAppSoftwareSiteLicence").text(multi_year_discount_dollars_site_licence.toLocaleString('en'));

    if ($("#MultiYearDiscountCoreAppSoftware_discountSiteLicence").val() === "0" || $("#MultiYearDiscountCoreAppSoftware_discountSiteLicence").val() === null || $("#MultiYearDiscountCoreAppSoftware_discountSiteLicence").val() === "") {
        $("#dollar_sign_price_multi_year_discount_site_licence").text("$");
    }
    else {
      $("#dollar_sign_price_multi_year_discount_site_licence").text("-$");
    }

    TotalCoreAppSoftwareComponentCostSiteLicence = SingleYearSubscriptionSiteLicence - multi_year_discount_dollars_site_licence;
    $("#TotalCoreAppSoftwareComponentCostSiteLicence").text(TotalCoreAppSoftwareComponentCostSiteLicence.toLocaleString('en'));

    $("#priceBOE").text(BOERatioCalc.toLocaleString('en'));
  //software
  var discount_software = ((100 - $("#licence_discount").val() ) / 100);


  //Calculate licence per user price
  var number_of_users = $("#number_of_users").val();

  TotalCostBasedonNumberofUsers = prices_per_user[number_of_users] * industryMultiplier;



  $("#price_licence").text(TotalCostBasedonNumberofUsers.toLocaleString('en'));
//Output table number of users
  var SiteLicenceorNumberofUsersOutputTable = $("#number_of_users").val();
  $("#SiteLicenceorNumberofUsersOutputTable").text(SiteLicenceorNumberofUsersOutputTable.toLocaleString('en'));

if (selectedPerUserorSitePricing == 1 || selectedPerUserorSitePricing === '') {
  if (SiteLicenceorNumberofUsersOutputTable == 1) {
    $("#SiteLicenceorNumberofUsersOutputTable").text(SiteLicenceorNumberofUsersOutputTable + " user");
  }
  else {
  $("#SiteLicenceorNumberofUsersOutputTable").text(SiteLicenceorNumberofUsersOutputTable + " users");
  }
}
else if (selectedPerUserorSitePricing == 2) {
  $("#SiteLicenceorNumberofUsersOutputTable").text('Unlimited users')
}



//Calc depending on the Software table is selected for the price calculation
price_licenceOutputTable = TotalCostBasedonNumberofUsers + price_site_licence;
$("#price_licenceOutputTable").text(price_licenceOutputTable.toLocaleString('en'));







  // custom discount calc
  discount_dollars =  (TotalCostBasedonNumberofUsers + geoviewerPrice) * ($("#Custom_Discount").val() / 100);
  $("#price_Custom_Discount").text(discount_dollars.toLocaleString('en'));
  $("#price_Custom_DiscountOutputTable").text(discount_dollars.toLocaleString('en'));

//Calculating depending on which table for Software price is selected
price_Custom_DiscountOutputTable = discount_dollars + discount_dollars_site_licence;
$("#price_Custom_DiscountOutputTable").text(price_Custom_DiscountOutputTable.toLocaleString('en'));


  if (($("#Custom_Discount").val() === "0" || $("#Custom_Discount").val() === null || $("#Custom_Discount").val() === "") && selectedPerUserorSitePricing == 1  ) {
      $("#dollar_sign_price_custom_discount").text("$");
      $("#dollar_sign_price_custom_discountOutputTable").text("$");

  }
  else {
    $("#dollar_sign_price_custom_discount").text("-$");
    $("#dollar_sign_price_custom_discountOutputTable").text("-$");
  }

// adding minus
  if (($("#Custom_Discount_Site_Licence").val() === "0" || $("#Custom_Discount_Site_Licence").val() === null || $("#Custom_Discount_Site_Licence").val() === "")  && selectedPerUserorSitePricing == 2 ) {
      $("#dollar_sign_price_custom_discount_site_licence").text("$");
      $("#dollar_sign_price_custom_discountOutputTable").text("$");

  }
  else {
    $("#dollar_sign_price_custom_discount_site_licence").text("-$");
    $("#dollar_sign_price_custom_discountOutputTable").text("-$");
  }


  // var geoViewerCheckbox_SiteLicence = document.querySelectorAll('input[id^="CheckboxGeoViewer_SiteLicense"]');
  // for (var checkbox of geoViewerCheckbox_SiteLicence) {
  //   if (checkbox.checked === true) {
  //     geoviewerPrice_SiteLicence = parseInt(checkbox.value) 
  //     geoviewerPriceWithDiscount_SiteLicence = geoviewerPrice_SiteLicence * ((100-$("#Custom_Discount_Site_Licence").val()) / 100)
  //     $("#price_geo_viewer_SiteLicence").text(geoviewerPrice.toLocaleString('en'));
  //   }
  //   else {
  //     geoviewerPrice_SiteLicence = 0
  //     $("#price_geo_viewer_SiteLicence").text(geoviewerPrice.toLocaleString('en'));
  //   }
  // }


custom_DiscountOutputTable = parseInt($("#Custom_Discount").val()) + parseInt($("#Custom_Discount_Site_Licence").val());
$("#Custom_DiscountOutputTable").text(custom_DiscountOutputTable);






  SingleYearSubscriptionCost = TotalCostBasedonNumberofUsers + geoviewerPrice - discount_dollars;
  $("#price_SingleYearSubscription").text(SingleYearSubscriptionCost.toLocaleString('en'));
  $("#price_SingleYearSubscriptionOutputTable").text(SingleYearSubscriptionCost.toLocaleString('en'));

//Calc software total depending on the table chosen
price_SingleYearSubscriptionOutputTable = SingleYearSubscriptionCost + SingleYearSubscriptionSiteLicence;
$("#price_SingleYearSubscriptionOutputTable").text(price_SingleYearSubscriptionOutputTable.toLocaleString('en'));

// Multi Year Discount Calculation

 multi_year_discount_dollars =  SingleYearSubscriptionCost * ($("#MultiYearDiscountCoreAppSoftware_discount").val() / 100);
 $("#price_MultiYearDiscountCoreAppSoftware").text(multi_year_discount_dollars.toLocaleString('en'));
 $("#price_MultiYearDiscountCoreAppSoftwareOutputTable").text(multi_year_discount_dollars.toLocaleString('en'));



 if (($("#MultiYearDiscountCoreAppSoftware_discount").val() === "0" || $("#MultiYearDiscountCoreAppSoftware_discount").val() === null || $("#MultiYearDiscountCoreAppSoftware_discount").val() === "" ) && selectedPerUserorSitePricing == 1 ) {
     $("#dollar_sign_price_multi_year_discount").text("$");
     $("#dollar_sign_price_multi_year_discountOutputTable").text("$");
 }
 else {
   $("#dollar_sign_price_multi_year_discount").text("-$");
   $("#dollar_sign_price_multi_year_discountOutputTable").text("-$");
 }





  //Calc Discount based on the software table selectedIndustry

price_MultiYearDiscountCoreAppSoftwareOutputTable = multi_year_discount_dollars + multi_year_discount_dollars_site_licence;
$("#price_MultiYearDiscountCoreAppSoftwareOutputTable").text(price_MultiYearDiscountCoreAppSoftwareOutputTable.toLocaleString('en'));


MultiYearDiscountCoreAppSoftware_discount_percent_OutputTable = parseInt($("#MultiYearDiscountCoreAppSoftware_discount").val()) + parseInt($("#MultiYearDiscountCoreAppSoftware_discountSiteLicence").val());
$("#MultiYearDiscountCoreAppSoftware_discountOutputTable").text(MultiYearDiscountCoreAppSoftware_discount_percent_OutputTable);

// total eva software component cost
 TotalCoreAppSoftwareComponentCost = SingleYearSubscriptionCost - multi_year_discount_dollars ;
$("#TotalCoreAppSoftwareComponentCost").text(TotalCoreAppSoftwareComponentCost.toLocaleString('en'));
$("#TotalCoreAppSoftwareComponentCostOutputTable").text(TotalCoreAppSoftwareComponentCost.toLocaleString('en'));


//Calc total software depending on the chosen tablebutton
 TotalCoreAppSoftwareComponentCostOutputTable = TotalCoreAppSoftwareComponentCost + TotalCoreAppSoftwareComponentCostSiteLicence;
 $("#TotalCoreAppSoftwareComponentCostOutputTable").text(TotalCoreAppSoftwareComponentCostOutputTable.toLocaleString('en'));

  //dataset

  //console.log (markedCheckbox);

  //checkboxID = "#" + "CheckedMontney";
  //var checkBoxPair = document.querySelectorAll(checkbox.id);
  var slider = document.getElementById("discountRange");
  var output = document.getElementById("boeDiscountValue");
  output.innerHTML = slider.value;
  
  slider.oninput = function() {
    output.innerHTML = this.value;
  }



// Pre- calculation of production rate discount based on BOE/D
// This ensures the discounts only work for E&P

// ***** This section needs to be improved with manual override
if (selectedIndustry == 2) {
  let discount;
  if (BOERatioCalc == 0) {
    discount = 50;
  }    
  if (BOERatioCalc > 0 && BOERatioCalc <= 5000) {
    discount = 40;
  }
  if (BOERatioCalc > 5000 && BOERatioCalc <= 10000) {
    discount = 30;
  }
  if (BOERatioCalc > 10000 && BOERatioCalc <= 15000) {
    discount = 20;
  }
  if (BOERatioCalc > 15000 && BOERatioCalc <= 20000) {
    discount = 10;
  }
  if (BOERatioCalc > 20000) {
    discount = 0;
  } 
  $("#boeSuggestedDiscount").text(discount)
}
else {
  $("#boeSuggestedDiscount").text(0)
}
// ***** This section needs to be improved with manual override
// Production rate discount slider logic


boeDiscountValue = $("#boeDiscountValue").text()
slider_discount_decimal = (100 - boeDiscountValue)/100





//console.log(geoViewerCheckbox)


  var markedCheckbox = document.querySelectorAll('input[id^="Checked"]');
  //console.log(markedCheckbox)
  var datasets_price = 0;
  var chosen_datasets = "";
  chosen_datasets_price = 0;
  var discount_dataset = ((100 - $("#dataset_discount").val() ) / 100);
  var datasetsWithPrices = [];
  var pairOfDatasetsPrice = 0;
  var datasetsCounter = 0;
  var petroPhysics_sum = 0;

  var chosen_base_geo_datasets = "";
  chosen_base_geo_datasets_price = 0
  var chosen_datasets_array = []
  var chosen_dataset_name_obj = {}

  for (var checkbox of markedCheckbox) {
    if (checkbox.checked === true) {
      datasets_price = parseInt(datasets_price) + parseInt(checkbox.value) * industryMultiplier * slider_discount_decimal;
      datasets_price_with_discount = datasets_price * discount_dataset;
      elementID = "#" + checkbox.id + "Price";
      $(elementID).css('visibility', 'visible');
      
      // Don't discount PetroPhysics
      if (checkbox.id.includes("PetroPhysics")) {
        slider_discount_decimal = 1       
      }
      //dataset price to label assignment
      $(elementID).text("$" + (parseInt(checkbox.value) * slider_discount_decimal * industryMultiplier).toLocaleString('en'));

      // Dataset Calcs
      chosen_datasets = chosen_datasets +  "\n" + checkbox.id.replace("Checked","");
      chosen_datasets_price = chosen_datasets_price +  "\n" + "$" + parseInt(checkbox.value) * industryMultiplier.toLocaleString('en') * slider_discount_decimal;
     
      petroPhysics_sum = parseInt(petroPhysics_sum) + parseInt(checkbox.value);
      chosen_dataset_price_with_discounts = parseInt(checkbox.value) * industryMultiplier.toLocaleString('en') * slider_discount_decimal
      
      // Calculate discounts
      chosen_dataset_name = checkbox.id.replace("Checked","")
      chosen_base_geo_datasets = chosen_base_geo_datasets +  "\n" + chosen_dataset_name + " " + chosen_dataset_price_with_discounts;

      const chosen_dataset_name_obj = {
        name: '',
        price: ''
      };
      const list_of_chosen_datasets = Object.create(chosen_dataset_name_obj);

      list_of_chosen_datasets.name = chosen_dataset_name
      list_of_chosen_datasets.price = chosen_dataset_price_with_discounts

      chosen_datasets_array.push(list_of_chosen_datasets);
      
      //console.log(chosen_datasets_array)
        //chosen_datasets_obj.push({num : 3, app:'helloagain_again',message:'yet another message'});
      

      datasetsCounter += 1;
      
    }
      else if (checkbox.checked === false) {
        elementID = "#" + checkbox.id + "Price";
        $(elementID).css('visibility', 'hidden');


        
    }
    
  }

// New piece data discount

// 1. to calculate pair price of checked Base + 3D
// 2. then sort total prices ascending
// 3. apply 10$ discount to the 2nd, 20% to 3rd, etc, up to 50%
// 4. display discount in % and in $ and total

// Calculate price of a pair and apply discount
dataPairPriceCalc (chosen_datasets_array)

// Calculate total amount for data group
dataGroupPriceCalc(chosen_datasets_array)

// Nullify % $ and total group price if the play is unselected
nullifyDataGroup(chosen_datasets_array)


// Nullifying 
function nullifyDataGroup(chosen_datasets_array) {
  // iterate through datasets and assign 0 if the dataset is not chosen
  chosen_group_names = []
  for (resource_play_num in resource_plays) {
    
    play = resource_plays[resource_play_num]
    var chosenGroupPlay = chosen_datasets_array.filter((chosen_datasets_array) => {
      return chosen_datasets_array.name.includes(play);     
    });
    // find chosen group name and create array of SELECTED plays
    if (chosenGroupPlay.length > 0) {
      chosen_group_names.push(play)
    }
  }
  
  // create an array of NOT SELCTED plays
  not_selected_plays = resource_plays
  for (group_name in chosen_group_names) {
    not_selected_plays = not_selected_plays.filter(function(item) {
      return item !== chosen_group_names[group_name]
    })    
  }

  // Nullify NOT selected discounts %, $ and total
  for (item in not_selected_plays) {
    play = not_selected_plays[item]

    discountPercentElementId = "#" + play + "BaseGeoTotalDiscountPercent"
    $(discountPercentElementId).text('0');

    discountDollarElementId = "#" + play + "BaseGeoTotalDiscountDollar"
    $(discountDollarElementId).text('0');

    discountTotalGroupPriceElementId = "#" + play + "BaseGeoTotalPrice"
    $(discountTotalGroupPriceElementId).text('0');

    discountSubtotalGroupPriceElementId = "#" + play + "BaseGeoSubtotalTotalPrice"
    $(discountSubtotalGroupPriceElementId).text('0');
  }
  

  
}

function dataPairPriceCalc (chosen_datasets_array) {
  chosen_pairs_array = []
  for (resource_play_num in resource_plays) {
    data_pair_price = 0
    play = resource_plays[resource_play_num]

    // take only given play data pair, remove petro data
    var filteredPlays = chosen_datasets_array.filter((chosen_datasets_array) => {
      return chosen_datasets_array.name.includes(play);     
    });   
    var filteredPlaysNoPetro = filteredPlays.filter((filteredPlays) => {
      return !filteredPlays.name.includes('PetroPhysics');     
    });
    
    // get rid of empty arrays
    if (filteredPlaysNoPetro.length > 0) {
      // Calculate price of base + geo
      for (dataset in filteredPlaysNoPetro) {
        data_pair_price = data_pair_price + filteredPlaysNoPetro[dataset].price
      }
      data_pair_name = filteredPlaysNoPetro[0].name.replace('3d','')
      
      // Push chosen pair name and price to array to calculate discount further
      const dataset_pairs_obj = {
        name:'',
        price: ''
      }
      const dataset_pairs = Object.create(dataset_pairs_obj);
      dataset_pairs.name = data_pair_name
      dataset_pairs.price = data_pair_price
  
      chosen_pairs_array.push(dataset_pairs);

    }
  }
  dataPairDiscountCalc(chosen_pairs_array)
}


/// Calculate discount
function dataPairDiscountCalc(chosen_pairs_array) {
  // data discounts array
  discounts = [
    0, 10, 20, 30, 40, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50
  ]
  // sort chosen pair array to apply discounts
  sorted_chosen_pairs = chosen_pairs_array.sort((a, b) => a.price > b.price ? -1 : 1);
  
  
  for (pair_num in sorted_chosen_pairs) {
    //// Variable assignments
    // dataset pair name
    data_pair_name = sorted_chosen_pairs[pair_num].name
  
    // price of a pair of datasets
    data_pair_price = sorted_chosen_pairs[pair_num].price
    
    // discounts in % and $
    discount_data_pair_percent = discounts[pair_num]
    discount_data_pair_dollar = data_pair_price * discount_data_pair_percent / 100
  
    // price of pair datasets with applied discount
    pair_price_with_disc = data_pair_price * (100 - discount_data_pair_percent) / 100
    ////
    
    //// Assign variable to the respected element on the page
    
    discountPercentElementId = "#" + data_pair_name + "BaseGeoTotalDiscountPercent"
    $(discountPercentElementId).text(discount_data_pair_percent.toLocaleString('en'));
    
    discountDollarElementId = "#" + data_pair_name + "BaseGeoTotalDiscountDollar"
    $(discountDollarElementId).text(discount_data_pair_dollar.toLocaleString('en'));
    
  }

}
  
// Calculate the data group price 
function dataGroupPriceCalc (chosen_datasets_array) {
  total_data_price = 0
  subtotal_data_price = 0
  total_discount_percent = 0
  total_discount_dollar = 0

  for (resource_play_num in resource_plays) {
    group_price = 0
    group_price_no_disc = 0
    play = resource_plays[resource_play_num]
    var chosenGroupPlay = chosen_datasets_array.filter((chosen_datasets_array) => {
      return chosen_datasets_array.name.includes(play);     
    });

    if (chosenGroupPlay.length > 0) {
      // calculating total price for each play group
      for (dataset in chosenGroupPlay) {
        group_price_no_disc = group_price_no_disc + chosenGroupPlay[dataset].price 
      }
      discountElementId = "#" + play + "BaseGeoTotalDiscountDollar"
      discount = parseInt($(discountElementId).text().replace(",",""))
      group_price = group_price_no_disc - discount

      dataGroupTotalPriceElementId = "#" + play + "BaseGeoTotalPrice"
      $(dataGroupTotalPriceElementId).text(group_price.toLocaleString('en'));

      //// Calculate total price of datasets
      total_data_price = total_data_price + group_price

      // Calc undiscounted price
      subtotal_data_price = subtotal_data_price + group_price_no_disc

      // Assigning subtotals
      subtotalGroupPrice = "#" + play + "BaseGeoSubtotalTotalPrice"
      $(subtotalGroupPrice).text(group_price_no_disc.toLocaleString('en'));

      // discount for data
      total_discount_dollar = total_data_price - subtotal_data_price
      total_discount_percent = (total_discount_dollar / subtotal_data_price) * 100
      total_discount_percent = total_discount_percent.toFixed(1)
    }    
  }
}

// New piece end
 
//// Need to nullify Total when nothing is selected
////



//
  //assigning values to elements
  $("#subtotal_datasets_price").text(subtotal_data_price.toLocaleString('en'));
  $("#total_discount_dollar").text(total_discount_dollar.toLocaleString('en'));
  $("#total_discount_percent").text(total_discount_percent.toLocaleString('en'));
  
  $("#datasets_price").text(total_data_price.toLocaleString('en'));
  $("#datasets_priceOutputTable").text(total_data_price.toLocaleString('en'));



//toggle switch

var discount_toggle_status = document.getElementById("toggle-discount").checked;


if (discount_toggle_status === true) {
  SingleYearSubscriptionDiscountDollars = total_data_price *  ($("#dataset_discount").val() / 100) ;
  $("#price_Custom_Discount_dataset").text(SingleYearSubscriptionDiscountDollars.toLocaleString('en'));
  $("#price_Custom_Discount_datasetOutputTable").text(SingleYearSubscriptionDiscountDollars.toLocaleString('en'));
  $("#discount_sign").text("% ");
  dataset_discountOutputTable = $("#dataset_discount").val();
  $("#dataset_discountOutputTable").text(dataset_discountOutputTable + '%');

 //console.log ('% ');
}

else {

  SingleYearSubscriptionDiscountDollars = parseInt($("#dataset_discount").val());
  console.log (typeof SingleYearSubscriptionDiscountDollars);
  $("#price_Custom_Discount_dataset").text(SingleYearSubscriptionDiscountDollars.toLocaleString('en'));
  $("#price_Custom_Discount_datasetOutputTable").text(SingleYearSubscriptionDiscountDollars.toLocaleString('en'));
  $("#discount_sign").text("$ ");
  $("#dataset_discountOutputTable").text('$');
}



  if ($("#dataset_discount").val() === "0" || $("#dataset_discount").val() === null || $("#dataset_discount").val() === "") {
      $("#dollar_sign_price_custom_discount_dataset").text("$");
        $("#dollar_sign_price_custom_discount_datasetOutputTable").text("$");
  }
  else {
    $("#dollar_sign_price_custom_discount_dataset").text("-$");
    $("#dollar_sign_price_custom_discount_datasetOutputTable").text("-$");


  }


  dataset_multi_year_discount_percent_OutputTable = $("#dataset_multi_year_discount").val();
 $("#dataset_multi_year_discountOutputTable").text(dataset_multi_year_discount_percent_OutputTable);

  SingleYearSubscriptionCostDatasetWithDiscount = total_data_price - SingleYearSubscriptionDiscountDollars;
  $("#price_SingleYearSubscription_Dataset").text(SingleYearSubscriptionCostDatasetWithDiscount.toLocaleString('en'));
  $("#price_SingleYearSubscription_DatasetOutputTable").text(SingleYearSubscriptionCostDatasetWithDiscount.toLocaleString('en'));

 


  MultiYearSubscriptionCostDatasetDiscount =  SingleYearSubscriptionCostDatasetWithDiscount * ($("#dataset_multi_year_discount").val() / 100);
  $("#price_MultiYearDiscountDataset").text(MultiYearSubscriptionCostDatasetDiscount.toLocaleString('en'));
    $("#price_MultiYearDiscountDatasetOutputTable").text(MultiYearSubscriptionCostDatasetDiscount.toLocaleString('en'));

  if ($("#dataset_multi_year_discount").val() === "0" || $("#dataset_multi_year_discount").val() === null || $("#dataset_multi_year_discount").val() === "") {
      $("#dollar_sign_price_multi_year_discount_dataset").text("$");
        $("#dollar_sign_price_multi_year_discount_datasetOutputTable").text("$");
  }
  else {
    $("#dollar_sign_price_multi_year_discount_dataset").text("-$");
    $("#dollar_sign_price_multi_year_discount_datasetOutputTable").text("-$");
  }


  datasets_total_price_with_discount = SingleYearSubscriptionCostDatasetWithDiscount - MultiYearSubscriptionCostDatasetDiscount;
  $("#datasets_total_value").text(datasets_total_price_with_discount.toLocaleString('en'));
  $("#datasets_total_valueOutputTable").text(datasets_total_price_with_discount.toLocaleString('en'));





  //
  // MIDSTREAM SECTION
  //

  var midstreamCheckboxes = document.querySelectorAll('input[id^="checkbox_midstream"]');
  single_year_midstream = 0
  for (var midstreamCheckbox of midstreamCheckboxes) {
    if (midstreamCheckbox.checked === true) {
      midstream_item_price = parseFloat(midstreamCheckbox.value)
      single_year_midstream = single_year_midstream + midstream_item_price
    }
    else {
      midstream_item_price = 0
    }
    midstream_item_price_element_id = "#" + midstreamCheckbox.id.replace("checkbox_", "") + "_undiscounted_price";
    $(midstream_item_price_element_id).text(midstream_item_price.toLocaleString('en'));
  }

  $("#midstream_undiscounted_total_price").text(single_year_midstream.toLocaleString('en'));

  //toggle switch

  var midstream_discount_toggle_status = document.getElementById("toggle-discount_midstream").checked;

  // depending on discount in % or in $
  if (midstream_discount_toggle_status === true) {
    custom_discount_midstream = single_year_midstream *  ($("#dataset_discount_midstream").val() / 100) ;
    $("#price_custom_discount_midstream").text(custom_discount_midstream.toLocaleString('en'));
    $("#discount_sign_midstream ").text("% ".toLocaleString('en'));
  }
  else {
    custom_discount_midstream = $("#dataset_discount_midstream").val()
    $("#price_custom_discount_midstream").text(custom_discount_midstream.toLocaleString('en'));
    $("#discount_sign_midstream ").text("$ ".toLocaleString('en'));
  }

  midstream_single_year_after_custom_discount = single_year_midstream - custom_discount_midstream
  $("#price_SingleYearSubscription_midstream").text(midstream_single_year_after_custom_discount.toLocaleString('en'));

  midstream_multi_year_discount = $("#midstream_multi_year_discount").val()
  midstream_multi_year_discount = midstream_single_year_after_custom_discount * (midstream_multi_year_discount / 100)
  $("#price_MultiYearDiscountMidstream").text(midstream_multi_year_discount.toLocaleString('en'));

  midstream_total_price = midstream_single_year_after_custom_discount - midstream_multi_year_discount
  $("#midstream_total_value").text(midstream_total_price.toLocaleString('en'));




  //
  // END MIDSTREAM SECTION
  //




 
  //price_TotalMultiYearDiscountPercentOutputTable
  $("#percent_MultiYearDiscountPercentOutputTable").text(dataset_multi_year_discount_percent_OutputTable.toLocaleString('en'));

  TotalMulti_Year_Discount_Output_Table = MultiYearSubscriptionCostDatasetDiscount + price_MultiYearDiscountCoreAppSoftwareOutputTable;   
  $("#price_TotalMultiYearDiscountOutputTable").text(TotalMulti_Year_Discount_Output_Table.toLocaleString('en'));

//creating a feature where if only one dataset chosen the volume discount is not applied. While the discount is being applied when 2 or more datasets are being chosen.
//the 3d Geo add-on is not considered a datapack so if a resource play is chosen and the 3d geo model is chosen they are not considered 2 data packs.
//this creatres the necessity to always identify the pair 'resource play' + '3d geo'
//creating an array to identify chosen dataset, identifying the item split by "\n" and slicing to remove the " " as the first item in the array

  Single_Year_Grand_Total_Value = SingleYearSubscriptionCostDatasetWithDiscount + SingleYearSubscriptionSiteLicence + SingleYearSubscriptionCost;
  $("#grand_total_value_single_yearOutputTable").text(Single_Year_Grand_Total_Value.toLocaleString('en'));

  Annual_Cost_1_Year_Contract=SingleYearSubscriptionCostDatasetWithDiscount + SingleYearSubscriptionSiteLicence + SingleYearSubscriptionCost;
  $("#Annual_Cost_1_Year_Contract").text(Annual_Cost_1_Year_Contract.toLocaleString('en'));

  total_percent_multi_year_discount = (parseInt(dataset_multi_year_discount_percent_OutputTable) + parseInt(MultiYearDiscountCoreAppSoftware_discount_percent_OutputTable)) / 2
  $("#percent_TotalMultiYearDiscountPercentOutputTable").text(total_percent_multi_year_discount.toLocaleString('en'));
  

  grand_total_value = TotalCoreAppSoftwareComponentCost + TotalCoreAppSoftwareComponentCostSiteLicence +  datasets_total_price_with_discount + midstream_total_price;
  $("#grand_total_value").text(grand_total_value.toLocaleString('en'));
  $("#grand_total_valueOutputTable").text(grand_total_value.toLocaleString('en'));
 

Internal_CoreApp_Software_Cut = (TotalCoreAppSoftwareComponentCostSiteLicence + TotalCoreAppSoftwareComponentCost) * 0.9;
$("#Internal_CoreApp_Software_Cut").text(Internal_CoreApp_Software_Cut.toLocaleString('en'));

Internal_DataProvider_Research_Cut = datasets_total_price_with_discount * 0.9;
$("#Internal_DataProvider_Research_Cut").text(Internal_DataProvider_Research_Cut.toLocaleString('en'));

VendorCo_total_value = Internal_CoreApp_Software_Cut + (0.1 * datasets_total_price_with_discount);
$("#VendorCo_total_value").text(VendorCo_total_value.toLocaleString('en'));

DataProvider_total_value = ((TotalCoreAppSoftwareComponentCostSiteLicence + TotalCoreAppSoftwareComponentCost) * 0.1) + Internal_DataProvider_Research_Cut;
$("#DataProvider_total_value").text(DataProvider_total_value.toLocaleString('en'));


$("#list_of_chosen_datasets").text(chosen_datasets);
$("#list_of_chosen_datasets_prices").text(chosen_datasets_price);



//generateHTMLTablePlays(chosen_datasets_array)
populateTablePlays(chosen_datasets_array)


}


//var datasetsWithPrices = [];



$(function()
 {
    $(".qty").on("change keyup",calculateTotal);
    $("#licence_discount").on("change keyup",calculateTotal);
    //$(".form-check-input").on("change keyup",calculateTotal);
    $("#dataset_discount").on("change keyup",calculateTotal);
    $("#number_of_years_discount").on("change keyup",calculateTotal);
    $("#Oil_in_bbld").on("change keyup",calculateTotal);
    $("#NGL_in_bbld").on("change keyup",calculateTotal);
    $("#Gas_in_Mcfd").on("change keyup",calculateTotal);
    $("#Custom_Discount").on("change keyup",calculateTotal);
    $("#Custom_DiscountOutputTable").on("change keyup",calculateTotal);
    $("#MultiYearDiscountCoreAppSoftware_discount").on("change keyup",calculateTotal);
    $("input").on("change keyup",calculateTotal);
    //$("#discountRange").on("change",calculateTotal);


});

//checked price labels for dataset visibility toggle
//Montney Price Label
var priceBaseLabelsVisibilityControl = 0;




//visibility button toggle
var visibilityControl = 0;
function changeInternalTablesVisibility() {
  if (visibilityControl == 0) {
    $("#internal_table1").css('visibility', 'visible');

    visibilityControl = 1;

  }
  else {
    $("#internal_table1").css('visibility', 'hidden');

    visibilityControl = 0;

  }
}

var visibilityControlOutputTable = 0;
function changeOutputTableVisibility() {
  if (visibilityControlOutputTable == 0) {
    $("#Output_table1").css('visibility', 'visible');


    visibilityControlOutputTable = 1;

  }
  else {
    $("#Output_table1").css('visibility', 'hidden');

    visibilityControlOutputTable = 0;

  }
}


$(function() {
  $('#toggle-discount').change(function() {
    $("#dataset_discount").val("0");

    calculateTotal(0);
  });
});





function populateTablePlays(chosen_datasets_array) {
  
  //document.getElementById('dynamic_table_plays').innerHTML = generateHTMLTablePlays(chosen_datasets_array); 
}

function generateHTMLTablePlays(chosen_datasets_array) {
    var tablePlaysHtml = '';
    for (val of chosen_datasets_array) {
      tablePlaysHtml += tablePlayHtmlGenerator(val.name, val.price);
              
    }
    
    return tablePlaysHtml;
}

function tablePlayHtmlGenerator(name, price){
  

  if (name.includes('PetroPhysics')) {
    discount_percent = discount_dollar = 0;
    total_price = price;
  }
  else {
    
    discountPercentElementId = "#" + name.replace("3d", "") + "BaseGeoTotalDiscountPercent"
    discount_percent = parseInt($(discountPercentElementId).text().replace(",",""))
    discount_dollar = price * discount_percent / 100
    total_price = price - discount_dollar
  }

  output = `
  <li class="list-group-item">
  <input type="text" class="editable" style="width: 1200px; text-align: left;" value="${name}">
  <input type="text" class="editabletotal" style="width: 120px; text-align: right;" value="$${price}">
</li>
<li class="list-group-item">
  <input type="text" class="discount" style="width: 1200px; text-align: right;" value="Discount ${discount_percent}%">
  <input type="text" class="discount" style="width: 100px; text-align: right;" value="-$${discount_dollar}">
</li>
<li class="list-group-item">
  <input type="text" class="editabletotal" style="width: 1200px; text-align: right;" value="Play Total">
  <input type="text" class="editabletotal" style="width: 120px; text-align: right;" value="$${total_price}">
</li>


`
  return output
}







$(document).ready(function(){
  $("#SiteLicencePricingTable").css('visibility', 'hidden');



}) ;
