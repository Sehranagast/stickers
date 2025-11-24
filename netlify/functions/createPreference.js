import mercadopago from "mercadopago";

export async function handler(event) {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
      body: "",
    };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { items, shipping } = JSON.parse(event.body || "{}");

    const safeItems = (items || []).map((it) => ({
      title: String(it.title).slice(0, 120),
      quantity: Math.max(1, parseInt(it.quantity || 1)),
      currency_id: "ARS",
      unit_price: Math.max(0, Number(it.unit_price || 0)),
    }));

    if (shipping && shipping.label && Number.isFinite(shipping.price)) {
      safeItems.push({
        title: `Envío: ${shipping.label}`,
        quantity: 1,
        currency_id: "ARS",
        unit_price: Number(shipping.price),
      });
    }

    const pref = await mercadopago.preferences.create({
      items: safeItems,
      auto_return: "approved",
      back_urls: {
        success: "https://YOUR_DOMAIN/success",
        failure: "https://YOUR_DOMAIN/failure",
        pending: "https://YOUR_DOMAIN/pending",
      },
      metadata: { from: "sticker-shop@vite" },
    });

    const { id, init_point } = pref.body;

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify({ id, init_point }),
    };
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "MP_PREF_ERROR" }),
    };
  }
}
