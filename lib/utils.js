export const money = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(value || 0));
export const slugToTitle = (value = "") => decodeURIComponent(value).replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
export const shippingFor = (subtotal) => subtotal >= 100 || subtotal === 0 ? 0 : 8;
