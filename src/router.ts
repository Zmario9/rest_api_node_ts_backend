import { Router } from "express";
import { productValidationRules, paramValidationRules, productUpdateValidationRules } from "./services/validators";
import { createProduct, replaceProduct, updateAvailability, deleteProduct, getAllProducts, getProductById } from "./handlers/product";
import { handleInputErrors } from "./middleware";
import { checkExact } from "express-validator";

const router = Router();


/**
 * @swagger
 * components:
 *     schemas:
 *         Product:
 *             type: object
 *             required:
 *             - name
 *             - price
 *             properties:
 *                 id:
 *                     type: integer
 *                     description: The Product ID
 *                     example: 1
 *                 name:
 *                     type: string
 *                     description: The Product name
 *                     example: Monitor Curvo de 49 pulgadas
 *                 price:
 *                     type: number
 *                     description: The Product price
 *                     example: 300
 *                 availability:
 *                     type: boolean
 *                     description: The product availability
 *                     example: true
 */

/**
 * @swagger
 * /api/products:
 *      get:
 *          summary: Get a list of all products
 *          tags:
 *              - Products
 *          description: Returns a list of products
 *          responses:
 *              200:
 *                 description: Successful response
 *                 content: 
 *                     application/json:
 *                         schema:
 *                             type: array
 *                             items:
 *                                 $ref: '#/components/schemas/Product'
 *                    
 */

router.get("/", getAllProducts);

/**
 * @swagger
 * /api/products/:id:
 *     get:
 *         summary: Get a product by ID
 *         tags:
 *             - Products
 *         description: Return a product based on its unique ID
 *         parameters:
 *           - in: path
 *             name: id
 *             description: the ID of the product to retrieve
 *             required: true
 *             schema:
 *                type: integer
 *         responses:
 *             200:
 *                 description: Succesful Response
 *                 content:
 *                     application/json:
 *                         schema:
 *                             $ref: '#/components/schemas/Product'
 *             404:
 *                 description: Product not found buddy
 *             400:
 *                 description: Bad request - invalid ID
 */
router.get("/:id",
    paramValidationRules,
    handleInputErrors,
    getProductById);

/**
 * @swagger
 * /api/products:
 *     post:
 *         summary: Creates a new product
 *         tags:   
 *             - Products
 *         description: Returns a new record in the database
 *         requestBody:
 *             required: true
 *             content:
 *                 application/json:
 *                     schema:
 *                         type: object
 *                         properties:
 *                             name:
 *                                 type: string
 *                                 example: "Monitor Curvo 49 pulgadas"
 *                             price:
 *                                 type: number
 *                                 example: 399
 *         responses:
 *             201:
 *                 description: Successful response
 *                 content:
 *                     application/json:
 *                         schema:
 *                             $ref: '#/components/schemas/Product'
 *             400:
 *                 description: Bad Request - invalid input data
 */
router.post("/",
    // productValidationRules,
    checkExact(productValidationRules),
    handleInputErrors,
    createProduct);

/**
 * @swagger
 * /api/products/{id}:
 *     put:
 *         summary: Updates a product with user input
 *         tags:
 *             - Products
 *         description: Returns the updated product
 *         parameters:
 *           - in: path
 *             name: id
 *             description: The ID of the product to retrieve
 *             required: true
 *             schema:
 *                 type: integer
 *         requestBody:
 *             required: true
 *             content:
 *                 application/json:
 *                     schema:
 *                         type: object
 *                         properties:
 *                             name: 
 *                                 type: string
 *                                 example: "Monitor Curvo 49 Pulgadas"
 *                             price:
 *                                 type: number
 *                                 example: 399
 *                             availability:
 *                                 type: boolean
 *                                 example: true
 *         responses:
 *             200:
 *                 description: Successful response
 *                 content:
 *                     application/json:
 *                         schema:
 *                             $ref: '#/components/schemas/Product'
 *             404:
 *                 description: Product not found buddy
 *             400:
 *                 description: Bad Request - Invalid ID or Invalid input data
 *                         
 */
router.put("/:id",
    paramValidationRules,  
    // productValidationRules,
    [...paramValidationRules, ...productUpdateValidationRules],
    handleInputErrors,
    replaceProduct);

/**
 * @swagger
 * /api/products/{id}:
 *     patch:
 *         summary: Update Product availability
 *         tags:
 *             - Products
 *         description: Returns the updated availability
 *         parameters:
 *             - in: path
 *               name: id
 *               description: The ID of the product to retrieve
 *               required: true
 *               schema:
 *                   type: integer
 *         responses:
 *             200:
 *                 description: Succesful response
 *                 content:
 *                     application/json:
 *                         schema:
 *                             $ref: "#/components/schemas/Product"
 *             400:
 *                 description: Bad Request - Invalid ID
 *             404:
 *                 description: Product not found buddy
 */
router.patch("/:id",
    paramValidationRules,
    handleInputErrors,
    updateAvailability);

/**
 * @swagger
 * /api/products/{id}:
 *     delete:
 *         summary: Delete a Product 
 *         tags:
 *             - Products
 *         description: Returns a confirmation message that a product has been deleted.
 *         parameters:
 *             - in: path
 *               name: id
 *               description: The ID of the product to retrieve
 *               required: true
 *               schema:
 *                   type: integer
 *         responses:
 *             200:
 *                 description: Succesful response
 *                 content:
 *                     application/json:
 *                         schema:
 *                             type: string
 *                             example: "Producto eliminado correctamente"
 *             400:
 *                 description: Bad Request - Invalid ID
 *             404:
 *                 description: Product not found buddy
 */
router.delete("/:id",
    paramValidationRules,
    handleInputErrors,
    deleteProduct);

export default router;