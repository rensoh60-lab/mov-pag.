
import React, { useEffect, useMemo, useState } from "react";

const BRAND = "Movix Sevilla";
const WHATSAPP_NUMBER = "+34633482268";
const CATEGORIES = ["Todos","Samsung","iPhone","Redmi","Tablets","Reparacion"];

// Sample optimized image URLs (small size) - using external image hosters
const PRODUCTS = [
  // Samsung (7)
  {id:"s1",cat:"Samsung",title:"Samsung Galaxy S23",price:899,img:"https://i.imgur.com/3U6h7wF.jpg"},
  {id:"s2",cat:"Samsung",title:"Samsung Galaxy S22",price:749,img:"https://i.imgur.com/9QFZ7cU.jpg"},
  {id:"s3",cat:"Samsung",title:"Samsung Galaxy A54",price:349,img:"https://i.imgur.com/4KZz3sW.jpg"},
  {id:"s4",cat:"Samsung",title:"Samsung Galaxy Note20",price:599,img:"https://i.imgur.com/6fQw0tR.jpg"},
  {id:"s5",cat:"Samsung",title:"Samsung Galaxy Z Flip4",price:1049,img:"https://i.imgur.com/2r9vG1k.jpg"},
  {id:"s6",cat:"Samsung",title:"Samsung Galaxy A14",price:179,img:"https://i.imgur.com/8K7nJkY.jpg"},
  {id:"s7",cat:"Samsung",title:"Samsung Galaxy S21 FE",price:499,img:"https://i.imgur.com/7cV3Jk1.jpg"},

  // iPhone (7)
  {id:"i1",cat:"iPhone",title:"iPhone 15 Pro",price:1199,img:"https://i.imgur.com/5KXw2yQ.jpg"},
  {id:"i2",cat:"iPhone",title:"iPhone 15",price:999,img:"https://i.imgur.com/1y6Z0gH.jpg"},
  {id:"i3",cat:"iPhone",title:"iPhone 14 Pro",price:1099,img:"https://i.imgur.com/nVb1Kqg.jpg"},
  {id:"i4",cat:"iPhone",title:"iPhone 13",price:749,img:"https://i.imgur.com/sJkK0bV.jpg"},
  {id:"i5",cat:"iPhone",title:"iPhone SE (2022)",price:429,img:"https://i.imgur.com/0yS9mYw.jpg"},
  {id:"i6",cat:"iPhone",title:"iPhone 12",price:599,img:"https://i.imgur.com/2YbQ8zD.jpg"},
  {id:"i7",cat:"iPhone",title:"iPhone 11",price:399,img:"https://i.imgur.com/Mk2g9vP.jpg"},

  // Redmi (7)
  {id:"r1",cat:"Redmi",title:"Redmi Note 12",price:249,img:"https://i.imgur.com/DU9QxZ2.jpg"},
  {id:"r2",cat:"Redmi",title:"Redmi Note 11 Pro",price:279,img:"https://i.imgur.com/owgQp0Z.jpg"},
  {id:"r3",cat:"Redmi",title:"Redmi 12C",price:129,img:"https://i.imgur.com/1b7Yq4Q.jpg"},
  {id:"r4",cat:"Redmi",title:"Redmi Note 10",price:199,img:"https://i.imgur.com/3h8KZsM.jpg"},
  {id:"r5",cat:"Redmi",title:"Redmi K50",price:399,img:"https://i.imgur.com/o5YqZtA.jpg"},
  {id:"r6",cat:"Redmi",title:"Redmi 10",price:149,img:"https://i.imgur.com/6XxQb7L.jpg"},
  {id:"r7",cat:"Redmi",title:"Redmi Note 9",price:129,img:"https://i.imgur.com/9nqT2zK.jpg"},

  // Tablets (7)
  {id:"t1",cat:"Tablets",title:"iPad Air",price:699,img:"https://i.imgur.com/9z5QYqK.jpg"},
  {id:"t2",cat:"Tablets",title:"iPad 10.2",price:399,img:"https://i.imgur.com/3d5K6zL.jpg"},
  {id:"t3",cat:"Tablets",title:"Samsung Galaxy Tab S8",price:649,img:"https://i.imgur.com/4pQ3jvJ.jpg"},
  {id:"t4",cat:"Tablets",title:"Samsung Galaxy Tab A8",price:229,img:"https://i.imgur.com/L8z1GQm.jpg"},
  {id:"t5",cat:"Tablets",title:"Xiaomi Pad 5",price:349,img:"https://i.imgur.com/0qP7h2R.jpg"},
  {id:"t6",cat:"Tablets",title:"Lenovo Tab P11",price:269,img:"https://i.imgur.com/Zx7qQw2.jpg"},
  {id:"t7",cat:"Tablets",title:"Huawei MatePad",price:329,img:"https://i.imgur.com/gB6kT4y.jpg"},

  // Reparacion (7)
  {id:"rep1",cat:"Reparacion",title:"Pantalla iPhone (cambio)",price:99,img:"https://i.imgur.com/4n3z1Qh.jpg"},
  {id:"rep2",cat:"Reparacion",title:"Batería iPhone (cambio)",price:59,img:"https://i.imgur.com/2n1xDkQ.jpg"},
  {id:"rep3",cat:"Reparacion",title:"Pantalla Samsung (cambio)",price:89,img:"https://i.imgur.com/7h2nJvL.jpg"},
  {id:"rep4",cat:"Reparacion",title:"Batería Samsung (cambio)",price:49,img:"https://i.imgur.com/5k8wP1r.jpg"},
  {id:"rep5",cat:"Reparacion",title:"Reparación placa base",price:149,img:"https://i.imgur.com/1HkT8sM.jpg"},
  {id:"rep6",cat:"Reparacion",title:"Reemplazo conector carga",price:39,img:"https://i.imgur.com/8n7Qv2P.jpg"},
  {id:"rep7",cat:"Reparacion",title:"Limpieza y diagnóstico",price:19,img:"https://i.imgur.com/3QeZk1V.jpg"},
];

function useLocalCart() {
  const [cart, setCart] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem('mv_cart')) || []; } catch { return []; }
  });
  React.useEffect(()=> localStorage.setItem('mv_cart', JSON.stringify(cart)), [cart]);
  return [cart, setCart];
}

export default function App(){
  const [cart, setCart] = useLocalCart();
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [dark, setDark] = useState(false);

  useEffect(()=>{
    document.documentElement.classList.toggle('dark', dark);
  },[dark]);

  const filtered = useMemo(()=> PRODUCTS.filter(p=> (category==="Todos" || p.cat===category) && (p.title.toLowerCase().includes(query.toLowerCase()))),[category,query]);

  // discount: if cart has more than 3 units => 10%
  const subtotal = cart.reduce((s,i)=> s + i.price * i.qty, 0);
  const discount = cart.reduce((s,i)=> s + i.qty,0) > 3 ? Math.round(subtotal*0.1) : 0;
  const total = subtotal - discount;

  const add = (product)=>{
    setCart(prev=>{
      const found = prev.find(x=> x.id===product.id);
      if(found) return prev.map(x=> x.id===product.id ? {...x, qty: x.qty+1} : x);
      return [...prev, {...product, qty:1}];
    });
  };
  const remove = (id)=> setCart(prev=> prev.filter(x=> x.id!==id));
  const updateQty = (id,qty)=> setCart(prev=> prev.map(x=> x.id===id ? {...x, qty} : x));

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* banner */}
      <div className="w-full bg-black text-yellow-400 text-center py-2 font-semibold">
        Pedidos de más de 3 unidades -10%
      </div>

      <header className="sticky top-0 z-40 bg-gradient-to-r from-gray-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold text-yellow-400">Movix Sevilla</div>
            <nav className="hidden md:flex gap-2">
              {CATEGORIES.map(c=> <button key={c} onClick={()=> setCategory(c)} className={`px-3 py-2 rounded ${category===c ? 'bg-yellow-500 text-black' : 'hover:bg-gray-800'}`}>{c}</button>)}
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <input value={query} onChange={e=> setQuery(e.target.value)} placeholder="Buscar productos..." className="px-3 py-2 rounded bg-gray-800/30 text-white" />
            <button onClick={()=> setDark(d=> !d)} className="px-3 py-2 rounded bg-yellow-400 text-black">Modo</button>
            <button onClick={()=> window.scrollTo({top: document.body.scrollHeight, behavior:'smooth'})} className="px-3 py-2 rounded bg-yellow-500 text-black">Carrito ({cart.reduce((s,i)=> s + i.qty,0)})</button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Productos</h2>
          <div className="text-sm text-gray-500">Mostrando <strong>{filtered.length}</strong> productos disponibles</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(p=> (
            <div key={p.id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex flex-col">
              <img src={p.img} alt={p.title} className="w-full h-40 object-cover rounded-md mb-3" />
              <div className="flex-1">
                <h3 className="font-semibold">{p.title}</h3>
                <div className="text-yellow-400 font-bold mt-2">€{p.price}</div>
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={()=> add(p)} className="flex-1 px-3 py-2 rounded bg-yellow-400 text-black">Añadir</button>
                <button onClick={()=> { setCart(prev=> [...prev, {...p, qty:1}]); }} className="px-3 py-2 rounded border">+</button>
              </div>
            </div>
          ))}
        </div>

        {/* Cart section */}
        <section id="cart" className="mt-8 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
          <h3 className="font-semibold text-lg mb-3">Tu carrito</h3>
          {cart.length===0 ? <p className="text-sm">No hay productos en el carrito.</p> : (
            <div className="space-y-3">
              {cart.map(item=> (
                <div key={item.id} className="flex items-center justify-between bg-white dark:bg-gray-700 p-2 rounded">
                  <div>
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-gray-500">€{item.price}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="number" min="1" value={item.qty} onChange={e=> updateQty(item.id, Math.max(1, Number(e.target.value)))} className="w-16 p-1 rounded bg-gray-100 dark:bg-gray-600" />
                    <div className="font-semibold">€{item.price * item.qty}</div>
                    <button onClick={()=> remove(item.id)} className="text-red-500">Eliminar</button>
                  </div>
                </div>
              ))}
              <div className="flex items-center justify-between mt-3">
                <div>
                  <div className="text-sm">Subtotal: €{subtotal}</div>
                  <div className="text-sm text-yellow-400">Descuento: €{discount}</div>
                  <div className="font-bold">Total: €{total}</div>
                </div>
                <div className="flex flex-col gap-2">
                  <a className="px-4 py-2 bg-green-600 text-white rounded" href={`https://wa.me/${WHATSAPP_NUMBER.replace('+','')}?text=${encodeURIComponent('Hola, estoy interesado en un producto de Movix Sevilla')}`} target="_blank" rel="noreferrer">Pagar por WhatsApp</a>
                  <button onClick={()=> { alert('Pedido simulado. Gracias!'); setCart([]); }} className="px-4 py-2 bg-yellow-400 text-black rounded">Finalizar (simulado)</button>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-yellow-400 font-bold">Movix Sevilla</div>
          <div className="text-sm">© {new Date().getFullYear()} Movix Sevilla — Todos los derechos reservados</div>
          <div className="flex gap-3">
            <a href="#" className="hover:text-yellow-400">Facebook</a>
            <a href="#" className="hover:text-yellow-400">Instagram</a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER.replace('+','')}`} className="hover:text-yellow-400">WhatsApp</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button */}
      <a href={`https://wa.me/${WHATSAPP_NUMBER.replace('+','')}?text=${encodeURIComponent('Hola, estoy interesado en un producto de Movix Sevilla')}`} target="_blank" rel="noreferrer" className="fixed right-4 bottom-4 bg-green-500 text-white p-3 rounded-full shadow-lg">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M20.5 3.5A11.9 11.9 0 0 0 12 .5 11.9 11.9 0 0 0 3.5 3.5C1.6 6.4 1 9.9 2.3 13.1L1 21l7.9-1.3c2.9 1.6 6.6 1 9-1.4 3-2.9 3.5-7.4 1-10.8z"/></svg>
      </a>
    </div>
  )
}
