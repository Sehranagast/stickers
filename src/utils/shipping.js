export const ZONES = {
  CABA: { correo: 2500, sameDay: 6000 },
  AMBA: { correo: 3500, sameDay: null },
  INTERIOR: { correo: 5000, sameDay: null },
};

export function isSameDayAvailable(zone, now = new Date()) {
  const UTC3 = new Date(
    now.toLocaleString("en-US", { timeZone: "America/Argentina/Buenos_Aires" })
  );
  const hour = UTC3.getHours();
  return zone === "CABA" && hour < 13;
}

export function getShippingOptions(zone, now = new Date()) {
  const base = ZONES[zone] || ZONES.CABA;
  const opts = [];
  if (base.correo)
    opts.push({
      key: "correo",
      label: `Correo Argentino (${zone})`,
      price: base.correo,
    });
  if (base.sameDay && isSameDayAvailable(zone, now))
    opts.push({
      key: "sameDay",
      label: "Envío en el día (antes de 13hs)",
      price: base.sameDay,
    });
  return opts;
}
