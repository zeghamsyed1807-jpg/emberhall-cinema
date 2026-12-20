
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("auditorium");
  const selectedLabel = document.getElementById("selectedSeats");
  const priceLabel = document.getElementById("totalPrice");
  const continueButton = document.getElementById("continueBooking");
  const selectedScreening = document.getElementById("selectedScreening");
  if (selectedScreening) {
    const dateLabel = sessionStorage.getItem("eh_date_label");
    const time = sessionStorage.getItem("eh_time");
    selectedScreening.textContent = dateLabel && time
      ? "SELECTED SHOW · " + dateLabel + " · " + time
      : "Choose a movie, date, and showtime before booking seats.";
  }

  if (!container || !window.THREE) {
    if (container) {
      container.textContent = "3D auditorium could not be loaded.";
    }
    return;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#080611");

  const camera = new THREE.PerspectiveCamera(
    44,
    container.clientWidth / 420,
    0.1,
    120
  );

  const cameraTarget = new THREE.Vector3(0, 2, .5);
  const cameraViews = {
    front: { theta: 0, phi: 1.12, radius: 30 },
    top: { theta: 0, phi: .48, radius: 34 },
    left: { theta: -.8, phi: 1.12, radius: 31 },
    right: { theta: .8, phi: 1.12, radius: 31 }
  };
  let cameraTheta = cameraViews.front.theta;
  let cameraPhi = cameraViews.front.phi;
  let cameraRadius = cameraViews.front.radius;
  let zoomBaseRadius = cameraRadius;
  const zoomLevel = document.getElementById("zoomLevel");

  function updateCamera() {
    camera.position.set(
      cameraTarget.x + cameraRadius * Math.sin(cameraPhi) * Math.sin(cameraTheta),
      cameraTarget.y + cameraRadius * Math.cos(cameraPhi),
      cameraTarget.z + cameraRadius * Math.sin(cameraPhi) * Math.cos(cameraTheta)
    );
    camera.lookAt(cameraTarget);
  }

  function updateZoomLabel() {
    if (zoomLevel) {
      zoomLevel.textContent = Math.round((zoomBaseRadius / cameraRadius) * 100) + "%";
    }
  }

  updateCamera();

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, 420);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "420px";
  renderer.domElement.style.display = "block";
  renderer.domElement.style.cursor = "grab";
  renderer.domElement.setAttribute("aria-label", "Interactive 3D cinema seats");

  scene.add(new THREE.AmbientLight(0xffffff, .75));

  const goldLight = new THREE.PointLight(0xffbd45, 9, 32);
  goldLight.position.set(0, 8, -8);
  scene.add(goldLight);

  const violetLight = new THREE.PointLight(0x8b5cf6, 5, 30);
  violetLight.position.set(-8, 5, 6);
  scene.add(violetLight);

  // Floor

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 30),
    new THREE.MeshStandardMaterial({
      color: "#171122",
      roughness: .8
    })
  );

  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -.15;
  scene.add(floor);

  // Screen

  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(16.8, 7.8, .35),
    new THREE.MeshStandardMaterial({
      color: "#34202b",
      emissive: "#ff321f",
      emissiveIntensity: .8
    })
  );

  screen.position.set(0, 4.3, -11.2);
  scene.add(screen);

  const screenSurface = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 7),
    new THREE.MeshBasicMaterial({ color: "#f4efff" })
  );
  screenSurface.position.set(0, 4.3, -11);
  scene.add(screenSurface);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  const seats = [];
  const selectedSeats = new Map();
  const occupiedSeats = new Set([
    "C5", "C6", "D7", "E4", "F8", "F9"
  ]);
  const tiers = {
    silver: { name: "Silver", price: 700, color: "#aea8ba", emissive: "#1d1a27" },
    gold: { name: "Gold", price: 1100, color: "#ffb300", emissive: "#332000" },
    platinum: { name: "Platinum", price: 1600, color: "#d2bbff", emissive: "#261447" }
  };
  const seatRows = [
    { label: "A", tier: "silver", radius: 9.2, count: 10, y: .25 },
    { label: "B", tier: "silver", radius: 10.8, count: 10, y: .65 },
    { label: "C", tier: "gold", radius: 12.4, count: 12, y: 1.05 },
    { label: "D", tier: "gold", radius: 14, count: 12, y: 1.45 },
    { label: "E", tier: "gold", radius: 15.6, count: 12, y: 1.85 },
    { label: "F", tier: "platinum", radius: 17.2, count: 14, y: 2.25 },
    { label: "G", tier: "platinum", radius: 18.8, count: 14, y: 2.65 }
  ];

  // Seat geometry

  const cushionGeometry = new THREE.BoxGeometry(.86, .18, .72);
  const backGeometry = new THREE.BoxGeometry(.86, .88, .18);
  const armGeometry = new THREE.BoxGeometry(.12, .32, .64);
  const baseGeometry = new THREE.CylinderGeometry(.16, .22, .28, 8);
  const baseMaterial = new THREE.MeshStandardMaterial({
    color: "#161226",
    roughness: .7,
    metalness: .3
  });

  function createSeat(row, column) {
    const tier = tiers[row.tier];
    const angleSpan = ((row.count - 1) * 1.15) / row.radius;
    const t = row.count === 1 ? .5 : column / (row.count - 1);
    const angle = (t - .5) * angleSpan;
    const seatId = row.label + (column + 1);
    const isOccupied = occupiedSeats.has(seatId);

    const material = new THREE.MeshStandardMaterial({
      color: isOccupied ? "#46414f" : tier.color,
      emissive: isOccupied ? "#000000" : tier.emissive,
      emissiveIntensity: isOccupied ? 0 : .35,
      roughness: .45,
      metalness: .2
    });

    const group = new THREE.Group();
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.y = .16;
    group.add(base);

    const cushion = new THREE.Mesh(cushionGeometry, material);
    cushion.position.y = .38;
    group.add(cushion);

    const back = new THREE.Mesh(backGeometry, material);
    back.position.set(0, .82, -.28);
    back.rotation.x = -.14;
    group.add(back);

    [-.36, .36].forEach(x => {
      const arm = new THREE.Mesh(armGeometry, baseMaterial);
      arm.position.set(x, .53, 0);
      group.add(arm);
    });

    group.position.set(
      Math.sin(angle) * row.radius,
      row.y,
      -9.7 + Math.cos(angle) * row.radius
    );
    group.lookAt(0, row.y + 1.5, -11.2);

    group.userData = {
      id: seatId,
      occupied: isOccupied,
      tier: row.tier,
      tierName: tier.name,
      price: tier.price,
      originalColor: new THREE.Color(tier.color).getHex(),
      originalEmissive: new THREE.Color(tier.emissive).getHex(),
      material,
      baseMaterial
    };

    group.traverse(child => {
      if (child.isMesh) {
        child.userData.seatGroup = group;
        child.userData.seatId = seatId;
      }
    });

    scene.add(group);
    seats.push(group);
  }

  seatRows.forEach(row => {
    for (let col = 0; col < row.count; col++) {
      createSeat(row, col);
    }
  });

  const paymentInputs = document.querySelectorAll(
    'input[name="paymentMethod"]'
  );
  const paymentNotice = document.getElementById("paymentNotice");
  const paymentDetails = document.getElementById("paymentDetails");
  const paymentDetailsTitle = document.getElementById("paymentDetailsTitle");
  const paymentDetailsDescription = document.getElementById(
    "paymentDetailsDescription"
  );
  const demoQr = document.getElementById("demoQr");
  const walletVerification = document.getElementById("walletVerification");
  const walletPhone = document.getElementById("walletPhone");
  const walletOtpStep = document.getElementById("walletOtpStep");
  const walletOtp = document.getElementById("walletOtp");
  const walletVerifyStatus = document.getElementById("walletVerifyStatus");
  const sendDemoCode = document.getElementById("sendDemoCode");
  const verifyDemoOtp = document.getElementById("verifyDemoOtp");
  let walletCodeIssued = false;
  let walletVerified = false;
  const priceBreakdown = document.getElementById("priceBreakdown");
  const snackOptions = Array.from(document.querySelectorAll(".snack-item"))
    .map(item => ({
      name: item.dataset.name,
      price: Number(item.dataset.price),
      input: item.querySelector('input[type="number"]')
    }));

  function getSelectedPayment() {
    const selected = document.querySelector(
      'input[name="paymentMethod"]:checked'
    );
    return selected ? selected.value : "Pay at Counter";
  }

  function updateContinueState() {
    const needsWalletVerification = ["JazzCash", "Easypaisa"].includes(
      getSelectedPayment()
    );
    const hasMovie = Boolean(sessionStorage.getItem("eh_movie"));
    const hasShowtime = Boolean(
      sessionStorage.getItem("eh_date") &&
      sessionStorage.getItem("eh_time")
    );
    continueButton.disabled =
      selectedSeats.size === 0 || paymentInputs.length === 0 ||
      !document.querySelector('input[name="paymentMethod"]:checked') ||
      !hasMovie || !hasShowtime ||
      (needsWalletVerification && !walletVerified);
  }

  function updatePaymentNotice() {
    const method = getSelectedPayment();
    const instructions = {
      "JazzCash": {
        title: "JazzCash mobile wallet",
        description: "Enter the mobile number linked to your wallet, then verify the demo code. This does not contact JazzCash or send an SMS.",
        requiresWalletVerification: true
      },
      "Easypaisa": {
        title: "Easypaisa mobile wallet",
        description: "Enter the mobile number linked to your wallet, then verify the demo code. This does not contact Easypaisa or send an SMS.",
        requiresWalletVerification: true
      },
      "Card": {
        title: "Debit or credit card",
        description: "A secure card processor is not connected. No card form is shown or stored; a payment gateway must be integrated before card checkout can be enabled."
      },
      "QR Payment": {
        title: "QR payment · demo only",
        description: "This placeholder is not scannable and cannot accept payment. A real merchant QR and payment provider are required for live checkout.",
        showQr: true
      },
      "Pay at Counter": {
        title: "Pay at the cinema",
        description: "No online payment is taken. Pay at the counter when you arrive and staff can verify your booking reference."
      }
    };
    const selected = instructions[method];

    paymentDetailsTitle.textContent = selected.title;
    paymentDetailsDescription.textContent = selected.description;
    paymentDetails.dataset.method = method.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    walletVerification.hidden = !selected.requiresWalletVerification;
    demoQr.hidden = !selected.showQr;
    paymentDetails.hidden = false;
    paymentNotice.textContent = selected.requiresWalletVerification
      ? "Demo wallet check only — the number is not stored or sent; no real SMS or payment is processed."
      : "Demo checkout only — no payment is processed.";
  }

  paymentInputs.forEach(input => {
    input.addEventListener("change", () => {
      walletCodeIssued = false;
      walletVerified = false;
      walletPhone.value = "";
      walletOtp.value = "";
      walletOtpStep.hidden = true;
      walletVerifyStatus.textContent = "";
      walletVerifyStatus.className = "wallet-verification-status";
      updatePaymentNotice();
      updateContinueState();
    });
  });

  walletPhone.addEventListener("input", () => {
    walletCodeIssued = false;
    walletVerified = false;
    walletOtp.value = "";
    walletOtpStep.hidden = true;
    walletVerifyStatus.textContent = "";
    walletVerifyStatus.className = "wallet-verification-status";
    updateContinueState();
  });

  sendDemoCode.addEventListener("click", () => {
    const phone = walletPhone.value.replace(/[\s()-]/g, "");
    if (!/^(?:\+?92|0)?3\d{9}$/.test(phone)) {
      walletCodeIssued = false;
      walletVerified = false;
      walletOtpStep.hidden = true;
      walletVerifyStatus.textContent =
        "Enter a valid Pakistani mobile number, for example 03XX XXXXXXX.";
      walletVerifyStatus.className =
        "wallet-verification-status is-error";
      updateContinueState();
      walletPhone.focus();
      return;
    }

    walletCodeIssued = true;
    walletVerified = false;
    walletOtp.value = "";
    walletOtpStep.hidden = false;
    walletVerifyStatus.textContent =
      "Demo code: 123456. No SMS has been sent.";
    walletVerifyStatus.className =
      "wallet-verification-status";
    updateContinueState();
    walletOtp.focus();
  });

  verifyDemoOtp.addEventListener("click", () => {
    if (!walletCodeIssued || walletOtp.value.trim() !== "123456") {
      walletVerified = false;
      walletVerifyStatus.textContent = walletCodeIssued
        ? "That demo code is incorrect. Try again."
        : "Request a demo code first.";
      walletVerifyStatus.className =
        "wallet-verification-status is-error";
      updateContinueState();
      walletOtp.focus();
      return;
    }

    walletVerified = true;
    walletVerifyStatus.textContent =
      "Number verified in demo. Payment is still not processed.";
    walletVerifyStatus.className =
      "wallet-verification-status is-success";
    updateContinueState();
  });

  snackOptions.forEach(snack => {
    snack.input.addEventListener("input", () => {
      const quantity = Math.min(10, Math.max(0, Number(snack.input.value) || 0));
      snack.input.value = String(quantity);
      updateSummary();
    });
  });

  document.querySelectorAll("[data-camera-view]").forEach(button => {
    button.addEventListener("click", () => {
      const view = cameraViews[button.dataset.cameraView];
      if (!view) return;

      cameraTheta = view.theta;
      cameraPhi = view.phi;
      cameraRadius = view.radius;
      zoomBaseRadius = view.radius;
      updateCamera();
      updateZoomLabel();
      document.querySelectorAll("[data-camera-view]").forEach(item => {
        item.classList.toggle("active", item === button);
      });
    });
  });

  document.querySelectorAll("[data-zoom]").forEach(button => {
    button.addEventListener("click", () => {
      const action = button.dataset.zoom;
      if (action === "reset") {
        cameraRadius = zoomBaseRadius;
      } else {
        const factor = action === "in" ? .82 : 1 / .82;
        cameraRadius = THREE.MathUtils.clamp(cameraRadius * factor, 16, 42);
      }

      updateCamera();
      updateZoomLabel();
    });
  });

  function updateSummary() {
    const ids = Array.from(selectedSeats.keys());
    const seatsTotal = Array.from(selectedSeats.values())
      .reduce((sum, price) => sum + price, 0);
    const snacks = snackOptions.map(snack => ({
      name: snack.name,
      quantity: Number(snack.input.value) || 0,
      price: snack.price
    })).filter(snack => snack.quantity > 0);
    const snacksTotal = snacks.reduce(
      (sum, snack) => sum + snack.quantity * snack.price,
      0
    );
    const total = seatsTotal + snacksTotal;

    selectedLabel.textContent = ids.length
      ? ids.join(", ")
      : "None selected";

    priceLabel.textContent = "PKR " + total.toLocaleString("en-PK");
    priceBreakdown.textContent =
      "Seats PKR " + seatsTotal.toLocaleString("en-PK") +
      " · Snacks PKR " + snacksTotal.toLocaleString("en-PK");
    updateContinueState();
    return { ids, seatsTotal, snacks, snacksTotal, total };
  }

  function updateSeat(group, selected) {
    const data = group.userData;

    data.material.color.set(
      selected ? "#ff321f" : data.originalColor
    );

    data.material.emissive.set(
      selected ? "#ff321f" : data.originalEmissive
    );

    data.material.emissiveIntensity = selected ? 1.1 : .35;
  }

  function toggleSeat(group) {
    const data = group.userData;

    if (data.occupied) return;

    if (selectedSeats.has(data.id)) {
      selectedSeats.delete(data.id);
      updateSeat(group, false);
    } else {
      if (selectedSeats.size >= 8) {
        alert("You can select a maximum of 8 seats.");
        return;
      }

      selectedSeats.set(data.id, data.price);
      updateSeat(group, true);
    }

    updateSummary();
  }

  // Mouse and touch interaction

  const seatHud = document.createElement("div");
  seatHud.className = "seat-hud";
  seatHud.hidden = true;
  const seatHudId = document.createElement("strong");
  const seatHudDetails = document.createElement("span");
  seatHud.append(seatHudId, seatHudDetails);
  container.appendChild(seatHud);

  function getSeatAt(event) {
    const rect = renderer.domElement.getBoundingClientRect();

    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const intersections = raycaster.intersectObjects(
      seats.flatMap(group => group.children)
    );
    return intersections.length
      ? intersections[0].object.userData.seatGroup
      : null;
  }

  function showSeatHover(event) {
    const group = getSeatAt(event);
    if (!group) {
      seatHud.hidden = true;
      renderer.domElement.style.cursor = "grab";
      return;
    }

    const data = group.userData;
    const containerRect = container.getBoundingClientRect();
    seatHudId.textContent = data.id + (data.occupied ? " · OCCUPIED" : "");
    seatHudDetails.textContent =
      data.tierName + " · PKR " + data.price.toLocaleString("en-PK");
    seatHud.style.left = Math.max(
      0,
      Math.min(container.clientWidth - 150, event.clientX - containerRect.left)
    ) + "px";
    seatHud.style.top = Math.max(
      0,
      Math.min(380, event.clientY - containerRect.top)
    ) + "px";
    seatHud.hidden = false;
    renderer.domElement.style.cursor = data.occupied ? "not-allowed" : "pointer";
  }

  let dragging = false;
  let dragged = false;
  let lastX = 0;
  let lastY = 0;

  renderer.domElement.style.touchAction = "none";

  renderer.domElement.addEventListener("pointerdown", event => {
    dragging = true;
    dragged = false;
    lastX = event.clientX;
    lastY = event.clientY;
    renderer.domElement.style.cursor = "grabbing";
    renderer.domElement.setPointerCapture(event.pointerId);
  });

  renderer.domElement.addEventListener("pointermove", event => {
    if (!dragging) {
      showSeatHover(event);
      return;
    }

    const movementX = event.clientX - lastX;
    const movementY = event.clientY - lastY;
    if (Math.abs(movementX) + Math.abs(movementY) > 2) dragged = true;
    lastX = event.clientX;
    lastY = event.clientY;

    cameraTheta -= movementX * .006;
    cameraPhi = THREE.MathUtils.clamp(cameraPhi + movementY * .004, .35, 1.42);
    updateCamera();
  });

  renderer.domElement.addEventListener("wheel", event => {
    event.preventDefault();
    cameraRadius = THREE.MathUtils.clamp(
      cameraRadius + event.deltaY * .018,
      16,
      42
    );
    updateCamera();
    updateZoomLabel();
  }, { passive: false });

  function stopDragging(event) {
    if (event.type === "pointerup" && !dragged) {
      const group = getSeatAt(event);
      if (group) toggleSeat(group);
    }

    dragging = false;
    dragged = false;
    if (event && renderer.domElement.hasPointerCapture(event.pointerId)) {
      renderer.domElement.releasePointerCapture(event.pointerId);
    }
    renderer.domElement.style.cursor = seatHud.hidden ? "grab" : "pointer";
  }

  renderer.domElement.addEventListener("pointerup", stopDragging);
  renderer.domElement.addEventListener("pointercancel", stopDragging);
  renderer.domElement.addEventListener("pointerleave", () => {
    if (!dragging) {
      seatHud.hidden = true;
      renderer.domElement.style.cursor = "grab";
    }
  });

  // Render

  let animationId;

  function animate() {
    animationId = requestAnimationFrame(animate);
    renderer.render(scene, camera);
  }

  animate();

  // Responsive rendering

  const resizeObserver = new ResizeObserver(() => {
    const width = container.clientWidth;
    if (!width) return;

    camera.aspect = width / 420;
    camera.updateProjectionMatrix();

    renderer.setSize(width, 420);
  });

  resizeObserver.observe(container);

  // Save booking

  continueButton.addEventListener("click", () => {
    if (!selectedSeats.size) return;

    const movie = sessionStorage.getItem("eh_movie");
    const time = sessionStorage.getItem("eh_time") || "06:00 PM";
    const date = sessionStorage.getItem("eh_date");
    const dateLabel = sessionStorage.getItem("eh_date_label");
    const paymentMethod = getSelectedPayment();
    if (
      ["JazzCash", "Easypaisa"].includes(paymentMethod) &&
      !walletVerified
    ) {
      return;
    }
    const summary = updateSummary();

    const booking = {
      movie: movie ? JSON.parse(movie) : null,
      date,
      dateLabel,
      time,
      seats: summary.ids,
      seatsTotal: summary.seatsTotal,
      snacks: summary.snacks,
      snacksTotal: summary.snacksTotal,
      total: summary.total,
      paymentMethod,
      paymentStatus: ["JazzCash", "Easypaisa"].includes(paymentMethod)
        ? "Demo number verified - payment not processed"
        : paymentMethod === "QR Payment"
          ? "Demo only - QR is not scannable"
          : "Demo only - payment not processed",
      reference: "EH-" + Date.now().toString(36).toUpperCase()
    };

    sessionStorage.setItem("eh_booking", JSON.stringify(booking));

    window.location.href = "booking-confirmation.html";
  });

  updateSummary();
  updatePaymentNotice();
  updateZoomLabel();

  window.addEventListener("beforeunload", () => {
    cancelAnimationFrame(animationId);
    resizeObserver.disconnect();
    renderer.dispose();
  });
});
