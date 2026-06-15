export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function splitList(value = "") {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseItinerary(value = "") {
  return value
    .split("\n")
    .map((line, index) => {
      const [title, activities = ""] = line.split(":");
      return {
        day: index + 1,
        title: title?.trim() || `Day ${index + 1}`,
        activities: splitList(activities),
      };
    })
    .filter((item) => item.title || item.activities.length);
}

export function parseRooms(value = "") {
  return value
    .split("\n")
    .map((line) => {
      const [type, pricePerNight, capacity, availableRooms] = line
        .split(",")
        .map((item) => item.trim());

      return {
        type,
        pricePerNight: Number(pricePerNight || 0),
        capacity: Number(capacity || 0),
        availableRooms: Number(availableRooms || 0),
      };
    })
    .filter((room) => room.type);
}

export function formValue(form, name, fallback = "") {
  return form.get(name)?.toString().trim() || fallback;
}

export function money(value) {
  return Number(value || 0).toLocaleString("en-IN");
}
