import stockTransactionModel from "../models/stockTransactionModel.js";
import productModel from "../models/productModel.js";   

export const getAll = async (req,res) => {
    try{
        const transactions = await stockTransactionModel.find()
                                  .populate('product').populate('warehouse');

        return res.status(200).json({
            msg: "Transactions retrieved successfully",
            data: transactions,
            success: true
        });

    }catch(error){
         return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
         });
    } 
 }

 export const createTransaction = async (req,res) => {
     try{
        
        const  { 
            productId,
            warehouseId,
            quantityMoved,
            type,
         } = req.body;

        if(!productId || !warehouseId || !quantityMoved || !type){
            return res.status(400).json({
                msg: "All fields are required"
            });
        }

        const product = await productModel.findById(productId);

        if(type == "stockin"){
           product.quantityInStock += quantityMoved;
        }else if(type == "stockout"){
           if(product.quantityInStock < quantityMoved){ 
            product.quantityInStock -= quantityMoved;
           } else {
            return res.status(400).json({
                msg: "Insufficient stock available"
            });
           }
        }
        const totalPrice = quantityMoved * product.unityPrice;
        await product.save();
        const newTransaction = new stockTransactionModel({
            productId,
            warehouseId,
            quantityMoved,
            transactionType: type,
            totalPrice
        });
        await newTransaction.save();

        return res.status(201).json({
            msg: "Transaction created successfully",
            data: newTransaction
        });

     }catch(error){ 
        return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
         });
     }
 }

 export const updateTransaction = async (req,res) => {
    try{
        const { id } = req.params;

        const { quantityMoved, type } = req.body;
        
        const transaction = await stockTransactionModel.findById(id);

        if(!transaction){
             return res.status(500).json({
                msg: "Internal Server Error",
                error: error.message
             });
        }

        const productWithTransaction = await productModel.findById(transaction.productId);
        const updatedQuantity = quantityMoved - transaction.quantityMoved;

        if(type == 'stockin'){
             productWithTransaction.quantityInStock += updatedQuantity;
             transaction.quantityMoved += updatedQuantity;
             transaction.totalPrice +=  (updatedQuantity * productWithTransaction.unityPrice);
             await productWithTransaction.save();
        }else if(type == "stockout"){
            productWithTransaction.quantityInStock -= updatedQuantity;
            transaction.quantityMoved -= updatedQuantity;
            transaction.totalPrice -=  (updatedQuantity * productWithTransaction.unityPrice);
        }

        await transaction.save();
        await productWithTransaction.save();
        const savedTransaction = transaction.populate('product').populate('warehouse');

        return res.status(200).json({
             msg: "Transaction updated suucesfully",
             data: savedTransaction,
             success: true
        })

    }catch(error){
        return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
         });
    } 
 }

 export const deleteTransaction = async (req, res) => {
     try {
         const { id } = req.params;
         const deletedTransaction = await stockTransactionModel.findByIdAndDelete(id);

         if(!deletedTransaction){
            return res.status(400).json({
                msg: "Transaction not found"
            })
         }

         return res.status(200).json({
            msg: "Transaction deleted succesflly",
            success: true  
         });
         

     } catch (error) {
         return res.status(500).json({
            msg: "Internal Server Error",
            error: error.message
         });
     }
 }