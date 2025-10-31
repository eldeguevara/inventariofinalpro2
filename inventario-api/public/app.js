const API = "http://localhost:3000/api";
let currentUser = null;

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
    .then(r => r.json())
    .then(data => {
      if (data.user) {
        currentUser = data.user;
        document.getElementById("login-section").classList.add("hidden");
        document.getElementById("dashboard").classList.remove("hidden");
        showTab("productos");
      } else {
        document.getElementById("login-msg").innerText = "Credenciales inválidas";
      }
    })
    .catch(() => alert("Error de conexión"));
}

function showTab(tab) {
  const content = document.getElementById("content");
  if (tab === "productos") renderProductos(content);
  if (tab === "proveedores") renderProveedores(content);
  if (tab === "compras") renderCompras(content);
}

async function renderProductos(container) {
  const res = await fetch(`${API}/products`);
  const productos = await res.json();

  container.innerHTML = `
    <h3>Productos</h3>
    <form id="form-producto">
      <input name="name" placeholder="Nombre">
      <input name="description" placeholder="Descripción">
      <input name="price" placeholder="Precio" type="number" step="0.01">
      <input name="stock" placeholder="Stock" type="number">
      <button>Agregar</button>
    </form>
    <table>
      <thead><tr><th>ID</th><th>Nombre</th><th>Precio</th><th>Stock</th><th></th></tr></thead>
      <tbody>${productos.map(p => `
        <tr>
          <td>${p.id}</td>
          <td>${p.name}</td>
          <td>${p.price}</td>
          <td>${p.stock}</td>
          <td><button onclick="deleteProducto(${p.id})">Eliminar</button></td>
        </tr>
      `).join('')}</tbody>
    </table>
  `;

  document.getElementById("form-producto").onsubmit = async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    await fetch(`${API}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    renderProductos(container);
  };
}

async function deleteProducto(id) {
  await fetch(`${API}/products/${id}`, { method: "DELETE" });
  showTab("productos");
}

async function renderProveedores(container) {
  const res = await fetch(`${API}/suppliers`);
  const suppliers = await res.json();

  container.innerHTML = `
    <h3>Proveedores</h3>
    <form id="form-supplier">
      <input name="name" placeholder="Nombre">
      <input name="contact" placeholder="Contacto">
      <input name="phone" placeholder="Teléfono">
      <input name="email" placeholder="Correo">
      <button>Agregar</button>
    </form>
    <table>
      <thead><tr><th>ID</th><th>Nombre</th><th>Contacto</th><th>Teléfono</th><th>Email</th><th></th></tr></thead>
      <tbody>${suppliers.map(s => `
        <tr>
          <td>${s.id}</td>
          <td>${s.name}</td>
          <td>${s.contact}</td>
          <td>${s.phone}</td>
          <td>${s.email}</td>
          <td><button onclick="deleteSupplier(${s.id})">Eliminar</button></td>
        </tr>
      `).join('')}</tbody>
    </table>
  `;

  document.getElementById("form-supplier").onsubmit = async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    await fetch(`${API}/suppliers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    renderProveedores(container);
  };
}

async function deleteSupplier(id) {
  await fetch(`${API}/suppliers/${id}`, { method: "DELETE" });
  showTab("proveedores");
}

async function renderCompras(container) {
  const [productsRes, suppliersRes, comprasRes] = await Promise.all([
    fetch(`${API}/products`),
    fetch(`${API}/suppliers`),
    fetch(`${API}/purchases`)
  ]);
  const [products, suppliers, compras] = await Promise.all([
    productsRes.json(), suppliersRes.json(), comprasRes.json()
  ]);

  container.innerHTML = `
    <h3>Registrar Compra</h3>
    <form id="form-compra">
      <select name="product_id">
        ${products.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}
      </select>
      <select name="supplier_id">
        ${suppliers.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}
      </select>
      <input name="quantity" type="number" placeholder="Cantidad">
      <button>Registrar</button>
    </form>

    <h3>Historial de Compras</h3>
    <table>
      <thead><tr><th>ID</th><th>Producto</th><th>Proveedor</th><th>Cantidad</th><th>Total</th><th>Fecha</th></tr></thead>
      <tbody>${compras.map(c => `
        <tr>
          <td>${c.id}</td>
          <td>${c.product}</td>
          <td>${c.supplier ?? '-'}</td>
          <td>${c.quantity}</td>
          <td>${c.total}</td>
          <td>${new Date(c.purchase_date).toLocaleString()}</td>
        </tr>
      `).join('')}</tbody>
    </table>
  `;

  document.getElementById("form-compra").onsubmit = async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    await fetch(`${API}/purchases`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    renderCompras(container);
  };
}
