(function () {
  "use strict";

  if (!window.firebase || !window.SAHAN_FIREBASE_CONFIG) {
    console.error("SAHAN Firebase configuration or SDK is missing.");
    return;
  }

  var app = firebase.apps.length ? firebase.app() : firebase.initializeApp(window.SAHAN_FIREBASE_CONFIG);
  var db = app.firestore();
  var fallbackImage = "./assets/scren%20logo.jpeg";
  var inventoryCacheKey = "sahan-public-inventory-v1";
  var inventoryCacheLifetime = 5 * 60 * 1000;

  function safeImageUrl(value) {
    if (!value) return fallbackImage;
    var source = String(value).trim();
    if (/^https?:\/\//i.test(source) ||
        /^data:image\/(webp|png|jpeg);base64,/i.test(source) ||
        /^(?:\.\/|\/)?assets\/[a-z0-9 _./%-]+\.(?:png|jpe?g|webp|gif)$/i.test(source)) {
      return source;
    }
    return fallbackImage;
  }

  function formatPrice(item) {
    var price = "$" + Number(item.price || 0).toLocaleString("en-US");
    if (item.type === "rental") return price + " / " + (item.duration || "maalintii");
    if (item.type === "course" && item.duration) return price + " / " + item.duration;
    return price;
  }

  function addIcon(parent, symbol) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("aria-hidden", "true");
    var use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttribute("href", "#" + symbol);
    svg.appendChild(use);
    parent.appendChild(svg);
  }

  function createImage(item, className) {
    var image = document.createElement("img");
    image.src = safeImageUrl(item.image);
    image.alt = item.name || "";
    image.loading = "lazy";
    if (className) image.className = className;
    return image;
  }

  function createVehicleCard(item, type) {
    var card = document.createElement("article");
    card.className = "vehicle-card";
    card.dataset.itemId = item.id;
    card.dataset.itemType = type;
    card.dataset.price = String(Number(item.price || 0));
    card.dataset.year = String(Number(item.year || 0));
    card.dataset.type = item.vehicleType || "";
    card.dataset.mileage = String(Number(item.mileage || 0));
    card.dataset.name = [item.name, item.vehicleType, item.year].filter(Boolean).join(" ");

    var imageWrap = document.createElement("div");
    imageWrap.className = "vehicle-image";
    imageWrap.appendChild(createImage(item));
    var tag = document.createElement("span");
    tag.className = "vehicle-tag";
    tag.textContent = item.tag || (type === "rental" ? "Kiraysi" : "La heli karo");
    imageWrap.appendChild(tag);
    var heart = document.createElement("button");
    heart.className = "heart";
    heart.type = "button";
    heart.setAttribute("aria-label", "Ku dar kuwa la jecel yahay");
    heart.setAttribute("aria-pressed", "false");
    addIcon(heart, "i-heart");
    imageWrap.appendChild(heart);
    card.appendChild(imageWrap);

    var body = document.createElement("div");
    body.className = "vehicle-body";
    var topline = document.createElement("div");
    topline.className = "vehicle-topline";
    var title = document.createElement(type === "rental" ? "h2" : "h3");
    title.className = "vehicle-title";
    title.textContent = item.name || "";
    var price = document.createElement("span");
    price.className = "vehicle-price";
    price.textContent = formatPrice(item);
    topline.append(title, price);
    body.appendChild(topline);

    var subtitle = document.createElement("p");
    subtitle.className = "vehicle-subtitle";
    subtitle.textContent = type === "sale"
      ? [item.year, item.vehicleType, item.transmission].filter(Boolean).join(" · ")
      : (item.description || "");
    if (type === "sale" || item.description) body.appendChild(subtitle);

    var metadata = document.createElement("div");
    metadata.className = type === "rental" ? "rental-perks" : "vehicle-meta";
    [type === "rental" ? item.seats && (item.seats + " kursi") : item.mileage && (Number(item.mileage).toLocaleString("en-US") + " km"),
      item.vehicleType, item.fuel, item.transmission, item.location]
      .filter(Boolean)
      .forEach(function (value, index) {
        var span = document.createElement("span");
        if (type === "rental" && index === 0) addIcon(span, "i-star");
        span.appendChild(document.createTextNode(String(value)));
        metadata.appendChild(span);
      });
    if (metadata.childElementCount) body.appendChild(metadata);

    var actions = document.createElement("div");
    actions.className = "vehicle-actions";
    var detailButton = document.createElement("button");
    detailButton.type = "button";
    detailButton.className = "btn";
    detailButton.dataset.itemDetail = "";
    detailButton.dataset.itemCategory = type;
    detailButton.textContent = type === "rental" ? "Kireyso hadda" : "Faahfaahin";
    actions.appendChild(detailButton);
    body.appendChild(actions);
    card.appendChild(body);
    return card;
  }

  function createAccessoryCard(item) {
    var card = document.createElement("article");
    card.className = "accessory-card";
    card.dataset.itemId = item.id;
    card.dataset.itemType = "accessory";
    card.dataset.accessory = [item.name, item.description, item.tag].filter(Boolean).join(" ").toLowerCase();
    card.appendChild(createImage(item));
    var body = document.createElement("div");
    body.className = "accessory-body";
    var title = document.createElement("h2");
    title.textContent = item.name || "";
    var description = document.createElement("p");
    description.textContent = item.description || "";
    var location = document.createElement("small");
    location.className = "item-location";
    location.textContent = item.location || "";
    var bottom = document.createElement("div");
    bottom.className = "accessory-bottom";
    var price = document.createElement("strong");
    price.textContent = formatPrice(item);
    var button = document.createElement("button");
    button.type = "button";
    button.className = "btn";
    button.dataset.itemDetail = "";
    button.dataset.itemCategory = "accessory";
    button.textContent = "Weydii";
    bottom.append(price, button);
    body.append(title, description);
    if (location.textContent) body.appendChild(location);
    body.appendChild(bottom);
    card.appendChild(body);
    return card;
  }

  function createCourseCard(item) {
    var card = document.createElement("article");
    card.className = "course-card";
    card.dataset.itemId = item.id;
    card.dataset.itemType = "course";
    var icon = document.createElement("div");
    icon.className = "course-icon";
    addIcon(icon, "i-car");
    var content = document.createElement("div");
    content.className = "course-content";
    var title = document.createElement("h2");
    title.textContent = item.name || "";
    var description = document.createElement("p");
    description.textContent = item.description || "";
    var list = document.createElement("ul");
    [item.tag, item.duration, item.location].filter(Boolean).forEach(function (value) {
      var entry = document.createElement("li");
      entry.textContent = value;
      list.appendChild(entry);
    });
    var footer = document.createElement("div");
    footer.className = "course-footer";
    var price = document.createElement("span");
    price.className = "course-price";
    price.textContent = formatPrice(item);
    var button = document.createElement("button");
    button.type = "button";
    button.className = "btn";
    button.dataset.itemDetail = "";
    button.dataset.itemCategory = "course";
    button.textContent = "Is-diiwaangeli";
    footer.append(price, button);
    content.append(title, description);
    if (list.childElementCount) content.appendChild(list);
    content.appendChild(footer);
    card.append(icon, content);
    return card;
  }

  function replaceGrid(id, items, renderItem, emptyText) {
    var grid = document.getElementById(id);
    if (!grid) return;
    grid.replaceChildren();
    grid.hidden = false;
    var loading = document.querySelector('[data-catalog-loading="' + id + '"]');
    if (loading) loading.hidden = true;
    items.forEach(function (item) { grid.appendChild(renderItem(item)); });
    if (!items.length && emptyText) {
      var empty = document.createElement("p");
      empty.className = "empty-state visible";
      empty.textContent = emptyText;
      grid.appendChild(empty);
    }
  }

  function readInventoryCache() {
    try {
      var cached = window.localStorage.getItem(inventoryCacheKey);
      if (!cached) return false;
      var parsed = JSON.parse(cached);
      if (!parsed || !Array.isArray(parsed.items) ||
          typeof parsed.savedAt !== "number" ||
          Date.now() - parsed.savedAt > inventoryCacheLifetime) return false;
      var items = parsed.items.filter(function (item) {
        return item && item.active === true &&
          ["sale", "rental", "accessory", "course"].includes(item.type);
      });
      renderCatalog(items);
      return true;
    } catch (error) {
      console.warn("Public inventory cache could not be read:", error);
      return false;
    }
  }

  function writeInventoryCache(items) {
    var fields = [
      "id", "type", "name", "price", "tag", "description", "year",
      "vehicleType", "mileage", "fuel", "transmission", "seats",
      "duration", "location", "active", "featured"
    ];
    var cachedItems = items.map(function (item) {
      var cached = {};
      fields.forEach(function (field) {
        if (item[field] !== undefined) cached[field] = item[field];
      });
      if (typeof item.image === "string" && !/^data:image\//i.test(item.image)) {
        cached.image = item.image;
      }
      return cached;
    });
    try {
      window.localStorage.setItem(inventoryCacheKey, JSON.stringify({
        savedAt: Date.now(),
        items: cachedItems
      }));
    } catch (error) {
      console.warn("Public inventory cache could not be saved:", error);
    }
  }

  function featured(items) {
    return items.filter(function (item) { return item.featured === true; });
  }

  function updateVehicleFilters(sales) {
    var types = Array.from(new Set(sales.map(function (item) {
      return String(item.vehicleType || "").trim();
    }).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b); });
    ["filter-type", "home-type"].forEach(function (id) {
      var select = document.getElementById(id);
      if (!select) return;
      var selected = select.value;
      var first = document.createElement("option");
      first.value = "";
      first.textContent = "Dhammaan noocyada";
      select.replaceChildren(first);
      types.forEach(function (type) {
        var option = document.createElement("option");
        option.value = type;
        option.textContent = type;
        select.appendChild(option);
      });
      select.value = types.includes(selected) ? selected : "";
    });

    var range = document.querySelector(".range-wrap input");
    if (range) {
      var oldMaximum = Number(range.max) || 200000;
      var maximum = Math.max(200000, ...sales.map(function (item) { return Number(item.mileage) || 0; }));
      var wasAtDefault = Number(range.value) === oldMaximum;
      range.max = String(maximum);
      if (wasAtDefault || Number(range.value) > maximum) range.value = String(maximum);
      document.getElementById("mileage-value").textContent = Number(range.value).toLocaleString("en-US") + " km";
    }
  }

  function renderCatalog(items) {
    var sales = items.filter(function (item) { return item.type === "sale"; });
    var rentals = items.filter(function (item) { return item.type === "rental"; });
    var accessories = items.filter(function (item) { return item.type === "accessory"; });
    var courses = items.filter(function (item) { return item.type === "course"; });

    replaceGrid("used-grid", sales, function (item) { return createVehicleCard(item, "sale"); });
    var count = document.getElementById("result-count");
    if (count) count.textContent = String(sales.length);
    var emptyState = document.getElementById("empty-state");
    if (emptyState) emptyState.classList.toggle("visible", sales.length === 0);
    updateVehicleFilters(sales);
    if (window.sahanApplyVehicleFilters) window.sahanApplyVehicleFilters();
    if (window.sahanSortVehicleCards) window.sahanSortVehicleCards();

    replaceGrid("rental-grid", rentals, function (item) { return createVehicleCard(item, "rental"); }, "Weli gaadhi kiro ah lama gelin.");
    replaceGrid("accessories-grid", accessories, createAccessoryCard, "Weli agab lama gelin.");
    replaceGrid("course-grid", courses, createCourseCard, "Weli koorso lama gelin.");

    replaceGrid("home-featured-cars", featured(sales), function (item) { return createVehicleCard(item, "sale"); });
    replaceGrid("home-featured-rentals", featured(rentals), function (item) { return createVehicleCard(item, "rental"); });
    replaceGrid("home-featured-accessories", featured(accessories), createAccessoryCard);

    if (window.sahanUpdateCarousel) {
      window.sahanUpdateCarousel(featured(sales.concat(rentals, accessories)).map(function (item) {
        var typeLabels = { sale: "Gaadhi iib ah", rental: "Gaadhi kiro ah", accessory: "Agab" };
        var routes = { sale: "used", rental: "rentals", accessory: "accessories" };
        var subtitle = item.type === "accessory"
          ? [item.description].filter(Boolean).join(" · ")
          : [item.year, item.vehicleType, item.transmission].filter(Boolean).join(" · ");
        var metadata = item.type === "rental"
          ? [item.seats && (item.seats + " kursi"), item.fuel, item.location].filter(Boolean)
          : item.type === "sale"
            ? [item.mileage && (Number(item.mileage).toLocaleString("en-US") + " km"), item.fuel, item.location].filter(Boolean)
            : [item.location].filter(Boolean);
        return {
          title: item.name || "",
          price: formatPrice(item),
          subtitle: subtitle,
          image: safeImageUrl(item.image),
          imageAlt: item.name || "Gaadhi",
          tag: item.tag || typeLabels[item.type],
          category: typeLabels[item.type],
          route: routes[item.type],
          linkText: item.type === "accessory" ? "Eeg agabka" : (item.type === "rental" ? "Eeg gawaadhida kirada" : "Eeg gawaadhida iibka"),
          metadata: metadata
        };
      }));
    }
  }

  readInventoryCache();

  function listenToPublicInventory() {
    db.collection("inventory").where("active", "==", true).onSnapshot(function (snapshot) {
      var items = snapshot.docs.map(function (doc) {
        return Object.assign({ id: doc.id }, doc.data());
      });
      writeInventoryCache(items);
      renderCatalog(items);
    }, function (error) {
      console.error("Public inventory listener failed:", error);
      if (window.sahanShowToast) window.sahanShowToast("Xogta Firestore lama soo rari karin; hubi internet-ka iyo Firestore Rules-ka.");
    });
  }

  db.enablePersistence({ synchronizeTabs: true }).then(listenToPublicInventory).catch(function (error) {
    if (error.code === "failed-precondition" || error.code === "unimplemented") {
      console.info("Firestore disk cache is unavailable in this browser:", error.code);
    } else {
      console.error("Firestore disk cache could not be enabled:", error);
    }
    listenToPublicInventory();
  });

  window.sahanSubmitRequest = async function (input) {
    if (!input || !["sale", "rental", "accessory", "course"].includes(input.type)) {
      throw new Error("Nooca codsiga lama aqoonsan.");
    }
    var customerName = String(input.customerName || "").trim();
    var phone = String(input.phone || "").trim();
    if (customerName.length < 2 || customerName.length > 100 || phone.length < 5 || phone.length > 32) {
      throw new Error("Magaca ama telefoonka sax ma aha.");
    }
    var requestedItems = Array.isArray(input.items) ? input.items : [];
    if (requestedItems.length && input.type !== "accessory") {
      throw new Error("Liiska alaabtu waxa uu ku habboon yahay codsiga agabka oo keliya.");
    }
    var message = String(input.message || "").trim();
    if (requestedItems.length) {
      var itemLines = requestedItems.map(function (item, index) {
        return (index + 1) + ". " + String(item.name || "").slice(0, 160) +
          " — " + String(item.price || "").slice(0, 100);
      });
      message = "Alaabta la doortay:\n" + itemLines.join("\n") +
        "\n\nFariinta macmiilka:\n" + message;
    }
    if (message.length > 1200) {
      var messageTooLong = new Error("Liiska alaabta iyo fariintu way dheeryihiin.");
      messageTooLong.code = "request/message-too-long";
      throw messageTooLong;
    }
    await db.collection("requests").add({
      type: input.type,
      customerName: customerName,
      phone: phone,
      message: message.slice(0, 1200),
      itemId: String(input.itemId || "").slice(0, 100),
      itemTitle: String(input.itemTitle || "").slice(0, 160),
      location: String(input.location || "").slice(0, 160),
      date: String(input.date || "").slice(0, 32),
      days: String(input.days || "").slice(0, 32),
      status: "new",
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
  };

  var requestSequence = 0;
  var successDismissTimer = null;
  document.getElementById("item-request-form").addEventListener("submit", async function (event) {
    event.preventDefault();
    var form = event.currentTarget;
    var button = form.querySelector("button[type=submit]");
    var overlay = document.getElementById("vehicle-detail");
    var dialog = overlay.querySelector(".vehicle-detail-dialog");
    var content = overlay.querySelector(".detail-content");
    var loading = document.getElementById("detail-request-loading");
    var success = document.getElementById("detail-request-success");
    var currentRequest = ++requestSequence;
    var requestType = document.getElementById("request-item-type").value;
    if (successDismissTimer !== null) {
      window.clearTimeout(successDismissTimer);
      successDismissTimer = null;
    }
    var startedAt = Date.now();
    button.disabled = true;
    overlay.dataset.requestPending = "true";
    dialog.classList.add("is-requesting");
    content.hidden = true;
    loading.hidden = false;
    success.hidden = true;
    try {
      var requestedItems = [];
      if (requestType === "accessory") {
        requestedItems = JSON.parse(document.getElementById("request-selected-items").value || "[]");
        if (!Array.isArray(requestedItems)) throw new Error("Liiska alaabta lama akhrin karo.");
        if (!requestedItems.length) {
          requestedItems = [{
            id: document.getElementById("request-item-id").value,
            name: document.getElementById("request-item-title").value,
            price: document.getElementById("detail-price").textContent.trim()
          }];
        }
      }
      var requestTitle = requestedItems.length > 1
        ? "Dalab agab (" + requestedItems.length + " items)"
        : requestedItems.length === 1 ? requestedItems[0].name : document.getElementById("request-item-title").value;
      await window.sahanSubmitRequest({
        type: requestType,
        itemId: requestedItems.length > 1 ? "" : (requestedItems.length === 1
          ? requestedItems[0].id
          : document.getElementById("request-item-id").value),
        itemTitle: requestTitle,
        items: requestedItems,
        customerName: document.getElementById("request-customer-name").value,
        phone: document.getElementById("request-customer-phone").value,
        message: document.getElementById("request-message").value
      });
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        var animationDuration = 3200;
        var animationRemainder = (Date.now() - startedAt) % animationDuration;
        var remainingAnimation = animationRemainder ? animationDuration - animationRemainder : 0;
        if (remainingAnimation) {
          await new Promise(function (resolve) { window.setTimeout(resolve, remainingAnimation); });
        }
      }
      if (requestType === "accessory" && window.sahanClearAccessoryCart) {
        window.sahanClearAccessoryCart();
      }
      form.reset();
      loading.hidden = true;
      success.hidden = false;
      success.querySelector("h2").focus();
      successDismissTimer = window.setTimeout(function () {
        if (currentRequest === requestSequence && !overlay.hidden && !success.hidden &&
            overlay.dataset.requestPending !== "true") {
          document.getElementById("detail-back").click();
        }
        if (currentRequest === requestSequence) successDismissTimer = null;
      }, 3000);
    } catch (error) {
      console.error("Item inquiry submission failed:", error);
      dialog.classList.remove("is-requesting");
      loading.hidden = true;
      content.hidden = false;
      if (window.sahanShowToast) {
        window.sahanShowToast(error && error.code === "request/message-too-long"
          ? "Liiska alaabta iyo fariintu way dheeryihiin. Ka saar item ama soo koob fariinta."
          : "Codsiga lama dirin. Hubi internet-ka oo mar kale isku day.");
      }
    } finally {
      delete overlay.dataset.requestPending;
      button.disabled = false;
    }
  });

  window.sahanVerifyCertificate = async function (verificationId) {
    var snapshot = await db.collection("certificates").doc(String(verificationId || "").toUpperCase()).get();
    if (!snapshot.exists) return null;
    var certificate = snapshot.data();
    if (!certificate.active) return null;
    return {
      studentName: String(certificate.studentName || ""),
      courseName: String(certificate.courseName || ""),
      issuedAt: String(certificate.issuedAt || "")
    };
  };
}());
