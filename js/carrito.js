export const money = value => new Intl.NumberFormat('es-AR',{style:'currency',currency:'ARS',maximumFractionDigits:0}).format(value);
export function readStorage(key, fallback) { try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; } }
export function writeStorage(key, value) { try { localStorage.setItem(key,JSON.stringify(value)); } catch { /* session remains usable */ } }
export function normalizeCart(raw, products) {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap(item => {
    const product = products.find(p => String(p.id) === String(item.id) && p.category === 'cocina');
    const quantity = Math.min(99, Math.max(0, Math.floor(Number(item.quantity ?? item.cantidad) || 0)));
    return product && quantity ? [{id:product.id,quantity}] : [];
  }).reduce((acc,item) => { const previous=acc.find(x=>x.id===item.id); if(previous) previous.quantity=Math.min(99,previous.quantity+item.quantity); else acc.push(item); return acc; }, []);
}
export function changeQuantity(cart,id,delta) {
  const quantity=Math.min(99,Math.max(0,(cart.find(item=>item.id===id)?.quantity || 0)+delta));
  return [...cart.filter(item=>item.id!==id), ...(quantity ? [{id,quantity}] : [])];
}
export const subtotal=(cart,products)=>cart.reduce((sum,item)=>sum+(products.find(p=>p.id===item.id)?.precio || 0)*item.quantity,0);
