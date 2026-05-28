import warehouseModel from "../models/warehouseModel.js";

export const getAll = async (req,res) => {
       try{
           const warehouses = await warehouseModel.find();

           return res.status(200).json({
            msg: "warehouse retrieved successfully",
            data: warehouses,
            success: true
           });

       }catch(error){ 
          return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
          })
        }
 }

 export const createwarehouse = async (req,res)=>{
    try{

      const { 
        code, 
        name,
        location 
      } = req.body;

      if(!code || !name || !location){
         return res.status(400).json({ 
            msg: "All fields are required"
         });
       }

        const warehouse = new warehouseModel({
             warehouseCode: code,
             warehouseName: name,
             warehouseLocation: location
        });

        await warehouse.save();
        return res.status(201).json({
            msg: "warehouse created successfully",
            data: warehouse,
            success: true
        });

    }catch(error){
        return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
          })
    }
 }