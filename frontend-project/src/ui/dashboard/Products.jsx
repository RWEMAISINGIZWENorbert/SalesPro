import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import Button from '../../components/Button';
import Table from '../../components/Table';
import Modal from '../../components/Modal';
import Select from '../../components/Select';
import Spinner from '../../components/Spinner';
import Input from '../../components/Input';
import { snackbar } from '../../components/Snackbar';
import productService from '../../services/productService';

const Products = () => {
   const [products, setProducts] = useState([]);
   const [isLoading, setIsLoading] = useState(true);
   const [isActionLoading, setIsActionLoading] = useState(false);  

   // --- States (Add) ---
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newProductCode, setNewProductCode] = useState('');
  const [newproductName, setNewproductName] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newquantityInStock, setNewquantityInStock] = useState(0);
  const [newunityPrice, setNewunityPrice] = useState(0);
  const [newSupplierName, setNewSupplierName] = useState('');
  const [dateReceived, setDateReceived] = useState('');

  // --- States (Edit) ---
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editProductCode, setEditProductCode] = useState('');
  const [editproductName, setEditproductName] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editquantityInStock, setEditquantityInStock] = useState('');
  const [editunityPrice, setEditunityPrice] = useState('');
  const [editSupplierName, setEditSupplierName] = useState('');
  const [editDateReceived, setEditDateReceived] = useState('');

      const fetchProducts = async () => {
      setIsLoading(true);
       try {
       const result = await productService.getAll();
       console.log(result);
       setProducts(result.data);
      } catch (err) {
       snackbar.error("Could not fetch products from server");
      } finally {
      setIsLoading(false);
     }
   };

   useEffect(() => {
     fetchProducts();
   }, []);

   const columns = [
    { 
      header: 'Product Code', 
      accessor: 'productCode' 
    },
    { 
      header: 'Product Name', 
      accessor: 'productName' 
    },
    { 
      header: 'Category', 
      accessor: 'category' 
    },
    { 
      header: 'quantity', 
      accessor: 'quantityInStock' 
    },
    { 
      header: 'Unity Price', 
      accessor: 'unityPrice' 
    },
    { 
      header: 'Supplier Name', 
      accessor: 'supplierName' 
    },
    { 
      header: 'Date', 
      accessor: 'dateReceived' 
    },
    { 
      header: 'Actions', 
      render: (row) => (
        <div className="flex items-center gap-2">
          <Button 
            text="Edit" 
            variant="secondary" 
            className="px-3 py-1 text-xs" 
            onClick={() => handleOpenEditModal(row)} 
          />
          <Button 
            text="Delete" 
            variant="danger" 
            className="px-3 py-1 text-xs" 
            onClick={() => handleDeleteProduct(row._id)} 
          />
        </div>
      )
    }
  ];

  const handleSaveNewProduct = async () => {
    setIsActionLoading(true);
    try {
      const result = await productService.create({ 
         productCode: newProductCode,
         productName: newproductName,
         category: newCategory,
         quantityInStock: newquantityInStock,
         unityPrice: newunityPrice,
         supplierName: newSupplierName,
         dateReceived: dateReceived,
       });

      if (result.success) {
        snackbar.success("Product registered!");
        setProducts(prev => [...prev, result.data]); // Instant UI update
        handleCloseAddModal();
      }
    } catch (err) {
      snackbar.error(err.message || "Failed to save vendor");
    } finally {
      setIsActionLoading(false);
    }
  };

  // 3. UPDATE HANDLER
  const handleUpdateProduct = async () => {
    setIsActionLoading(true);
    try {
      const result = await productService.update(
         editingProduct._id, { 
          productCode: editProductCode, 
          productName: editproductName,
          category: editCategory,
          quantityInStock: editquantityInStock, 
          unityPrice: editunityPrice, 
          supplierName: editSupplierName, 
          dateReceived: editDateReceived
         });

      if (result.success) {
        snackbar.success("Product updated!");
        console.log(result.data);
        setProducts(prev => prev.map(v => v._id === editingProduct._id ? result.data : v));
        handleCloseEditModal();
      }
    } catch (err) {
      snackbar.error(err.message || "Update failed");
    } finally {
      setIsActionLoading(false);
    }
  };

  // 4. DELETE HANDLER
  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this vendor?")) return;
    
    try {
      const result = await productService.delete(id);
      if (result.success) {
        snackbar.success("Vendor removed");
        setProducts(prev => prev.filter(v => v._id !== id)); // Remove from UI
      }
    } catch (err) {
      snackbar.error("Delete failed");
    }
  };

  const handleOpenAddModal = () => setIsAddModalOpen(true);
  const handleCloseAddModal = () => { setIsAddModalOpen(false);};
  
  const handleOpenEditModal = (product) => { 
    setEditingProduct(product); 
    setEditProductCode(product.productCode);
    setEditproductName(product.productName);
    setEditCategory(product.category);
    setEditquantityInStock(product.quantityInStock);
    setEditunityPrice(product.unityPrice);
    setEditSupplierName(product.supplierName);
    setEditDateReceived(product.dateReceived);
    setIsEditModalOpen(true); 
  };
  const handleCloseEditModal = () => { setIsEditModalOpen(false); setEditingProduct(null); };


     return (
        <div className="space-y-6">
          <Header label="Products Management">
            <Button 
              text="New Product" 
              onClick={handleOpenAddModal} 
              icon={
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                 </svg>
               } 
              className="px-6 py-2.5 shadow-md shadow-primary/10"
             />
           </Header>
           {
              isLoading ? (
                 <Spinner />
              ): (
                 <Table columns= {columns} data = {products} />
              )
             }
            <Modal
               isOpen={isAddModalOpen}
               onClose={handleCloseAddModal}
               title={"Register New Product"}
               footer={
                 <>
                  <Button text='Cancel' variant='secondary' onClick={handleCloseAddModal}/>
                  <Button 
                        text='Save'
                        variant='primary'
                        onClick={handleSaveNewProduct} 
                        loading={isActionLoading} 
                        disabled={!newProductCode || !newproductName}/>
                 </>
               } 
             >
             <div className='space-y-4'>
              <Input label= 'Product Code' value ={newProductCode} onChange = {(e) => setNewProductCode(e.target.value)}/>
              <Input label= 'Product Name' value ={newproductName} onChange = {(e) => setNewproductName(e.target.value)}/>
              <Input label= 'Category' value ={newCategory} onChange = {(e) => setNewCategory(e.target.value)}/>
              <Input label= 'Quantity' value ={newquantityInStock} type='Number' onChange = {(e) => setNewquantityInStock(e.target.value)}/>
              <Input label= 'unity price' value ={newunityPrice} type='Number' onChange = {(e) => setNewunityPrice(e.target.value)}/>
              <Input label= 'Supplier Name' value ={newSupplierName} onChange = {(e) => setNewSupplierName(e.target.value)}/>
             </div>            
            </Modal> 
            <Modal
                isOpen={isEditModalOpen}
                onClose={handleCloseEditModal}
                title={"Edit Product"}
                footer={
                   <>
                    <Button text = 'Cancel' variant='secondary' onClick={handleCloseEditModal}/>
                    <Button text = 'Save' variant='primary' onClick={handleUpdateProduct} loading={isActionLoading}/>
                   </>
                }
            >
              <Input label= 'Product Code' value ={editProductCode} onChange = {(e) => setEditProductCode(e.target.value)}/>
              <Input label= 'Product Name' value ={editproductName} onChange = {(e) => setEditproductName(e.target.value)}/>
              <Input label= 'Category' value ={editCategory} onChange = {(e) => setEditCategory(e.target.value)}/>
              <Input label= 'Quantity' value ={editquantityInStock} type='Number' onChange = {(e) => setEditquantityInStock(e.target.value)}/>
              <Input label= 'unity price' value ={editunityPrice} type='Number' onChange = {(e) => setEditunityPrice(e.target.value)}/>
              <Input label= 'Supplier Name' value ={editSupplierName} onChange = {(e) => setEditSupplierName(e.target.value)}/> 
               
            </Modal>  
        </div>
     );
}

export default Products;