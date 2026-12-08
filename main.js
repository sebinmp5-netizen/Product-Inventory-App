let productForm = document.getElementById("productForm")
let editStatus = document.getElementById("editStatus")
let productId = document.getElementById("productId")
let productName = document.getElementById("productName")
let productPrice = document.getElementById("productPrice")
let productQuantity = document.getElementById("productQuantity")
let result = document.getElementById("result")

let products = []

if(localStorage.getItem("products")){
    products = JSON.parse(localStorage.getItem("products"))
    displayProductList()
}

function displayProductList(){
    result.innerHTML = ""
    products.forEach((product,index)=>{
        result.innerHTML += `
                    <tr>
                        <td>${product.id}</td>
                        <td>${product.name}</td>
                        <td>${product.price}</td>
                        <td>${product.quantity}</td>
                        <td>
                            <button onclick="editProduct(${index})" class="btn btn-warning">Edit</button>
                            <button onclick="deleteProduct(${index})" class="btn btn-danger">Delete</button>
                        </td>
                    </tr>
        `
    })
}

productForm.addEventListener("submit",(e)=>{
    e.preventDefault()
    let productIdInput = productId.value
    let productNameInput = productName.value
    let productPriceInput = productPrice.value
    let productQuantityInput = productQuantity.value
    let editIndex = editStatus.value
  
    if(productIdInput && productNameInput && productPriceInput && productQuantityInput){
        if(editIndex==""){
            products.push({
                id : productIdInput,
                name : productNameInput,
                price : productPriceInput,
                quantity : productQuantityInput
            })
        }else{
            products[editIndex] = {
                id : productIdInput,
                name : productNameInput,
                price : productPriceInput,
                quantity : productQuantityInput
            }
        }
        displayProductList()
        productForm.reset()
    }else{
        alert("Enter the details")
    }
    localStorage.setItem("products",JSON.stringify(products))
})

function editProduct(index){
    let productDetails = products[index]
    productId.value = productDetails.id
    productName.value = productDetails.name
    productPrice.value = productDetails.price
    productQuantity.value = productDetails.quantity
    editStatus.value = index

}

function deleteProduct(index){
    if(confirm("Are you sure you want to delete this!!")){
        products.splice(index,1)
        localStorage.setItem("products",JSON.stringify(products))
        displayProductList()
    }
}
