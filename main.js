const productContainer = document.querySelector("#product");
// Get all product
async function fetchData() {
  try {
    const response = await fetch("http://localhost:3000/products");
    if (!response.ok) {
      throw new Error("HTTP error ! Status: ", response.status);
    }
    const data = await response.json();

    const html = data
      .map((item) => {
        const imageUrl = Array.isArray(item.images)
          ? item.images[0]
          : item.images;
        return `<tr>
                    <td>${item.id}</td>
                    <td>${item.title}</td>
                    <td>${item.price}</td>
                    <td><img src="${imageUrl || ""}" alt="${item.title}" width="100"></td>
<td>
                        <button class="edit-button" data-id="${item.id}" onclick="editProduct(${item.id})">Edit</button>
                        <button class="delete-button" data-id="${item.id}" onclick="deleteProduct(${item.id})">Delete</button>
                    </td>
                </tr>`;
      })
      .join("");
    productContainer.innerHTML = html;
    return data;
  } catch (error) {
    console.error("Lỗi fetch API: ", error);
    return error;
  }
}
fetchData();

// Delete Product

async function deleteProduct(itemId) {
  try {
    const response = await fetch(`http://localhost:3000/products/${itemId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      throw new Error("HTTP error ! Status: ", response.status);
    }
    alert(`Product id ${itemId} was deleted successfully!`);
    await fetchData();
  } catch (err) {
    console.error("Fail delete item: ", err);
    return err;
  }
}

// Add product
const addProducts = document.getElementById("addProducts");
const productForm = document.getElementById("productModal");
const addSave = document.querySelector(".save-button");

addProducts.addEventListener("click", () => {
  productForm.style.display = "block";
});
async function addProductsList(productId) {
  try {
    const response = await fetch(`http://localhost:3000/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productId),
    });
    if (!response.ok) {
      throw new Error("HTTP error ! Status: ", response.status);
    }
    let result = await response.json();
    return result;
  } catch (err) {
    console.error(err);
  }
}
// Input form
const titleInput = document.getElementById("title");
const priceInput = document.getElementById("price");
const imageInput = document.getElementById("image");
// add new product button
addSave.addEventListener("click", async (event) => {
  event.preventDefault();
  const newProducts = {
    title: titleInput.value.toLowerCase(),
    price: Number(priceInput.value),
    image: imageInput.value.trim(),
  };
  await addProductsList(newProducts);
  alert("Sản phẩm tạo thành công!");
  productForm.style.display = "none";
  return;
});
// Close form
const closeBtn = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelModal");

closeBtn.addEventListener("click", () => {
  productForm.style.display = "none";
});
cancelBtn.addEventListener("click", () => {
  productForm.style.display = "none";
});
productForm.addEventListener("click", (event) => {
  if (event.target === productForm) {
    productForm.style.display = "none";
  }
});
