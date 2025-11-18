# Ecommerce Backend - Documentação Técnica da API

## Visão Geral

Esta é a documentação técnica para integração com o sistema backend de ecommerce desenvolvido em NestJS com TypeScript e PostgreSQL.

### Informações Básicas
- **Framework**: NestJS 11.x
- **Linguagem**: TypeScript
- **Banco de Dados**: PostgreSQL com TypeORM
- **Porta Padrão**: 3000
- **CORS**: Habilitado para todas as origens

## Base URL
```
http://localhost:3000
```

## Estrutura de Resposta

### Sucesso
As respostas de sucesso retornam os dados no formato JSON com os códigos de status HTTP apropriados:
- `200 OK` - Para operações de leitura
- `201 Created` - Para criação de recursos
- `204 No Content` - Para operações de exclusão

### Erro
```json
{
  "statusCode": 404,
  "message": "Resource not found",
  "error": "Not Found"
}
```

## Endpoints da API

### 1. Marcas (Brands)

#### Listar todas as marcas
```http
GET /brands
```

**Resposta:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Nike"
  }
]
```

#### Buscar marca por ID
```http
GET /brands/{id}
```

**Parâmetros:**
- `id` (UUID): ID da marca

**Resposta:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Nike"
}
```

#### Criar nova marca
```http
POST /brands
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Adidas"
}
```

**Resposta:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440001",
  "name": "Adidas"
}
```

#### Atualizar marca
```http
PUT /brands/{id}
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Adidas Updated"
}
```

#### Deletar marca
```http
DELETE /brands/{id}
```

**Resposta:** `204 No Content`

---

### 2. Categorias (Categories)

#### Listar todas as categorias
```http
GET /categories
```

**Resposta:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "Eletrônicos"
  }
]
```

#### Buscar categoria por ID
```http
GET /categories/{id}
```

#### Criar nova categoria
```http
POST /categories
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Roupas"
}
```

#### Atualizar categoria
```http
PUT /categories/{id}
```

#### Deletar categoria
```http
DELETE /categories/{id}
```

---

### 3. Produtos (Products)

#### Listar produtos
```http
GET /products
GET /products?categoryId={categoryId}
```

**Parâmetros de Query:**
- `categoryId` (UUID, opcional): Filtrar por categoria

**Resposta:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "iPhone 14",
    "description": "Smartphone Apple",
    "price": 5999.99,
    "active": true,
    "category": {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "name": "Eletrônicos"
    },
    "brand": {
      "id": "550e8400-e29b-41d4-a716-446655440002",
      "name": "Apple"
    }
  }
]
```

#### Buscar produto por ID
```http
GET /products/{id}
```

#### Criar novo produto
```http
POST /products
Content-Type: application/json
```

**Body:**
```json
{
  "name": "iPhone 15",
  "description": "Novo smartphone Apple",
  "price": 6999.99,
  "active": true,
  "category": {
    "id": "550e8400-e29b-41d4-a716-446655440001"
  },
  "brand": {
    "id": "550e8400-e29b-41d4-a716-446655440002"
  }
}
```

#### Atualizar produto
```http
PUT /products/{id}
```

#### Deletar produto
```http
DELETE /products/{id}
```

---

### 4. Clientes (Customers)

#### Listar todos os clientes
```http
GET /customers
```

**Resposta:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "João Silva",
    "address": "Rua das Flores, 123",
    "zipcode": "12345678",
    "city": {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "name": "São Paulo",
      "ibge": "3550308",
      "state": {
        "id": "550e8400-e29b-41d4-a716-446655440002",
        "name": "São Paulo",
        "ibge": "35",
        "acronym": "SP"
      }
    }
  }
]
```

#### Buscar cliente por ID
```http
GET /customers/{id}
```

#### Criar novo cliente
```http
POST /customers
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Maria Santos",
  "address": "Av. Paulista, 1000",
  "zipcode": "01310100",
  "city": {
    "id": "550e8400-e29b-41d4-a716-446655440001"
  }
}
```

#### Atualizar cliente
```http
PUT /customers/{id}
```

#### Deletar cliente
```http
DELETE /customers/{id}
```

---

### 5. Estados (States)

#### Listar todos os estados
```http
GET /states
```

**Resposta:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "São Paulo",
    "ibge": "35",
    "acronym": "SP"
  }
]
```

#### Buscar estado por ID
```http
GET /states/{id}
```

#### Criar novo estado
```http
POST /states
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Rio de Janeiro",
  "ibge": "33",
  "acronym": "RJ"
}
```

#### Atualizar estado
```http
PUT /states/{id}
```

#### Deletar estado
```http
DELETE /states/{id}
```

---

### 6. Cidades (Cities)

#### Listar todas as cidades
```http
GET /cities
```

**Resposta:**
```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "São Paulo",
    "ibge": "3550308",
    "state": {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "name": "São Paulo",
      "ibge": "35",
      "acronym": "SP"
    }
  }
]
```

#### Buscar cidade por ID
```http
GET /cities/{id}
```

#### Criar nova cidade
```http
POST /cities
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Rio de Janeiro",
  "ibge": "3304557",
  "state": {
    "id": "550e8400-e29b-41d4-a716-446655440001"
  }
}
```

#### Atualizar cidade
```http
PUT /cities/{id}
```

#### Deletar cidade
```http
DELETE /cities/{id}
```

---

## Modelos de Dados (Entities)

### Brand (Marca)
```typescript
{
  id: string;          // UUID
  name: string;        // Máximo 60 caracteres, obrigatório
}
```

### Category (Categoria)
```typescript
{
  id: string;          // UUID
  name: string;        // Máximo 60 caracteres, obrigatório
}
```

### Product (Produto)
```typescript
{
  id: string;          // UUID
  name: string;        // Obrigatório
  description?: string; // Texto opcional
  price: number;       // Decimal (10,2), obrigatório
  active: boolean;     // Padrão: true
  category: Category;  // Relação obrigatória
  brand?: Brand;       // Relação opcional
}
```

### State (Estado)
```typescript
{
  id: string;          // UUID
  name: string;        // Máximo 60 caracteres, obrigatório
  ibge: string;        // Código IBGE, 2 caracteres, obrigatório
  acronym: string;     // Sigla, 2 caracteres, obrigatório
}
```

### City (Cidade)
```typescript
{
  id: string;          // UUID
  name: string;        // Máximo 60 caracteres, obrigatório
  ibge: string;        // Código IBGE, 7 caracteres, obrigatório
  state: State;        // Relação obrigatória
}
```

### Customer (Cliente)
```typescript
{
  id: string;          // UUID
  name: string;        // Obrigatório
  address?: string;    // Máximo 250 caracteres, opcional
  zipcode?: string;    // CEP, 8 caracteres, opcional
  city?: City;         // Relação opcional
}
```

### Order (Pedido)
```typescript
{
  id: string;          // UUID
  customer: Customer;  // Relação obrigatória
  status: OrderStatus; // Enum: NEW, SEPARATION, INVOICED, SHIPPED, DELIVERED, CANCELED
  items: OrderItem[];  // Lista de itens do pedido
  createdAt: Date;     // Data de criação
  updatedAt: Date;     // Data de atualização
}
```

### OrderItem (Item do Pedido)
```typescript
{
  id: string;          // UUID
  order: Order;        // Relação com o pedido
  product: Product;    // Relação obrigatória
  quantity: number;    // Quantidade, obrigatório
  value: number;       // Valor unitário, decimal (10,2), obrigatório
}
```

## Códigos de Status HTTP

| Código | Descrição |
|--------|-----------|
| 200 | OK - Operação realizada com sucesso |
| 201 | Created - Recurso criado com sucesso |
| 204 | No Content - Recurso deletado com sucesso |
| 400 | Bad Request - Dados inválidos |
| 404 | Not Found - Recurso não encontrado |
| 422 | Unprocessable Entity - Erro de validação |
| 500 | Internal Server Error - Erro interno do servidor |

## Validações

- **IDs**: Devem ser UUIDs válidos
- **Nomes**: Campos de nome têm limitações de caracteres específicas
- **Preços**: Devem ser números decimais positivos
- **Relacionamentos**: Entidades relacionadas devem existir no banco

## Execução do Projeto

### Scripts Disponíveis
```bash
# Desenvolvimento
npm run start:dev

# Produção
npm run start:prod

# Build
npm run build

# Testes
npm run test
npm run test:e2e
```

### Variáveis de Ambiente
Configure as variáveis no arquivo `.env`:
```
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_DATABASE=ecommerce
```

## Considerações Importantes

1. **CORS**: A API está configurada para aceitar requisições de qualquer origem
2. **Relacionamentos**: Algumas entidades possuem relacionamentos eager loading
3. **Validação UUID**: Todos os IDs são validados como UUIDs
4. **Transações**: Considere implementar transações para operações complexas
5. **Paginação**: Atualmente não implementada, mas recomendada para listas grandes

## Exemplos de Integração

### JavaScript/TypeScript (Fetch API)
```javascript
// Listar produtos
const products = await fetch('http://localhost:3000/products')
  .then(res => res.json());

// Criar produto
const newProduct = await fetch('http://localhost:3000/products', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Novo Produto',
    description: 'Descrição do produto',
    price: 99.99,
    active: true,
    category: { id: 'category-uuid' }
  })
}).then(res => res.json());
```

### Axios
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Listar marcas
const brands = await api.get('/brands');

// Criar cliente
const customer = await api.post('/customers', {
  name: 'João Silva',
  address: 'Rua das Flores, 123',
  zipcode: '12345678'
});
```

---

Esta documentação fornece uma base sólida para a integração frontend com o sistema backend de ecommerce. Para dúvidas ou necessidades específicas, consulte o código fonte ou entre em contato com a equipe de desenvolvimento.