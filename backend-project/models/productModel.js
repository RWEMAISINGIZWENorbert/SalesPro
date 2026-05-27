import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    productCode: String,
    productName: String,
    category: String,
    quantityInStock: Number,
    unityPrice: Number,
    supplierName: String,
    dateReceived: Date
},{
    timestamps: true
});

const productModel = mongoose.model("product",productSchema);
export default productModel;