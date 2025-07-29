import swaggerJSDoc from "swagger-jsdoc";

const options: swaggerJSDoc.Options = {
    swaggerDefinition: {
        openapi: "3.1.1",
        tags: [{
            name: "Products",
            description: "API operations related to products"
        }],
        components: {
            schemas: {
                Product: {
                    type: 'object',
                    required: ['name', 'price'], 
                    properties: {
                        id: {
                            type: 'integer',
                            format: 'int64',
                            description: 'The Product ID',
                            readOnly: true,
                            example: 1,
                        },
                        name: {
                            type: 'string',
                            maxLength: 100, 
                            description: 'The Product name',
                            example: 'Monitor Curvo de 49 pulgadas',
                        },
                        price: {
                            type: 'number',
                            format: 'float', 
                            description: 'The Product price',
                            example: 999.99,
                        },
                        availability: {
                            type: 'boolean',
                            description: 'Indicates if the product is currently available. Defaults to true.',
                            example: true,
                        },
                    },
                    example: {
                        id: 1,
                        name: 'Monitor Curvo de 49 pulgadas',
                        price: 999.99,
                        availability: true,
                    },
                },
            },
        },
        info: {
            title: "REST API Node.js / EXPRESS / TypeScript",
            version: "1.0.0",
            description: "API docs for Products system"
        }
    },
    apis: [
        "./src/router.ts"
    ]
}

const swaggerSpec = swaggerJSDoc(options);
export default swaggerSpec;