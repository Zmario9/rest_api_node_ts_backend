import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";

const options: swaggerJSDoc.Options = {
    swaggerDefinition: {
        openapi: "3.0.2",
        tags: [{
            name: "Products",
            description: "API operations related to products"
        }],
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
const swaggerUiOptions: SwaggerUiOptions = {
    customCss: `
        .topbar-wrapper .link {
            content: url("https://remarkable-rabanadas-2b180d.netlify.app/healthyapple.svg");
            height: 50px;
            max-width: 50px !important;
        }
        .swagger-ui .topbar {
            background-color: #6E5200
        }
    `,
    customSiteTitle: "Documentación de la REST api Express / TypeScript"
}
export default swaggerSpec;
export {
    swaggerUiOptions
}