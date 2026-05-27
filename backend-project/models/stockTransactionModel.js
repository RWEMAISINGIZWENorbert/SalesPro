import mongoose from "mongoose";

const stockTransactionSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product"
    },
    warehouseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "warehouse"
    },
    transactionType: {
        type: String,
        enum: ['stockin', 'stockout']
    },
    quantityMoved: Number,
    totalPrice: Number,
},{
    timestamps: true
});

const stockTransactionModel = mongoose.model("stockTransaction", stockTransactionSchema);
export default stockTransactionModel;