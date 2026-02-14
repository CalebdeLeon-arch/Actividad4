const API = "/api/products";

function getToken() {
  return localStorage.getItem("token");
}

function authHeaders() {
  const token = getToken();
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json"
  };
}

async function fetchProducts() {
  const res = await fetch(API, {
    headers: authHeaders()
  });

  if (res.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/login.html";
    return;
  }

  const data = await res.json();

  // ✅ Soporta: []  o  { products: [] }
  const products = Array.isArray(data) ? data : (data.products || []);
  renderProducts(products);
}

function renderProducts(products) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  if (!products.length) {
    container.innerHTML = `<p style="opacity:.8">No hay productos todavía.</p>`;
    return;
  }

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product-card";
    div.innerHTML = `
      <h3>${p.nombre}</h3>
      <p>Precio: $${p.precio}</p>
      <p>Stock: ${p.stock}</p>
      <button onclick="deleteProduct('${p._id}')">Eliminar</button>
    `;
    container.appendChild(div);
  });
}

async function deleteProduct(id) {
  const res = await fetch(`${API}/${id}`, {
    method: "DELETE",
    headers: authHeaders()
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    alert(err.message || err.error || "Error al eliminar");
    return;
  }

  fetchProducts();
}

document.getElementById("productForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const precio = Number(document.getElementById("precio").value);
  const stock = Number(document.getElementById("stock").value);

  // ✅ Validación básica en frontend
  if (!nombre) {
    alert("El nombre es obligatorio");
    return;
  }
  if (!Number.isFinite(precio) || precio < 0) {
    alert("Precio inválido");
    return;
  }
  if (!Number.isInteger(stock) || stock < 0) {
    alert("Stock inválido (debe ser entero >= 0)");
    return;
  }

  const res = await fetch(API, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ nombre, precio, stock })
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    // ✅ Muestra el error real del backend
    alert(data.message || data.detalle || data.error || "Error al guardar");
    return;
  }

  e.target.reset();
  fetchProducts();
});

document.getElementById("btnLogout").addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "/login.html";
});

if (!getToken()) {
  window.location.href = "/login.html";
} else {
  fetchProducts();
}
