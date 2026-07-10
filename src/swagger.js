import swaggerJSDoc from 'swagger-jsdoc';

const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'DZ5 Announcements API',
      version: '1.0.0',
      description:
        'REST API with Helmet, CORS, auth rate limiting, pino logging, multer and Cloudinary upload.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Local server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        ErrorResponse: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Validation error',
            },
          },
        },
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'Ann Narynska' },
            email: { type: 'string', example: 'ann@example.com' },
            createdAt: {
              type: 'string',
              format: 'date-time',
              example: '2025-03-02T10:00:00.000Z',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              example: '2025-03-02T10:00:00.000Z',
            },
          },
        },
        RegisterRequest: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', example: 'Ann Narynska' },
            email: { type: 'string', example: 'ann@example.com' },
            password: { type: 'string', example: 'password123' },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', example: 'ann@example.com' },
            password: { type: 'string', example: 'password123' },
          },
        },
        AuthRegisterResponse: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'User registered successfully' },
            user: { $ref: '#/components/schemas/User' },
          },
        },
        AuthLoginResponse: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'Login successful' },
            token: {
              type: 'string',
              example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
            },
            user: { $ref: '#/components/schemas/User' },
          },
        },
        Announcement: {
          type: 'object',
          required: [
            'id',
            'title',
            'description',
            'price',
            'category',
            'contactInfo',
            'userId',
            'createdAt',
            'updatedAt',
          ],
          properties: {
            id: { type: 'integer', example: 1 },
            title: { type: 'string', example: 'Продам велосипед' },
            description: { type: 'string', example: 'Trek у відмінному стані' },
            price: { type: 'integer', example: 8500 },
            category: {
              type: 'string',
              enum: ['sale', 'rent', 'service', 'other'],
              example: 'sale',
            },
            contactInfo: { type: 'string', example: 'veloman@gmail.com' },
            imageUrl: {
              type: 'string',
              nullable: true,
              example:
                'https://res.cloudinary.com/demo/image/upload/v1/announcements/abc123.jpg',
            },
            userId: { type: 'integer', example: 1 },
            createdAt: {
              type: 'string',
              format: 'date-time',
              example: '2025-03-02T10:00:00.000Z',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              example: '2025-03-02T10:00:00.000Z',
            },
          },
        },
        CreateAnnouncementMultipartRequest: {
          type: 'object',
          required: ['title', 'description', 'price', 'category', 'contactInfo'],
          properties: {
            title: { type: 'string', example: 'Продам велосипед' },
            description: { type: 'string', example: 'Trek у відмінному стані' },
            price: { type: 'integer', example: 8500 },
            category: {
              type: 'string',
              enum: ['sale', 'rent', 'service', 'other'],
              example: 'sale',
            },
            contactInfo: { type: 'string', example: 'veloman@gmail.com' },
            photo: {
              type: 'string',
              format: 'binary',
              description: 'Optional image file',
            },
          },
        },
        UpdateAnnouncementMultipartRequest: {
          type: 'object',
          properties: {
            title: { type: 'string', example: 'Продам велосипед Trek' },
            description: { type: 'string', example: 'Оновлений опис оголошення' },
            price: { type: 'integer', example: 7800 },
            category: {
              type: 'string',
              enum: ['sale', 'rent', 'service', 'other'],
              example: 'sale',
            },
            contactInfo: { type: 'string', example: 'veloman@gmail.com' },
            photo: {
              type: 'string',
              format: 'binary',
              description: 'Optional image file',
            },
          },
        },
        AnnouncementsListResponse: {
          type: 'object',
          properties: {
            items: {
              type: 'array',
              items: { $ref: '#/components/schemas/Announcement' },
            },
            page: { type: 'integer', example: 1 },
            limit: { type: 'integer', example: 10 },
            totalItems: { type: 'integer', example: 25 },
            totalPages: { type: 'integer', example: 3 },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
});

export default swaggerSpec;
