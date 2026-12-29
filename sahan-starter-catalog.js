(function () {
  "use strict";

  var location = "Hargeysa, Somaliland";
  var tag = "Qiyaas — hubi ka hor daabacaadda";
  var saleDescription = "Liis bilow ah oo qiimihiisu qiyaas yahay. Hubi helitaanka, sannadka, xaaladda iyo qiimaha dhabta ah ka hor daabacaadda.";
  var rentalDescription = "Qiime kiro oo maalinle ah oo qiyaas ah. Hubi gaadhiga, qiimaha iyo shuruudaha kirada ka hor daabacaadda.";
  var accessoryDescription = "Qiime tixraac ah oo qiyaas ah. Hubi nooca, tayada iyo qiimaha iibiyaha Hargeysa ka hor daabacaadda.";

  var saleCars = [
    ["Mitsubishi Pajero", 2018, 48000, "4x4", "Petrol"],
    ["Nissan Armada", 2018, 35000, "4x4", "Petrol"],
    ["Ford Ranger Double Cab", 2018, 31000, "Pickup", "Diesel"],
    ["Mitsubishi L200 Single Cab", 2017, 24500, "Pickup", "Diesel"],
    ["Hyundai Santa Fe", 2018, 28500, "SUV", "Petrol"],
    ["Kia Sorento", 2019, 23000, "SUV", "Petrol"],
    ["Ford Edge", 2018, 22000, "SUV", "Petrol"],
    ["Honda Jazz", 2019, 10500, "Hatchback", "Petrol"],
    ["Hyundai Elantra", 2018, 15500, "Sedan", "Petrol"],
    ["Nissan Altima", 2018, 14200, "Sedan", "Petrol"],
    ["Honda Accord", 2017, 15800, "Sedan", "Petrol"],
    ["Kia K5", 2017, 15000, "Sedan", "Petrol"],
    ["Mitsubishi Galant", 2018, 19500, "Sedan", "Petrol"],
    ["Honda Odyssey", 2018, 21000, "Minivan", "Petrol"],
    ["Kia Carnival", 2018, 22000, "Minivan", "Petrol"],
    ["Mitsubishi Xpander", 2017, 17500, "MPV", "Petrol"],
    ["Honda Freed", 2018, 14800, "MPV", "Petrol"],
    ["Nissan Urvan", 2017, 28000, "Van", "Diesel"],
    ["Mitsubishi Fuso Canter", 2016, 22500, "Truck", "Diesel"],
    ["Nissan Patrol", 2017, 32500, "4x4", "Petrol"],
    ["Nissan X-Trail", 2018, 19500, "SUV", "Petrol"],
    ["Nissan Navara Double Cab", 2018, 27000, "Pickup", "Diesel"],
    ["Nissan Note", 2019, 10500, "Hatchback", "Petrol"],
    ["Honda CR-V", 2018, 22000, "SUV", "Petrol"],
    ["Honda Fit", 2019, 10200, "Hatchback", "Petrol"],
    ["Hyundai Tucson", 2019, 19000, "SUV", "Petrol"],
    ["Hyundai Santa Fe", 2018, 21500, "SUV", "Petrol"],
    ["Kia Sportage", 2019, 18500, "SUV", "Petrol"],
    ["Mitsubishi Pajero", 2016, 22500, "4x4", "Petrol"],
    ["Lexus RX 350", 2017, 31000, "SUV", "Petrol"]
  ].map(function (row, index) {
    return {
      id: "starter-sale-" + String(index + 1).padStart(2, "0"),
      type: "sale",
      name: row[0],
      year: row[1],
      price: row[2],
      vehicleType: row[3],
      fuel: row[4],
      transmission: "Automatic",
      mileage: null,
      seats: null,
      duration: "",
      description: saleDescription,
      image: "",
      tag: tag,
      location: location,
      active: false,
      featured: false,
      verified: false,
      starterDraft: true
    };
  });

  var rentalCars = [
    ["Mitsubishi Pajero", 2018, 65, "4x4", "Petrol", 7],
    ["Nissan Armada", 2018, 90, "4x4", "Petrol", 7],
    ["Ford Ranger Double Cab", 2018, 55, "Pickup", "Diesel", 5],
    ["Ford Edge", 2018, 60, "SUV", "Petrol", 7],
    ["Hyundai Santa Fe", 2019, 45, "SUV", "Petrol", 5],
    ["Kia Sorento", 2018, 50, "SUV", "Petrol", 5],
    ["Honda Jazz", 2019, 25, "Hatchback", "Petrol", 5],
    ["Hyundai Elantra", 2018, 30, "Sedan", "Petrol", 5],
    ["Nissan Altima", 2018, 28, "Sedan", "Petrol", 5],
    ["Honda Accord", 2017, 32, "Sedan", "Petrol", 5],
    ["Kia K5", 2017, 30, "Sedan", "Petrol", 5],
    ["Mitsubishi Galant", 2018, 40, "Sedan", "Petrol", 5],
    ["Honda Odyssey", 2018, 45, "Minivan", "Petrol", 7],
    ["Kia Carnival", 2018, 48, "Minivan", "Petrol", 7],
    ["Mitsubishi Xpander", 2017, 40, "MPV", "Petrol", 7],
    ["Honda Freed", 2018, 35, "MPV", "Petrol", 7],
    ["Nissan Urvan", 2017, 75, "Van", "Diesel", 12],
    ["Nissan Patrol", 2017, 80, "4x4", "Petrol", 7],
    ["Nissan X-Trail", 2018, 45, "SUV", "Petrol", 5],
    ["Honda CR-V", 2018, 50, "SUV", "Petrol", 5]
  ].map(function (row, index) {
    return {
      id: "starter-rental-" + String(index + 1).padStart(2, "0"),
      type: "rental",
      name: row[0],
      year: row[1],
      price: row[2],
      vehicleType: row[3],
      fuel: row[4],
      transmission: "Automatic",
      mileage: null,
      seats: row[5],
      duration: "maalintii",
      description: rentalDescription,
      image: "",
      tag: tag,
      location: location,
      active: false,
      featured: false,
      verified: false,
      starterDraft: true
    };
  });

  var accessories = [
    ["Taayirro tayo leh", 85, "Taayirro cabbirro kala duwan leh oo gaadiidka ku habboon."],
    ["Batari gaadhi", 75, "Batariyo awood iyo cabbir kala duwan leh."],
    ["Saliidda matoorka", 12, "Saliid matoor oo nooca iyo viscosity-ga la hubinayo."],
    ["Shaandheeyaha saliidda", 10, "Shaandheeye saliid oo ku habboon noocyo kala duwan."],
    ["Bireegga hore", 35, "Qalabka bareegga; hubi model-ka gaadhiga ka hor iibka."],
    ["Nalalka hore", 55, "Nalal hore oo nooca iyo isku-xidhka la hubinayo."],
    ["Masaxayaasha muraayadda", 12, "Masaxayaal cabbirro kala duwan leh."],
    ["Spark plugs", 18, "Shumacyo matoor oo tirada iyo nooca la xaqiijinayo."],
    ["Alternator", 120, "Alternator; hubi model-ka iyo amperage-ga."],
    ["Starter motor", 95, "Starter motor; ku habboonaanta gaadhiga xaqiiji."],
    ["Shock absorbers", 70, "Qalabka nuugista gariirka; cabbirka xaqiiji."],
    ["Radiator", 110, "Radiator noocyo kala duwan; hubi model-ka."],
    ["Jaakadda gaadhiga", 30, "Jaakad gaadhi oo awoodda qaadista la hubinayo."],
    ["Kaamirada dashboard-ka", 45, "Kaamirada dashboard-ka iyo qalabkeeda."],
    ["Roogagga gudaha", 30, "Roogag cabbirro kala duwan leh oo gudaha gaadhiga ah."]
  ].map(function (row, index) {
    return {
      id: "starter-accessory-" + String(index + 1).padStart(2, "0"),
      type: "accessory",
      name: row[0],
      price: row[1],
      vehicleType: "",
      year: null,
      mileage: null,
      fuel: "",
      transmission: "",
      seats: null,
      duration: "",
      description: row[2] + " " + accessoryDescription,
      image: "",
      tag: tag,
      location: location,
      active: false,
      featured: false,
      verified: false,
      starterDraft: true
    };
  });

  var courses = [
    ["Heerka Hoose", 60, "4 toddobaad", "Tababarka aasaasiga ah ee barashada wadista, xeerarka waddada iyo badbaadada."],
    ["Heerka Sare", 90, "4 toddobaad", "Tababar dheeraad ah oo ku saabsan maaraynta gaadhiga iyo xaaladaha kala duwan ee waddada."]
  ].map(function (row, index) {
    return {
      id: "starter-course-" + String(index + 1).padStart(2, "0"),
      type: "course",
      name: row[0],
      price: row[1],
      duration: row[2],
      description: row[3] + " Qiimaha iyo jadwalku waa qiyaas; xaqiiji ka hor daabacaadda.",
      vehicleType: "",
      year: null,
      mileage: null,
      fuel: "",
      transmission: "",
      seats: null,
      image: "",
      tag: tag,
      location: location,
      active: false,
      featured: false,
      verified: false,
      starterDraft: true
    };
  });

  window.SAHAN_STARTER_CATALOG = saleCars.concat(rentalCars, accessories, courses);
}());
