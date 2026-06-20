import Product from "../Model/productModel.js";

export const createProduct = async (req, res) => {
  try {
    const {
      productName,
      price,
      category,
      stock,
      description,
      imageUrl,
      isActive,
    } = req.body;

    if (
      !productName ||
      !price ||
      !category ||
      !stock ||
      !description ||
      !imageUrl ||
      isActive === undefined
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const productData = await Product.create({
      productName,
      price,
      category,
      stock,
      description,
      imageUrl,
      isActive,
    });
    res.status(201).json({
      message: "Product created successfully",
      data: productData,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating product", error: error.message });
  }
};

// create a product endpoint to get all products
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    return res.status(200).json({
      message: "Product retrived successfully",
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving the product",
      error: error.message,
    });
  }
};

// To get product by id
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    res.status(200).json({
      message: "product retrived successfully",
      data: product,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error retrieving product", error: error.message });
  }
};

// update a product by id endpoint
export const updateProductById = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true },
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating Product",
      error: error.message,
    });
  }
};

// delete a product by id
export const deleteProductById = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(400).json({
        message: "Product not found",
      });
    }
    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
