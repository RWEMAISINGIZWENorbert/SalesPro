import mongoose from "mongoose";

const warehouseSchema = new mongoose.Schema({
    warehouseCode : String,
    warehouseName : String,
    warehouseLocation : String,
},{
    timestamps: true
});

const warehouseModel = mongoose.model("warehouse", warehouseSchema);
export default warehouseModel;