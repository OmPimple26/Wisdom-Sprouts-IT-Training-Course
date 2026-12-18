const categories = ["Electronics", "Cloth", "Jewellery", "Home"];
const products = [];

const addProduct = (req, res) => {
  console.log(req.body);
  try {
    const { title, price, category, quantity } = req.body;
    if (!title || !price || !category || !quantity) {
      return res.status(400).send({ msg: "Enter valid Data", success: false });
    }

    correctCat = categories.includes(category);
    if (!correctCat) {
      return res
        .status(400)
        .send({ msg: "Select correct category", success: false });
    }

    const newProduct = {
      id: Date.now(),
      title: title,
      price: price,
      category: category,
      quantity: quantity,
    };
    
    products.push(newProduct);
    console.log(newProduct, products);
    res.status(200).send({ msg: "Product added successfully", success: true });
  } catch (error) {
    console.log(error);
    res.status(500).send({ msg: "Server Error", success: false });
  }
};

function getAllProducts(req, res) {
  try {
    res.status(200).send({ products: products });
  } catch (error) {
    console.log(error);
    res.status(500).send({ msg: "Server Error" });
  }
}

function getProdById(req, res) {
  const { ID } = req.params;
  try {
    const product = products.find((p) => p.id == ID);
    if (!product) {
      return res.status(400).send({ msg: "Product not found", success: false });
    }
    res.status(200).send({ product: product, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).send({ msg: "Server Error" });
  }
}

function deleteProduct(req, res) {
  try {
    const { ID } = req.params;
    const index = products.findIndex((p) => p.id == ID);
    if (index == -1) {
      return res.status(400).send({ msg: "Product not found", success: false });
    }
    products.splice(index, 1);
    res.status(200).send({ msg: "Product deleted succesfully", success: true });
  } catch (error) {
    console.log(error);
    res.status(500).send({ msg: "Server Error" });
  }
}

const updateProduct = (req, res) => {
  try {
    const { ID } = req.params;
    const { quantity } = req.body;
    const index = products.findIndex((p) => p.id == ID);
    if (index == -1) {
      return res.status(400).send({ msg: "Product not found", success: false });
    }
    
    products[index].quantity = quantity;
    res.status(200).send({ msg: "Product quantiy updated succesfully", success: true });
  } catch (error) {
    console.log(error);
    res.status(500).send({ msg: "Server Error" });
  }
};

function filterProducts(req, res) {
  try {
    const { category, maxPrice } = req.query;
    const filteredProds = products.filter((p) => p.category == category && p.price <= maxPrice);
    res.status(200).send({ products: filteredProds, success: true });
  } catch (error) {
    console.log(error);
    res.status(500).send({ msg: "Server Error" });
  }
}

module.exports = {
  addProduct,
  getAllProducts,
  getProdById,
  deleteProduct,
  updateProduct,
  filterProducts,
};
