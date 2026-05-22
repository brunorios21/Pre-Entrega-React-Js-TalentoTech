import React, { useContext, useState } from 'react';
import { CartContext } from '../../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, clearCart, getTotalItems, getTotalPrice, updateQuantity } = useContext(CartContext);

  const companyAlias = 'BlackFrame';

  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('efectivo');
  const [order, setOrder] = useState(null);

  const confirmPurchase = () => {
    if (!buyerName || !buyerEmail) {
      alert('Por favor completa tu nombre y correo para finalizar la compra.');
      return;
    }
    const orderId = `BF-${Date.now().toString(36).toUpperCase().slice(-8)}`;
    const summary = {
      id: orderId,
      buyer: { name: buyerName, email: buyerEmail },
      items: cart,
      total: getTotalPrice(),
      paymentMethod,
    };
    setOrder(summary);
    clearCart();
  };

  if (cart.length === 0) return (
    <div style={{ padding: 20 }}>
      <h2>Carrito</h2>
      <p>Tu carrito está vacío.</p>
    </div>
  );

  return (
    <div style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <img src="/logo.svg" alt="logo" style={{ width: 56, height: 56 }} />
        <div>
          <h2 style={{ margin: 0 }}>Carrito <small style={{ color: '#6b7280' }}>· {companyAlias}</small></h2>
          <div style={{ color: '#6b7280', fontSize: 14 }}>{getTotalItems()} artículo{getTotalItems() !== 1 ? 's' : ''} · Total ${getTotalPrice().toLocaleString('es-AR')}</div>
        </div>
      </div>

      <ul style={{ listStyle: 'none', padding: 0, marginTop: 18, display: 'grid', gap: 16 }}>
        {cart.map((item) => (
          <li key={item.id} style={{ display: 'grid', gridTemplateColumns: '84px 1fr auto', gap: 12, alignItems: 'center', padding: 12, borderRadius: 12, background: '#fff', boxShadow: '0 8px 24px rgba(15,23,42,0.04)' }}>
            <img src={item.imagen || '/logo.svg'} alt={item.nombre} style={{ width: 84, height: 84, objectFit: 'cover', borderRadius: 8 }} />
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: 16 }}>{item.nombre}</strong>
                <button onClick={() => removeFromCart(item.id)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}>Eliminar</button>
              </div>
              <div style={{ color: '#6b7280', fontSize: 14, marginTop: 6 }}>Precio unitario: ${item.precio.toLocaleString('es-AR')}</div>
              <div style={{ color: '#374151', fontSize: 15, marginTop: 8 }}>Subtotal: ${(item.quantity * item.precio).toLocaleString('es-AR')}</div>
            </div>
            <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => updateQuantity(item.id, (item.quantity || 0) - 1)} disabled={item.quantity <= 1} style={{ padding: '6px 10px', borderRadius: 8 }}>−</button>
                <div style={{ minWidth: 36, textAlign: 'center', fontWeight: 700 }}>{item.quantity}</div>
                <button onClick={() => updateQuantity(item.id, (item.quantity || 0) + 1)} style={{ padding: '6px 10px', borderRadius: 8 }}>+</button>
              </div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>Stock disponible: {item.stock ?? '—'}</div>
            </div>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <button onClick={clearCart} style={{ padding: '10px 14px', borderRadius: 10, border: '1px solid #e5e7eb', background: '#fff' }}>Vaciar carrito</button>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 800, fontSize: 18 }}>Total: ${getTotalPrice().toLocaleString('es-AR')}</div>
        </div>
      </div>

      <section style={{ marginTop: 24, padding: 18, borderRadius: 14, background: '#f8fafc' }}>
        <h3 style={{ margin: '0 0 8px' }}>Opciones de pago</h3>
        <p style={{ margin: '0 0 12px', color: '#475569' }}>Seleccioná el método de pago. También podés pagar en efectivo o a través de Rapipago / Pago Fácil (depósito bancario).</p>
        <div style={{ display: 'grid', gap: 12, maxWidth: 640 }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="radio" name="pago" value="efectivo" checked={paymentMethod === 'efectivo'} onChange={() => setPaymentMethod('efectivo')} />
              Efectivo
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="radio" name="pago" value="rapipago" checked={paymentMethod === 'rapipago'} onChange={() => setPaymentMethod('rapipago')} />
              Rapipago
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="radio" name="pago" value="pagofacil" checked={paymentMethod === 'pagofacil'} onChange={() => setPaymentMethod('pagofacil')} />
              Pago Fácil (depósito bancario)
            </label>
          </div>

          <div style={{ display: 'grid', gap: 8 }}>
            <label style={{ fontSize: 14, color: '#334155' }}>Nombre completo</label>
            <input value={buyerName} onChange={(e) => setBuyerName(e.target.value)} placeholder="Tu nombre" style={{ padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }} />
            <label style={{ fontSize: 14, color: '#334155' }}>Correo electrónico</label>
            <input value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} placeholder="tucorreo@ejemplo.com" style={{ padding: 10, borderRadius: 8, border: '1px solid #e5e7eb' }} />
          </div>

          <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
            <button onClick={confirmPurchase} style={{ padding: '10px 16px', borderRadius: 10, background: '#0f766e', color: '#fff', border: 'none', fontWeight: 700 }}>Confirmar compra</button>
            <button onClick={() => { clearCart(); setOrder(null); }} style={{ padding: '10px 16px', borderRadius: 10, border: '1px solid #e5e7eb', background: '#fff' }}>Cancelar</button>
          </div>

          <div style={{ marginTop: 12, color: '#475569', fontSize: 14 }}>
            <p style={{ margin: 0 }}><strong>Alias de la empresa:</strong> {companyAlias}</p>
            <p style={{ margin: '8px 0 0' }}><strong>Instrucciones:</strong> Si elegís Rapipago/Pago Fácil, recibirás los datos de depósito por email y/o WhatsApp.</p>
          </div>
        </div>
      </section>

      {order && (
        <div style={{ marginTop: 20, padding: 18, borderRadius: 12, background: '#ecfeff' }}>
          <h3>Compra confirmada</h3>
          <p>Gracias {order.buyer.name}, tu orden <strong>{order.id}</strong> fue generada correctamente.</p>
          <div style={{ marginTop: 8 }}>
            <strong>Resumen:</strong>
            <ul>
              {order.items.map((it) => (
                <li key={it.id}>{it.nombre} x {it.quantity} — ${ (it.quantity * it.precio).toLocaleString('es-AR') }</li>
              ))}
            </ul>
            <div><strong>Total:</strong> ${order.total.toLocaleString('es-AR')}</div>
            <div style={{ marginTop: 8 }}><strong>Método de pago:</strong> {order.paymentMethod}</div>
          </div>
        </div>
      )}
    </div>
  );
}
