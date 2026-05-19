const locations = [
  { id: "airport", name: "Kempegowda Airport", x: 82, y: 18, zone: "North gateway" },
  { id: "mg-road", name: "MG Road", x: 50, y: 48, zone: "City center" },
  { id: "indiranagar", name: "Indiranagar", x: 59, y: 42, zone: "East hub" },
  { id: "koramangala", name: "Koramangala", x: 45, y: 63, zone: "South central" },
  { id: "hsr", name: "HSR Layout", x: 56, y: 73, zone: "South east" },
  { id: "jayanagar", name: "Jayanagar", x: 35, y: 76, zone: "South core" },
  { id: "whitefield", name: "Whitefield", x: 84, y: 53, zone: "Tech corridor" },
  { id: "electronic-city", name: "Electronic City", x: 67, y: 89, zone: "Industrial belt" }
];

const rideTypes = [
  {
    id: "moto",
    name: "Moto",
    description: "Fast solo hops through dense streets.",
    capacity: 1,
    base: 38,
    perKm: 7,
    etaMin: 3
  },
  {
    id: "go",
    name: "Go",
    description: "Everyday sedan rides for most trips.",
    capacity: 4,
    base: 68,
    perKm: 13,
    etaMin: 4
  },
  {
    id: "comfort",
    name: "Comfort",
    description: "Quieter cabins with top-rated drivers.",
    capacity: 4,
    base: 110,
    perKm: 18,
    etaMin: 6
  },
  {
    id: "xl",
    name: "XL",
    description: "More seats for groups and luggage.",
    capacity: 6,
    base: 145,
    perKm: 24,
    etaMin: 8
  }
];

const drivers = [
  { name: "Aarav", rating: 4.95, vehicle: "Hyundai Aura", plate: "KA03 AB 4218", modes: ["go", "comfort"], x: 56, y: 46 },
  { name: "Meera", rating: 4.98, vehicle: "Toyota Rumion", plate: "KA05 MX 1184", modes: ["xl", "comfort"], x: 61, y: 70 },
  { name: "Dev", rating: 4.89, vehicle: "Honda Amaze", plate: "KA01 CY 3321", modes: ["go"], x: 47, y: 55 },
  { name: "Riya", rating: 4.96, vehicle: "Suzuki Access", plate: "KA09 PT 0187", modes: ["moto"], x: 58, y: 44 },
  { name: "Kabir", rating: 4.92, vehicle: "Toyota Etios", plate: "KA41 LK 7604", modes: ["go", "comfort"], x: 76, y: 56 },
  { name: "Nisha", rating: 4.97, vehicle: "Kia Carens", plate: "KA51 JU 4401", modes: ["xl"], x: 72, y: 80 },
  { name: "Imran", rating: 4.9, vehicle: "TVS NTorq", plate: "KA11 FS 6159", modes: ["moto"], x: 38, y: 75 },
  { name: "Sanjay", rating: 4.91, vehicle: "Maruti Dzire", plate: "KA53 QA 9920", modes: ["go"], x: 80, y: 22 }
];

const locationById = Object.fromEntries(locations.map((location) => [location.id, location]));
const rideById = Object.fromEntries(rideTypes.map((rideType) => [rideType.id, rideType]));

const state = {
  pickup: "indiranagar",
  dropoff: "airport",
  rideType: "go",
  passengers: 1,
  scheduleMode: "now",
  paymentMethod: "Cash",
  scheduledDate: "",
  scheduledTime: "",
  bookingPhase: "idle",
  assignedDriver: null,
  pin: "----",
  currentEta: null,
  timers: []
};

const elements = {
  pickupSelect: document.querySelector("#pickupSelect"),
  dropoffSelect: document.querySelector("#dropoffSelect"),
  paymentSelect: document.querySelector("#paymentSelect"),
  rideOptions: document.querySelector("#rideOptions"),
  passengerCount: document.querySelector("#passengerCount"),
  decreasePassengers: document.querySelector("#decreasePassengers"),
  increasePassengers: document.querySelector("#increasePassengers"),
  scheduleFields: document.querySelector("#scheduleFields"),
  pickupDate: document.querySelector("#pickupDate"),
  pickupTime: document.querySelector("#pickupTime"),
  scheduleButtons: [...document.querySelectorAll("[data-schedule]")],
  quickChips: [...document.querySelectorAll(".quick-chip")],
  swapRoute: document.querySelector("#swapRoute"),
  bookingForm: document.querySelector("#bookingForm"),
  bookButton: document.querySelector("#bookButton"),
  distanceValue: document.querySelector("#distanceValue"),
  durationValue: document.querySelector("#durationValue"),
  surgeLabel: document.querySelector("#surgeLabel"),
  surgeValue: document.querySelector("#surgeValue"),
  hotspotBadge: document.querySelector("#hotspotBadge"),
  driverLayer: document.querySelector("#driverLayer"),
  driverList: document.querySelector("#driverList"),
  mapLabels: document.querySelector("#mapLabels"),
  routePath: document.querySelector("#routePath"),
  pickupPin: document.querySelector("#pickupPin"),
  dropoffPin: document.querySelector("#dropoffPin"),
  statusChip: document.querySelector("#statusChip"),
  statusTitle: document.querySelector("#statusTitle"),
  statusText: document.querySelector("#statusText"),
  etaValue: document.querySelector("#etaValue"),
  fareValue: document.querySelector("#fareValue"),
  pinValue: document.querySelector("#pinValue"),
  driverAvatar: document.querySelector("#driverAvatar"),
  driverName: document.querySelector("#driverName"),
  driverMeta: document.querySelector("#driverMeta"),
  tripTimeline: [...document.querySelectorAll("#tripTimeline li")],
  safetyNote: document.querySelector("#safetyNote"),
  resetRide: document.querySelector("#resetRide"),
  clockStamp: document.querySelector("#clockStamp"),
  demandPill: document.querySelector("#demandPill"),
  dispatchNote: document.querySelector("#dispatchNote")
};

function initialize() {
  populateLocationSelects();
  setDefaultSchedule();
  attachEvents();
  updateClock();
  window.setInterval(updateClock, 60000);
  render();
}

function populateLocationSelects() {
  const options = locations
    .map((location) => `<option value="${location.id}">${location.name}</option>`)
    .join("");

  elements.pickupSelect.innerHTML = options;
  elements.dropoffSelect.innerHTML = options;
  elements.pickupSelect.value = state.pickup;
  elements.dropoffSelect.value = state.dropoff;
}

function setDefaultSchedule() {
  const future = new Date(Date.now() + 45 * 60 * 1000);
  state.scheduledDate = future.toISOString().slice(0, 10);
  state.scheduledTime = future.toTimeString().slice(0, 5);
  elements.pickupDate.value = state.scheduledDate;
  elements.pickupTime.value = state.scheduledTime;
}

function attachEvents() {
  elements.pickupSelect.addEventListener("change", () => {
    state.pickup = elements.pickupSelect.value;
    resetBookingState();
    render();
  });

  elements.dropoffSelect.addEventListener("change", () => {
    state.dropoff = elements.dropoffSelect.value;
    resetBookingState();
    render();
  });

  elements.paymentSelect.addEventListener("change", () => {
    state.paymentMethod = elements.paymentSelect.value;
    render();
  });

  elements.scheduleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.scheduleMode = button.dataset.schedule;
      resetBookingState();
      render();
    });
  });

  elements.pickupDate.addEventListener("change", () => {
    state.scheduledDate = elements.pickupDate.value;
  });

  elements.pickupTime.addEventListener("change", () => {
    state.scheduledTime = elements.pickupTime.value;
  });

  elements.decreasePassengers.addEventListener("click", () => {
    state.passengers = Math.max(1, state.passengers - 1);
    syncRideTypeWithCapacity();
    resetBookingState();
    render();
  });

  elements.increasePassengers.addEventListener("click", () => {
    state.passengers = Math.min(6, state.passengers + 1);
    syncRideTypeWithCapacity();
    resetBookingState();
    render();
  });

  elements.quickChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.pickup = chip.dataset.pickup;
      state.dropoff = chip.dataset.dropoff;
      elements.pickupSelect.value = state.pickup;
      elements.dropoffSelect.value = state.dropoff;
      syncRideTypeWithCapacity();
      resetBookingState();
      render();
    });
  });

  elements.swapRoute.addEventListener("click", () => {
    const nextPickup = state.dropoff;
    state.dropoff = state.pickup;
    state.pickup = nextPickup;
    elements.pickupSelect.value = state.pickup;
    elements.dropoffSelect.value = state.dropoff;
    resetBookingState();
    render();
  });

  elements.rideOptions.addEventListener("click", (event) => {
    const option = event.target.closest("[data-ride-option]");
    if (!option || option.disabled) {
      return;
    }

    state.rideType = option.dataset.rideOption;
    resetBookingState();
    render();
  });

  elements.bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    startBookingFlow();
  });

  elements.resetRide.addEventListener("click", () => {
    resetBookingState();
    render();
  });
}

function syncRideTypeWithCapacity() {
  const selectedRide = rideById[state.rideType];
  if (selectedRide && selectedRide.capacity >= state.passengers) {
    return;
  }

  const fallbackRide = rideTypes.find((rideType) => rideType.capacity >= state.passengers);
  state.rideType = fallbackRide ? fallbackRide.id : rideTypes[rideTypes.length - 1].id;
}

function getDemandProfile() {
  const hour = new Date().getHours();
  let label = "Steady demand";
  let surge = 1.02;
  let dispatch = "Balanced demand across core neighborhoods with extra activity around the airport corridor.";

  if (hour >= 8 && hour <= 10) {
    label = "Commuter surge";
    surge = 1.18;
    dispatch = "Morning office traffic is clustering around MG Road, Whitefield, and Koramangala.";
  } else if (hour >= 17 && hour <= 21) {
    label = "Evening rush";
    surge = 1.24;
    dispatch = "Evening peaks are stretching pickup times across the tech corridor and airport route.";
  } else if (hour >= 22 || hour < 5) {
    label = "Late-night coverage";
    surge = 1.1;
    dispatch = "Night demand is lighter overall, but airport pickups and social hubs still move quickly.";
  }

  return { label, surge, dispatch };
}

function getTrip() {
  if (state.pickup === state.dropoff) {
    return null;
  }

  const origin = locationById[state.pickup];
  const destination = locationById[state.dropoff];
  const demand = getDemandProfile();
  const corridorBoost = ["whitefield", "electronic-city"].includes(origin.id) || ["whitefield", "electronic-city"].includes(destination.id) ? 0.06 : 0;
  const airportBoost = origin.id === "airport" || destination.id === "airport" ? 0.08 : 0;
  const baseDistance = Math.max(3.4, Math.hypot(destination.x - origin.x, destination.y - origin.y) * 0.52);
  const distance = roundToSingle(baseDistance);
  const trafficFactor = 1 + (demand.surge - 1) * 1.35 + corridorBoost + airportBoost;
  const duration = Math.max(10, Math.round(distance * 1.85 * trafficFactor + 5));
  const surge = roundToSingle(Math.max(1, demand.surge + corridorBoost + airportBoost - (state.scheduleMode === "later" ? 0.05 : 0)));
  const hotspot = `${destination.zone} is moving ${surge > 1.18 ? "hot" : "smoothly"} with ${surge > 1.18 ? "tight pickup windows" : "healthy driver coverage"}.`;

  return {
    origin,
    destination,
    distance,
    duration,
    demand,
    surge,
    hotspot
  };
}

function getNearbyDrivers(rideTypeId = state.rideType) {
  const rideType = rideById[rideTypeId];
  const pickup = locationById[state.pickup];

  return drivers
    .filter((driver) => driver.modes.includes(rideTypeId) && rideType.capacity >= state.passengers)
    .map((driver) => {
      const distanceFromPickup = Math.hypot(driver.x - pickup.x, driver.y - pickup.y) * 0.38;
      return {
        ...driver,
        distanceFromPickup: roundToSingle(distanceFromPickup),
        eta: Math.max(rideType.etaMin, Math.round(distanceFromPickup * 0.9 + rideType.etaMin))
      };
    })
    .sort((left, right) => left.distanceFromPickup - right.distanceFromPickup || right.rating - left.rating);
}

function getQuote(rideTypeId = state.rideType) {
  const trip = getTrip();
  if (!trip) {
    return null;
  }

  const rideType = rideById[rideTypeId];
  const nearbyDrivers = getNearbyDrivers(rideTypeId);
  const closest = nearbyDrivers[0];
  const extraPassengerFee = state.passengers > 4 ? 28 : state.passengers > 2 ? 10 : 0;
  const price = roundToNearestFive((rideType.base + trip.distance * rideType.perKm + trip.duration * 0.82 + extraPassengerFee) * trip.surge);
  const eta = closest ? closest.eta : rideType.etaMin + 4;

  return {
    rideType,
    trip,
    price,
    eta,
    nearbyDrivers
  };
}

function render() {
  syncRideTypeWithCapacity();
  renderScheduleControls();
  renderRideOptions();
  renderSummary();
  renderMap();
  renderDriverList();
  renderStatus();
}

function renderScheduleControls() {
  elements.passengerCount.textContent = String(state.passengers);
  elements.scheduleFields.classList.toggle("is-hidden", state.scheduleMode !== "later");
  elements.scheduleButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.schedule === state.scheduleMode);
  });
}

function renderRideOptions() {
  elements.rideOptions.innerHTML = rideTypes
    .map((rideType) => {
      const disabled = rideType.capacity < state.passengers;
      const quote = disabled ? null : getQuote(rideType.id);
      const selectedClass = state.rideType === rideType.id ? " is-selected" : "";
      const disabledClass = disabled ? " is-disabled" : "";
      const priceLabel = quote ? `Rs ${quote.price}` : "Unavailable";
      const etaLabel = quote ? `${quote.eta} min` : `${rideType.capacity} seats max`;

      return `
        <button class="ride-option${selectedClass}${disabledClass}" data-ride-option="${rideType.id}" type="button" ${disabled ? "disabled" : ""}>
          <div>
            <strong>${rideType.name}</strong>
            <small>${rideType.description}</small>
          </div>
          <div class="ride-option-pricing">
            <strong>${priceLabel}</strong>
            <small>${etaLabel}</small>
          </div>
        </button>
      `;
    })
    .join("");
}

function renderSummary() {
  const trip = getTrip();
  const quote = getQuote();
  const demand = getDemandProfile();
  const isActiveRide = state.bookingPhase !== "idle";

  elements.dispatchNote.textContent = demand.dispatch;
  elements.demandPill.textContent = demand.label;

  if (!trip || !quote) {
    elements.distanceValue.textContent = "Select route";
    elements.durationValue.textContent = "--";
    elements.surgeLabel.textContent = "--";
    elements.bookButton.disabled = true;
    elements.bookButton.textContent = "Choose two different locations";
    return;
  }

  elements.distanceValue.textContent = `${trip.distance} km`;
  elements.durationValue.textContent = `${trip.duration} min`;
  elements.surgeLabel.textContent = `${trip.surge.toFixed(1)}x`;
  elements.bookButton.disabled = isActiveRide;
  elements.bookButton.textContent = state.scheduleMode === "later"
    ? `Reserve ${quote.rideType.name} for Rs ${quote.price}`
    : `${isActiveRide ? "Ride active" : `Book ${quote.rideType.name} for Rs ${quote.price}`}`;
}

function renderMap() {
  const trip = getTrip();
  const quote = getQuote();
  const activeDrivers = quote ? quote.nearbyDrivers : [];

  elements.driverLayer.innerHTML = drivers
    .map((driver) => {
      const isAvailable = activeDrivers.some((activeDriver) => activeDriver.name === driver.name);
      const isAssigned = state.assignedDriver && state.assignedDriver.name === driver.name;
      const classes = ["driver-marker"];
      if (isAvailable) {
        classes.push("is-active");
      }
      if (isAssigned) {
        classes.push("is-assigned");
      }

      return `<div class="${classes.join(" ")}" style="left:${driver.x}%; top:${driver.y}%;" title="${driver.name}"></div>`;
    })
    .join("");

  elements.mapLabels.innerHTML = locations
    .map((location) => {
      const isActive = location.id === state.pickup || location.id === state.dropoff;
      return `<div class="map-label${isActive ? " is-active" : ""}" style="left:${location.x}%; top:${location.y}%;">${location.name}</div>`;
    })
    .join("");

  if (!trip) {
    elements.routePath.setAttribute("d", "");
    elements.pickupPin.style.display = "none";
    elements.dropoffPin.style.display = "none";
    elements.surgeValue.textContent = "1.0x";
    elements.hotspotBadge.textContent = "Select a route to preview live traffic and driver coverage.";
    return;
  }

  const midpoint = {
    x: roundToSingle((trip.origin.x + trip.destination.x) / 2 + (trip.origin.y - trip.destination.y) * 0.15),
    y: roundToSingle((trip.origin.y + trip.destination.y) / 2 - (trip.origin.x - trip.destination.x) * 0.1)
  };

  elements.routePath.setAttribute(
    "d",
    `M ${trip.origin.x} ${trip.origin.y} Q ${midpoint.x} ${midpoint.y} ${trip.destination.x} ${trip.destination.y}`
  );
  elements.pickupPin.style.display = "block";
  elements.dropoffPin.style.display = "block";
  elements.pickupPin.style.left = `${trip.origin.x}%`;
  elements.pickupPin.style.top = `${trip.origin.y}%`;
  elements.dropoffPin.style.left = `${trip.destination.x}%`;
  elements.dropoffPin.style.top = `${trip.destination.y}%`;
  elements.surgeValue.textContent = `${trip.surge.toFixed(1)}x`;
  elements.hotspotBadge.textContent = trip.hotspot;
}

function renderDriverList() {
  const quote = getQuote();
  const nearbyDrivers = quote ? quote.nearbyDrivers.slice(0, 4) : [];

  if (!nearbyDrivers.length) {
    elements.driverList.innerHTML = `<div class="driver-row"><div class="driver-dot"></div><div><strong>No drivers</strong><div class="driver-row-meta">Try reducing passenger count or changing ride type.</div></div><div class="driver-row-eta">--</div></div>`;
    return;
  }

  elements.driverList.innerHTML = nearbyDrivers
    .map((driver) => {
      return `
        <div class="driver-row">
          <div class="driver-dot"></div>
          <div>
            <strong>${driver.name}</strong>
            <div class="driver-row-meta">${driver.vehicle} • ${driver.rating.toFixed(2)} rating • ${driver.distanceFromPickup} km away</div>
          </div>
          <div class="driver-row-eta">
            <strong>${driver.eta} min</strong>
            <div class="driver-row-meta">${driver.plate}</div>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderStatus() {
  const trip = getTrip();
  const quote = getQuote();

  if (!trip || !quote) {
    setTimelineStep(0);
    elements.statusChip.textContent = "Preview";
    elements.statusChip.classList.remove("is-live");
    elements.statusTitle.textContent = "Choose a route to get live fares.";
    elements.statusText.textContent = "We will preview nearby drivers, arrival times, and pricing before you confirm.";
    elements.etaValue.textContent = "-- min";
    elements.fareValue.textContent = "Rs --";
    elements.pinValue.textContent = "----";
    elements.driverAvatar.textContent = "RF";
    elements.driverName.textContent = "No driver assigned";
    elements.driverMeta.textContent = "Select a ride type to preview your fastest driver match.";
    elements.safetyNote.textContent = "Share your live trip, verify the 4-digit PIN, and keep pickup points well lit.";
    return;
  }

  if (state.bookingPhase === "matching") {
    setTimelineStep(1);
    elements.statusChip.textContent = "Matching";
    elements.statusChip.classList.add("is-live");
    elements.statusTitle.textContent = `Finding the best ${quote.rideType.name.toLowerCase()} driver...`;
    elements.statusText.textContent = `Checking drivers near ${trip.origin.name} and locking pricing to ${trip.destination.name}.`;
    elements.etaValue.textContent = `${quote.eta} min`;
    elements.fareValue.textContent = `Rs ${quote.price}`;
    elements.pinValue.textContent = "....";
    elements.driverAvatar.textContent = "RF";
    elements.driverName.textContent = "Searching live fleet";
    elements.driverMeta.textContent = `${quote.nearbyDrivers.length} suitable drivers found in the area.`;
    elements.safetyNote.textContent = "Wait at a visible pickup point while the app matches the nearest driver.";
    return;
  }

  if (state.bookingPhase === "en-route" || state.bookingPhase === "arriving" || state.bookingPhase === "confirmed") {
    const driver = state.assignedDriver;
    const isConfirmed = state.bookingPhase === "confirmed";
    setTimelineStep(isConfirmed ? 3 : 2);
    elements.statusChip.textContent = isConfirmed ? "Confirmed" : state.bookingPhase === "arriving" ? "Arriving" : "Live";
    elements.statusChip.classList.add("is-live");
    elements.statusTitle.textContent = isConfirmed
      ? `Pickup confirmed outside ${trip.origin.name}.`
      : `${driver.name} is ${state.currentEta} min away.`;
    elements.statusText.textContent = isConfirmed
      ? `Meet your driver in the marked pickup lane, then verify PIN ${state.pin} before boarding.`
      : `${driver.vehicle} • ${driver.plate} • heading toward ${trip.origin.name}.`;
    elements.etaValue.textContent = isConfirmed ? "Now" : `${state.currentEta} min`;
    elements.fareValue.textContent = `Rs ${quote.price}`;
    elements.pinValue.textContent = state.pin;
    elements.driverAvatar.textContent = getInitials(driver.name);
    elements.driverName.textContent = `${driver.name} • ${driver.rating.toFixed(2)} rating`;
    elements.driverMeta.textContent = `${driver.vehicle} • ${driver.plate}`;
    elements.safetyNote.textContent = "Match the number plate, confirm the PIN, and share the trip if you are riding alone.";
    return;
  }

  const previewDriver = quote.nearbyDrivers[0];
  setTimelineStep(0);
  elements.statusChip.textContent = "Preview";
  elements.statusChip.classList.remove("is-live");
  elements.statusTitle.textContent = `${quote.rideType.name} from ${trip.origin.name} to ${trip.destination.name}`;
  elements.statusText.textContent = `${trip.distance} km route with an estimated ${trip.duration} minute travel time and ${trip.surge.toFixed(1)}x demand.`;
  elements.etaValue.textContent = `${quote.eta} min`;
  elements.fareValue.textContent = `Rs ${quote.price}`;
  elements.pinValue.textContent = "----";
  elements.driverAvatar.textContent = previewDriver ? getInitials(previewDriver.name) : "RF";
  elements.driverName.textContent = previewDriver ? `${previewDriver.name} can reach you fastest` : "No driver available";
  elements.driverMeta.textContent = previewDriver
    ? `${previewDriver.vehicle} • ${previewDriver.distanceFromPickup} km from pickup • ${state.paymentMethod}`
    : "Adjust the route or ride type to surface available drivers.";
  elements.safetyNote.textContent = "Use the live PIN check and share-trip shortcut after confirmation.";
}

function startBookingFlow() {
  const quote = getQuote();
  if (!quote) {
    return;
  }

  clearTimers();
  state.bookingPhase = "matching";
  state.assignedDriver = null;
  state.pin = "----";
  state.currentEta = quote.eta;
  render();

  const matchTimer = window.setTimeout(() => {
    state.assignedDriver = quote.nearbyDrivers[0] || null;
    state.bookingPhase = state.assignedDriver ? "en-route" : "idle";
    state.pin = createPin();
    state.currentEta = quote.eta;
    render();

    if (state.assignedDriver) {
      startEtaCountdown();
    }
  }, 1400);

  state.timers.push(matchTimer);
}

function startEtaCountdown() {
  const countdownTimer = window.setInterval(() => {
    if (state.bookingPhase === "en-route") {
      state.currentEta = Math.max(2, state.currentEta - 1);
      if (state.currentEta <= 2) {
        state.bookingPhase = "arriving";
      }
      render();
      return;
    }

    if (state.bookingPhase === "arriving") {
      state.currentEta = Math.max(0, state.currentEta - 1);
      if (state.currentEta === 0) {
        state.bookingPhase = "confirmed";
        clearTimers();
      }
      render();
    }
  }, 1800);

  state.timers.push(countdownTimer);
}

function resetBookingState() {
  clearTimers();
  state.bookingPhase = "idle";
  state.assignedDriver = null;
  state.pin = "----";
  state.currentEta = null;
}

function clearTimers() {
  state.timers.forEach((timer) => {
    window.clearTimeout(timer);
    window.clearInterval(timer);
  });
  state.timers = [];
}

function setTimelineStep(activeIndex) {
  elements.tripTimeline.forEach((item, index) => {
    item.classList.toggle("is-active", index === activeIndex);
    item.classList.toggle("is-complete", index < activeIndex);
  });
}

function updateClock() {
  const now = new Date();
  const demand = getDemandProfile();
  elements.clockStamp.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  elements.demandPill.textContent = demand.label;
}

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function createPin() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function roundToSingle(value) {
  return Math.round(value * 10) / 10;
}

function roundToNearestFive(value) {
  return Math.round(value / 5) * 5;
}

initialize();
