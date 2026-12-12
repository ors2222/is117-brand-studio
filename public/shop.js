"use strict";

(() => {
  const stateKey = "blank-theory-demo-state";
  const sizes = ["S", "M", "L", "XL", "XXL"];
  const priceCents = 3500;
  const formatPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
  const storageError = document.querySelector("#storage-error");

  const showStorageError = (message) => {
    if (storageError) {
      storageError.textContent = message;
      storageError.hidden = false;
    } else {
      console.error(message);
    }
  };

  const intro = document.querySelector("#hybrid-intro");
  const introClose = document.querySelector("#hybrid-intro-close");
  const introShop = document.querySelector(".hybrid-intro-shop");
  if (intro && typeof intro.showModal === "function") {
    const dismissedKey = "blank-theory-hybrid-intro-dismissed";
    let dismissed = false;
    try {
      dismissed = sessionStorage.getItem(dismissedKey) === "true";
    } catch {
      // Session storage is optional for the introduction.
    }
    if (!dismissed) intro.showModal();
    const rememberDismissal = () => {
      try {
        sessionStorage.setItem(dismissedKey, "true");
      } catch {
        // Session storage is optional for the introduction.
      }
    };
    const dismissIntro = () => {
      if (intro.open) intro.close();
      rememberDismissal();
    };
    introClose?.addEventListener("click", dismissIntro);
    introShop?.addEventListener("click", dismissIntro);
    intro.addEventListener("cancel", (event) => {
      event.preventDefault();
      dismissIntro();
    });
    intro.addEventListener("click", (event) => {
      if (event.target === intro) dismissIntro();
    });
  }
  const menu = document.querySelector("#store-menu");
  const menuToggle = document.querySelector("#menu-toggle");
  const menuClose = document.querySelector("#menu-close");

  if (menu && menuToggle && menuClose) {
    menuToggle.addEventListener("click", () => {
      menu.showModal();
      menuToggle.setAttribute("aria-expanded", "true");
      menuClose.focus();
    });
    menuClose.addEventListener("click", () => menu.close());
    menu.addEventListener("click", (event) => {
      if (event.target === menu) menu.close();
    });
    menu.addEventListener("close", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.focus();
    });
  }

  const isReceipt = (receipt) =>
    receipt === null ||
    (receipt !== null &&
      typeof receipt === "object" &&
      typeof receipt.reference === "string" &&
      Number.isSafeInteger(receipt.totalCents) &&
      Array.isArray(receipt.items) &&
      receipt.items.every((size) => sizes.includes(size)));

  const isOrderHistory = (orders) =>
    Array.isArray(orders) &&
    orders.every((order) => order !== null && isReceipt(order));

  const readState = () => {
    try {
      const saved = localStorage.getItem(stateKey);
      if (saved === null) return { bag: [], receipt: null, orders: [] };
      const parsed = JSON.parse(saved);
      if (
        parsed === null ||
        typeof parsed !== "object" ||
        !Array.isArray(parsed.bag) ||
        !parsed.bag.every((size) => sizes.includes(size)) ||
        !isReceipt(parsed.receipt) ||
        (parsed.orders !== undefined && !isOrderHistory(parsed.orders))
      ) {
        throw new Error("The saved demo cart has an unsupported format.");
      }
      const orders =
        parsed.orders ?? (parsed.receipt === null ? [] : [parsed.receipt]);
      return {
        bag: parsed.bag,
        receipt: parsed.receipt ?? orders.at(-1) ?? null,
        orders,
      };
    } catch (error) {
      showStorageError(
        `The demo cart could not be read from this browser. ${error.message}`,
      );
      return null;
    }
  };

  let state = readState();

  const saveState = (nextState) => {
    try {
      localStorage.setItem(stateKey, JSON.stringify(nextState));
      return true;
    } catch (error) {
      showStorageError(
        `The demo cart could not be saved in this browser. ${error.message}`,
      );
      return false;
    }
  };

  const renderHeaderCount = () => {
    document.querySelectorAll(".bag-count").forEach((counter) => {
      counter.textContent = state === null ? "!" : String(state.bag.length);
    });
  };

  renderHeaderCount();

  const galleryImage = document.querySelector("#shirt-gallery-image");
  const viewLabel = document.querySelector("#view-label");
  const previousGalleryButton = document.querySelector("#gallery-prev");
  const nextGalleryButton = document.querySelector("#gallery-next");
  const galleryViewButtons = document.querySelectorAll(".gallery-view-button");
  const galleryViews = [
    {
      key: "front",
      src: "assets/white-tee-front.png",
      alt: "Front view of a blank white T-shirt",
      label: "Front view",
    },
    {
      key: "back",
      src: "assets/white-tee-back.png",
      alt: "Back view of a blank white T-shirt",
      label: "Back view",
    },
    {
      key: "model-one",
      src: "https://images.pexels.com/photos/18301882/pexels-photo-18301882/free-photo-of-young-brunette-man-in-loose-white-long-sleeved-t-shirt.jpeg?auto=compress&cs=tinysrgb&w=900&h=1350",
      alt: "A model wearing a roomy plain white T-shirt in a relaxed streetwear fit.",
      label: "Model 1",
    },
    {
      key: "model-two",
      src: "https://images.pexels.com/photos/10159280/pexels-photo-10159280.jpeg?auto=compress&cs=tinysrgb&w=900&h=1350",
      alt: "A second model wearing a roomy white T-shirt in a studio portrait.",
      label: "Model 2",
    },
  ];

  let activeGalleryIndex = 0;

  const renderGalleryView = (index) => {
    if (!galleryImage) return;
    activeGalleryIndex = (index + galleryViews.length) % galleryViews.length;
    const view = galleryViews[activeGalleryIndex];
    galleryImage.src = view.src;
    galleryImage.alt = view.alt;
    galleryImage.dataset.view = view.key;
    if (viewLabel) viewLabel.textContent = view.label;
    galleryViewButtons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.view === view.key),
      );
    });
  };

  previousGalleryButton?.addEventListener("click", () => {
    renderGalleryView(activeGalleryIndex - 1);
  });

  nextGalleryButton?.addEventListener("click", () => {
    renderGalleryView(activeGalleryIndex + 1);
  });

  galleryViewButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const index = galleryViews.findIndex(
        (view) => view.key === button.dataset.view,
      );
      if (index >= 0) renderGalleryView(index);
    });
  });

  const requestedView = new URLSearchParams(window.location.search).get("view");
  const requestedViewKey =
    requestedView === "model" ? "model-one" : requestedView;
  const requestedViewIndex = galleryViews.findIndex(
    (view) => view.key === requestedViewKey,
  );
  if (requestedViewIndex >= 0) renderGalleryView(requestedViewIndex);

  const form = document.querySelector("#product-form");
  if (form) {
    const sizeError = document.querySelector("#size-error");
    const bagStatus = document.querySelector("#bag-status");
    const bagItems = document.querySelector("#bag-items");
    const clearBag = document.querySelector("#clear-bag");
    const checkoutButton = document.querySelector("#checkout-button");
    const bagToast = document.querySelector("#bag-toast");
    const bagToastMessage = document.querySelector("#bag-toast-message");
    const bagToastDismiss = document.querySelector("#bag-toast-dismiss");
    const bagToastLink = bagToast.querySelector("a");
    const bagTotal = document.querySelector("#bag-total");
    const bagDialog = document.querySelector("#demo-bag");
    const bagOpen = document.querySelector("#bag-open");
    const bagClose = document.querySelector("#bag-close");
    let toastTimeout;

    const openBag = () => {
      hideBagToast();
      if (!bagDialog.open) bagDialog.showModal();
      bagClose.focus();
    };

    const hideBagToast = () => {
      window.clearTimeout(toastTimeout);
      bagToast.hidden = true;
    };

    const dismissBagToastAfterDelay = () => {
      if (bagToast.contains(document.activeElement)) {
        toastTimeout = window.setTimeout(dismissBagToastAfterDelay, 1000);
        return;
      }
      hideBagToast();
    };

    const showBagToast = (message) => {
      window.clearTimeout(toastTimeout);
      bagToastMessage.textContent = message;
      bagToast.hidden = false;
      toastTimeout = window.setTimeout(dismissBagToastAfterDelay, 4000);
    };

    const renderBag = () => {
      renderHeaderCount();
      clearBag.disabled = state === null || state.bag.length === 0;
      checkoutButton.disabled = state === null || state.bag.length === 0;
      bagTotal.textContent = `Fictional demo total: ${formatPrice.format(
        ((state?.bag.length ?? 0) * priceCents) / 100,
      )} USD`;
      bagItems.replaceChildren();

      sizes.forEach((size) => {
        const quantity = state?.bag.filter((item) => item === size).length ?? 0;
        if (!quantity) return;
        const item = document.createElement("li");
        item.className = "bag-item-row";
        const thumbnail = document.createElement("img");
        thumbnail.src = "assets/white-tee-front.png";
        thumbnail.alt = "Front view of a white T-shirt";
        thumbnail.width = 72;
        thumbnail.height = 88;
        const details = document.createElement("div");
        details.className = "bag-item-details";
        const name = document.createElement("p");
        name.className = "bag-item-name";
        name.textContent = "White T-shirt";
        const selection = document.createElement("p");
        selection.className = "checkout-product-meta";
        selection.textContent = `Size ${size} · Quantity ${quantity}`;
        const price = document.createElement("p");
        price.className = "bag-item-price";
        price.textContent = `${formatPrice.format(
          priceCents / 100,
        )} each · ${formatPrice.format(
          (priceCents * quantity) / 100,
        )} subtotal`;
        const quantityControls = document.createElement("div");
        quantityControls.className = "bag-quantity-controls";
        quantityControls.setAttribute("role", "group");
        quantityControls.setAttribute(
          "aria-label",
          `Quantity for size ${size}`,
        );

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.className = "bag-quantity-button";
        decrease.dataset.size = size;
        decrease.dataset.bagDelta = "-1";
        decrease.setAttribute(
          "aria-label",
          `Remove one size ${size} shirt from demo cart`,
        );
        decrease.textContent = "−";

        const quantityLabel = document.createElement("span");
        quantityLabel.className = "bag-quantity-value";
        quantityLabel.textContent = `Quantity ${quantity}`;

        const increase = document.createElement("button");
        increase.type = "button";
        increase.className = "bag-quantity-button";
        increase.dataset.size = size;
        increase.dataset.bagDelta = "1";
        increase.setAttribute(
          "aria-label",
          `Add one more size ${size} shirt to demo cart`,
        );
        increase.textContent = "+";

        quantityControls.append(decrease, quantityLabel, increase);
        details.append(name, selection, price, quantityControls);
        item.append(thumbnail, details);
        bagItems.append(item);
      });

      if (state === null) {
        bagStatus.textContent =
          "Your demo cart is unavailable because its saved data could not be read.";
      } else if (state.bag.length === 0) {
        bagStatus.textContent =
          "Your demo cart is empty. Choose a size to try it.";
      } else {
        bagStatus.textContent = `Your demo cart has ${state.bag.length} ${
          state.bag.length === 1 ? "item" : "items"
        }.`;
      }
    };

    if (state === null) {
      form.querySelectorAll("input, button").forEach((control) => {
        control.disabled = true;
      });
    }

    bagItems.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const button = target.closest("button[data-bag-delta]");
      if (!button || state === null) return;

      const size = button.dataset.size;
      const delta = Number(button.dataset.bagDelta);
      if (!sizes.includes(size) || ![-1, 1].includes(delta)) return;

      const nextBag = [...state.bag];
      if (delta > 0) {
        nextBag.push(size);
      } else {
        const index = nextBag.lastIndexOf(size);
        if (index < 0) return;
        nextBag.splice(index, 1);
      }

      const nextState = { ...state, bag: nextBag };
      if (!saveState(nextState)) return;
      state = nextState;
      renderBag();

      const quantity = state.bag.filter((item) => item === size).length;
      bagStatus.textContent = quantity
        ? `Size ${size} quantity changed to ${quantity}.`
        : `Size ${size} removed from your demo cart.`;

      const focusTarget = bagItems.querySelector(
        `button[data-size="${size}"][data-bag-delta="${delta}"]`,
      );
      if (focusTarget) {
        focusTarget.focus();
      } else {
        bagClose.focus();
      }
    });

    const productQuantity = form.querySelector("#product-quantity");
    form.querySelectorAll("[data-product-quantity]").forEach((button) => {
      button.addEventListener("click", () => {
        if (!productQuantity) return;
        const current = Number(productQuantity.value) || 1;
        productQuantity.value = String(
          Math.max(
            1,
            Math.min(20, current + Number(button.dataset.productQuantity)),
          ),
        );
        productQuantity.setCustomValidity("");
      });
    });
    productQuantity?.addEventListener("input", () =>
      productQuantity.setCustomValidity(""),
    );

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const selected = form.querySelector('input[name="size"]:checked');
      if (!selected || !sizes.includes(selected.value) || state === null) {
        sizeError.hidden = false;
        form.querySelectorAll('input[name="size"]').forEach((input) => {
          input.setAttribute("aria-invalid", "true");
        });
        form.querySelector('input[name="size"]').focus();
        return;
      }

      const quantityInput = form.querySelector("#product-quantity");
      const quantity = Number(quantityInput?.value ?? 1);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        if (quantityInput) {
          quantityInput.setCustomValidity("Choose a quantity from 1 to 20.");
          quantityInput.reportValidity();
          quantityInput.focus();
        }
        return;
      }
      quantityInput?.setCustomValidity("");
      sizeError.hidden = true;
      const nextState = {
        ...state,
        bag: [...state.bag, ...Array(quantity).fill(selected.value)],
      };
      if (!saveState(nextState)) return;
      state = nextState;
      renderBag();
      const confirmation = `Added ${quantity} white T-shirt${quantity === 1 ? "" : "s"} in size ${selected.value} to your demo cart.`;
      bagStatus.textContent = confirmation;
      showBagToast(confirmation);
    });

    form.addEventListener("change", () => {
      sizeError.hidden = true;
      form.querySelectorAll('input[name="size"]').forEach((input) => {
        input.removeAttribute("aria-invalid");
      });
    });

    bagToastDismiss.addEventListener("click", hideBagToast);
    bagToastLink.addEventListener("click", (event) => {
      event.preventDefault();
      openBag();
    });
    bagOpen.addEventListener("click", (event) => {
      event.preventDefault();
      openBag();
    });
    bagClose.addEventListener("click", () => bagDialog.close());
    bagDialog.addEventListener("close", () => bagOpen.focus());
    bagDialog.addEventListener("click", (event) => {
      if (event.target === bagDialog) bagDialog.close();
    });

    clearBag.addEventListener("click", () => {
      if (state === null) return;
      const nextState = { ...state, bag: [] };
      if (!saveState(nextState)) return;
      hideBagToast();
      state = nextState;
      renderBag();
      bagClose.focus();
    });

    checkoutButton.addEventListener("click", () => {
      if (state?.bag.length) window.location.assign("checkout.html");
    });

    renderBag();
    if (new URLSearchParams(window.location.search).get("openBag") === "true") {
      openBag();
    }
  } else {
    renderHeaderCount();
  }

  const checkoutForm = document.querySelector("#demo-checkout-form");
  if (checkoutForm) {
    const checkoutContent = document.querySelector("#checkout-content");
    const checkoutEmpty = document.querySelector("#checkout-empty");
    const checkoutItems = document.querySelector("#checkout-items");
    const checkoutTotal = document.querySelector("#checkout-total");
    const estimate = document.querySelector("#delivery-estimate");
    const zip = document.querySelector("#demo-zip");
    const receipt = document.querySelector("#checkout-receipt");
    const receiptMessage = document.querySelector("#receipt-message");
    const receiptReference = document.querySelector("#receipt-reference");
    const receiptTotal = document.querySelector("#receipt-total");
    const receiptItems = document.querySelector("#receipt-items");
    const checkoutShippingStep = document.querySelector(
      "#checkout-shipping-step",
    );
    const checkoutReviewStep = document.querySelector("#checkout-review-step");
    const checkoutStepStatus = document.querySelector("#checkout-step-status");
    const checkoutStepMarkers = document.querySelectorAll(
      "[data-checkout-step]",
    );
    const continueToReview = document.querySelector("#continue-to-review");
    const returnToShipping = document.querySelector("#return-to-shipping");
    const reviewItems = document.querySelector("#review-items");
    const reviewTotal = document.querySelector("#review-total");
    const locationCard = document.querySelector("#order-location-card");
    const locationPlace = document.querySelector("#order-location-place");
    const locationNote = document.querySelector("#order-location-note");
    const locationMarker = document.querySelector("#order-map-marker");
    let zipLocation = null;
    const clearHistory = document.querySelector("#clear-order-history");
    let activeCheckoutStep = "shipping";

    const renderReceipt = (message) => {
      if (!state?.receipt || !message) {
        receipt.hidden = true;
        return;
      }
      receipt.hidden = false;
      receiptMessage.textContent = message;
      receiptReference.textContent = state.receipt.reference;
      receiptItems.replaceChildren();
      const itemCounts = state.receipt.items.reduce((counts, size) => {
        counts[size] = (counts[size] ?? 0) + 1;
        return counts;
      }, {});
      Object.entries(itemCounts).forEach(([size, quantity]) => {
        const line = document.createElement("li");
        const unitPrice =
          state.receipt.unitPriceCents ??
          state.receipt.totalCents / state.receipt.items.length;
        line.textContent = `White T-shirt · Size ${size} · Quantity ${quantity} · ${formatPrice.format((quantity * unitPrice) / 100)}`;
        receiptItems.append(line);
      });
      receiptTotal.textContent = `${formatPrice.format(state.receipt.totalCents / 100)} USD`;
    };

    const renderHistory = () => {
      const list = document.querySelector("#order-history-list");
      const empty = document.querySelector("#order-history-empty");
      if (!list || !empty) return;
      list.replaceChildren();
      const orders = state?.orders ?? [];
      empty.hidden = orders.length > 0;
      orders
        .slice()
        .reverse()
        .forEach((order) => {
          const item = document.createElement("li");
          const reference = document.createElement("strong");
          reference.textContent = order.reference;
          const contents = document.createElement("p");
          contents.textContent = `${order.items.length} ${order.items.length === 1 ? "shirt" : "shirts"} · ${order.items.map((size) => `Size ${size}`).join(", ")}`;
          const total = document.createElement("p");
          total.className = "order-history-total";
          total.textContent = `Fictional total: ${formatPrice.format(order.totalCents / 100)} USD`;
          item.append(reference, contents, total);
          list.append(item);
        });
      if (clearHistory) clearHistory.disabled = orders.length === 0;
    };

    const createCheckoutItem = (size, quantity) => {
      const item = document.createElement("li");
      item.className = "checkout-product-line";
      const image = document.createElement("img");
      image.src = "assets/white-tee-front.png";
      image.alt = "White Blank Theory T-shirt";
      image.width = 96;
      image.height = 112;
      const details = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = "Blank Theory";
      const selection = document.createElement("p");
      selection.textContent = `Size ${size} · Quantity ${quantity}`;
      const price = document.createElement("p");
      price.className = "checkout-product-meta";
      price.textContent = `${formatPrice.format(priceCents / 100)} each · ${formatPrice.format((quantity * priceCents) / 100)}`;
      details.append(name, selection, price);
      item.append(image, details);
      return item;
    };

    const renderReview = () => {
      if (!reviewItems || !reviewTotal || !state) return;
      reviewItems.replaceChildren();
      sizes.forEach((size) => {
        const quantity = state.bag.filter((item) => item === size).length;
        if (!quantity) return;
        reviewItems.append(createCheckoutItem(size, quantity));
      });
      reviewTotal.textContent = `Fictional demo total: ${formatPrice.format((state.bag.length * priceCents) / 100)} USD`;
    };

    const lookupZipLocation = async (postalCode) => {
      zipLocation = null;
      estimate.textContent = "Looking up the approximate ZIP area…";
      try {
        const response = await fetch(
          "https://api.zippopotam.us/us/" + encodeURIComponent(postalCode),
          { headers: { Accept: "application/json" } },
        );
        if (!response.ok) throw new Error("ZIP lookup unavailable");
        const data = await response.json();
        const place = data.places?.[0];
        const latitude = Number(place?.latitude);
        const longitude = Number(place?.longitude);
        if (
          !place ||
          !Number.isFinite(latitude) ||
          !Number.isFinite(longitude)
        ) {
          throw new Error("ZIP lookup returned no mapped place");
        }
        zipLocation = {
          city: place["place name"],
          state: place["state abbreviation"] || place.state,
          latitude,
          longitude,
        };
        estimate.textContent =
          "Approximate ZIP area found. No shipping estimate or tracking is provided.";
      } catch {
        estimate.textContent =
          "The ZIP area lookup is unavailable right now. You can still complete this demo checkout.";
      }
    };

    const renderOrderLocation = () => {
      if (!locationCard) return;
      locationCard.hidden = false;
      const map = document.querySelector("#order-map");
      if (!zipLocation) {
        locationPlace.textContent = "Area lookup unavailable";
        locationNote.textContent =
          "The demo order is still recorded here. No map location or shipment tracking is available.";
        map.hidden = true;
        return;
      }
      locationPlace.textContent = zipLocation.city + ", " + zipLocation.state;
      locationNote.textContent =
        "Approximate ZIP area from Zippopotam.us. ZIP codes can cover more than one place; this is not a shipping route or live tracking.";
      // The map is a stylized local-area tile, centered on the ZIP result.
      // Only the returned city/state are geographic claims; the street shapes
      // are decorative and must not imply street-level precision.
      locationMarker.setAttribute("transform", "translate(200 105)");
      map.hidden = false;
      map.setAttribute(
        "aria-label",
        "Illustrative local-area map centered on " +
          zipLocation.city +
          ", " +
          zipLocation.state +
          "; street shapes are decorative, not live tracking",
      );
    };

    const setCheckoutStep = (step) => {
      activeCheckoutStep = step;
      const isShipping = step === "shipping";
      checkoutShippingStep.hidden = !isShipping;
      checkoutReviewStep.hidden = isShipping;
      checkoutStepMarkers.forEach((marker) => {
        const current = marker.dataset.checkoutStep === step;
        if (current) marker.setAttribute("aria-current", "step");
        else marker.removeAttribute("aria-current");
      });
      checkoutStepStatus.textContent = isShipping
        ? "Step 1 of 2: sample delivery details."
        : "Step 2 of 2: review your demo order.";
      (isShipping
        ? checkoutShippingStep.querySelector("h2")
        : checkoutReviewStep.querySelector("h2")
      ).focus();
    };

    const renderCheckout = () => {
      if (state === null) {
        checkoutContent.hidden = true;
        checkoutEmpty.hidden = false;
        renderReceipt();
        renderHistory();
        return;
      }
      checkoutContent.hidden = state.bag.length === 0;
      checkoutEmpty.hidden = state.bag.length > 0 || state.receipt !== null;
      checkoutItems.replaceChildren();
      sizes.forEach((size) => {
        const quantity = state.bag.filter((item) => item === size).length;
        if (!quantity) return;
        checkoutItems.append(createCheckoutItem(size, quantity));
      });
      checkoutTotal.textContent = `Fictional demo total: ${formatPrice.format((state.bag.length * priceCents) / 100)} USD`;
      renderReview();
      renderReceipt();
      renderHistory();
    };

    zip.addEventListener("input", () => {
      zipLocation = null;
      estimate.textContent = /^[0-9]{5}$/.test(zip.value)
        ? "Select Continue to review to look up the approximate ZIP area. It is not a shipping estimate."
        : "Enter a five-digit sample ZIP. No ZIP is saved in order history.";
    });

    continueToReview.addEventListener("click", async () => {
      if (!checkoutForm.reportValidity()) return;
      const postalCode = zip.value.trim();
      if (!/^[0-9]{5}$/.test(postalCode)) return;
      continueToReview.disabled = true;
      await lookupZipLocation(postalCode);
      continueToReview.disabled = false;
      renderReview();
      setCheckoutStep("review");
    });

    returnToShipping.addEventListener("click", () => {
      setCheckoutStep("shipping");
    });

    checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (
        state === null ||
        state.bag.length === 0 ||
        activeCheckoutStep !== "review"
      )
        return;

      const token =
        globalThis.crypto?.randomUUID?.().slice(0, 8).toUpperCase() ??
        Math.random().toString(36).slice(2, 10).toUpperCase();
      const order = {
        reference: `BT-DEMO-${Date.now().toString(36).toUpperCase()}-${token}`,
        totalCents: state.bag.length * priceCents,
        unitPriceCents: priceCents,
        items: [...state.bag],
      };
      const nextState = {
        bag: [],
        receipt: order,
        orders: [...state.orders, order],
      };
      if (!saveState(nextState)) return;
      state = nextState;
      renderHeaderCount();
      renderCheckout();
      setCheckoutStep("shipping");
      renderReceipt(
        "Your demo order is queued for processing. This is a prototype status—no real order, payment, personal details, or shipment was created.",
      );
      renderOrderLocation();
    });

    clearHistory?.addEventListener("click", () => {
      if (state === null || state.orders.length === 0) return;
      const nextState = { ...state, receipt: null, orders: [] };
      if (!saveState(nextState)) return;
      state = nextState;
      renderCheckout();
    });

    if (state?.bag.length) setCheckoutStep("shipping");
    renderCheckout();
  }

  if (document.querySelector("#order-history-list")) {
    const historyState = state;
    const historyList = document.querySelector("#order-history-list");
    const historyEmpty = document.querySelector("#order-history-empty");
    const clearHistory = document.querySelector("#clear-order-history");
    const orders = historyState?.orders ?? [];
    historyEmpty.hidden = orders.length > 0;
    orders
      .slice()
      .reverse()
      .forEach((order) => {
        const item = document.createElement("li");
        const reference = document.createElement("strong");
        reference.textContent = order.reference;
        const contents = document.createElement("p");
        contents.textContent = `${order.items.length} ${order.items.length === 1 ? "shirt" : "shirts"} · ${order.items.map((size) => `Size ${size}`).join(", ")}`;
        const total = document.createElement("p");
        total.className = "order-history-total";
        total.textContent = `Fictional total: ${formatPrice.format(order.totalCents / 100)} USD`;
        item.append(reference, contents, total);
        historyList.append(item);
      });
    clearHistory.disabled = orders.length === 0;
    clearHistory.addEventListener("click", () => {
      if (historyState === null || historyState.orders.length === 0) return;
      const nextState = { ...historyState, receipt: null, orders: [] };
      if (!saveState(nextState)) return;
      historyEmpty.hidden = false;
      historyList.replaceChildren();
      clearHistory.disabled = true;
    });
  }
})();
