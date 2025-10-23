const [, , method, resource, ...params] = process.argv;

const API_BASE_URL = "https://fakestoreapi.com";

console.log("¡Hola desde Node.js con módulos ES!");
git;

async function fetchAPI(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    if (!response.ok) {
      throw new Error(
        `Error HTTP: ${response.status} - ${response.statusText} `
      );
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error en la petición: ", error.messsage);
  }
}

async function getAllProducts(params) {
  console.log("Consultando todos los productos...");
  const products = await fetchAPI("/products");
  console.log(" Productos obtenidos: ");
  console.log(JSON.stringify(products, null, 2));
}

async function getProductById(id) {
  if (isNaN(id)) {
    console.error("El id del producto debe ser un numero");
    process.exit(1);
  }
  console.log(`Consultando producto de id: ${id}...`);
  const product = await fetchAPI(`/products/${id}`);
  console.log("Producto obtenido:");
  console.log(JSON.stringify(product, null, 2));
}
async function createProduct(title, price, category) {
  console.log("Creandp nuevo producto...");

  const priceProduct = parseFloat(price);
  if (isNaN(priceProduct) || priceProduct <= 0) {
    console.error("El precio debe ser mayor a 0");
    process.exit(1);
  }
  const newProduct = {
    title,
    price: priceProduct,
    category,
    description: `Producto ${title} creado desde la consola...`,
  };
  const options = {
    method: "POST",
    Headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newProduct),
  };
  const result = await fetchAPI("/products", options);
  console.log("Producto creado exitosamente");
  console.log(JSON.stringify(result, null, 2));
}
async function deleteProduct(id) {
  if (isNaN(id)) {
    console.error("El id del producto debe ser un numero");
    process.exit(1);
  }
  console.log("Eliminando producto de id: ", id);
  const options = {
    method: "DELETE",
  };
  const result = await fetchAPI(`/products/${id}`, options);
  console.log("Producto eliminado exitosamente");
  console.log(JSON.stringify(result, null, 2));
}

async function processCommand() {
  if (!method || !resource) {
    process.exit(1);
  }

  const httpMethod = method.toUpperCase();
  switch (httpMethod) {
    case "GET":
      if (resource.includes("/")) {
        const [, id] = resource.split("/");
        await getProductById(id);
      } else if (resource == "products") {
        await getAllProducts();
      } else {
        console.error("Recurso inválido");
        process.exit(1);
      }
      break;

    case "POST":
      if (resource === "products") {
        const [title, price, category] = params;
        if (!title || !price || !category) {
          console.error("Faltan parametros");
          process.exit(1);
        }
        await createProduct(title, price, category);
      } else {
        console.error("Recurso inválido");
        process.exit(1);
      }
      break;
    case "DELETE":
      if (resource.includes("/")) {
        const [, id] = resource.split("/");
        await deleteProduct(id);
      } else {
        console.error("Falta especificar id del producto");
        process.exit(1);
      }
      break;

    default:
      console.error("Metodo HTTP no especificado");
      process.exit(1);
  }
}
processCommand();
