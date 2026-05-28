import productModel from "../models/productModel.js";

export const getAll = async (req,res) => {
       try{
           const products = await productModel.find();

           return res.status(200).json({
            msg: "Products retrieved successfully",
            data: products,
            success: true
           });

       }catch(error){ 
          return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
          })
        }
 }

 export const createProduct = async (req,res) => { 
     try{

        const  { 
            productCode, 
            productName,
            category,
            quantityInStock, 
            unityPrice, 
            supplierName, 
            dateReceived 
        } = req.body;
        console.log("Request Body", req.body);

        if(!productCode || !productName || !category ||  !unityPrice || !supplierName){
            return res.status(400).json({
                msg: "All fields are required"
            })
        }

        const exist = await productModel.findOne({productCode: productCode});

        if(exist){
            return res.status(400).json({
                msg: "Product with this code already exists"
            })
        }

        const newProduct = new productModel({
            productCode, 
            productName,
            category,
            quantityInStock: quantityInStock || 0, 
            unityPrice, 
            supplierName, 
            dateReceived: dateReceived || Date.now()
        });

        await newProduct.save();

        return res.status(201).json({
            msg: "Product created successfully",
            data: newProduct,
            success: true
        });

     }catch(error){
         console.log("Error Occured", error);
         return res.status(500).json({
             msg: "Internal Server Error",
             error: error.message
         })
     }
 }

 export const editProduct = async (req,res) => { 
     try{

        const { id } = req.params;

        const {
            productCode,
            productName,
            category,
            quantityInStock,
            unityPrice,
            supplierName,
            dateReceived
        } = req.body;

        const updatedProduct = await productModel.findByIdAndUpdate(id, {
            productCode,
            productName,
            category,
            quantityInStock,
            unityPrice,
            supplierName,
            dateReceived
        });

        return res.status(200).json({
            msg: "Product updated successfully",
            data: updatedProduct,
            success: true
        });

     }catch(error){
         return res.status(500).json({
             msg: "Internal Server Error",
             error: error.message
         })
     }
 }

 export const deleteProduct = async (req,res) => { 
     try{

        const { id } = req.params;
        const deletedProduct = await productModel.findByIdAndDelete(id);

        if(!deletedProduct){
            return res.status(404).json({
                msg: "Product not found"
            })
        }

        return res.status(200).json({
            msg: "Product deleted successfully",
            success: true
        });

     }catch(error){
         return res.status(500).json({
             msg: "Internal Server Error",
             error: error.message
         })
     }
 }