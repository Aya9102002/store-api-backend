# API Requirements

## API Endpoints

### Products:
- Index → GET /product
- Show → GET /product/:id
- Create [token required] → POST /product
- Top 5 → GET /top-products
- By category → GET /category/product/:category


### Users
- Index [token required] → GET /user
- Show [token required] → GET /user/:id
- Create → POST /user
- Delete [token required] → DELETE /delete/user/:id
- Update Password [token required] → PATCH /update/user/:id


### Orders
- Current Order [token required] → GET /order/:user_id
- Completed Orders [token required] → GET /order/completed/:user_id


## Database Schema

Table: products (id:serial[PK], name:varchar, price:numeric, category:varchar)
Table: users (id:serial[PK], firstname:varchar, lastname:varchar, password:varchar)
Table: orders (id:serial[PK], user_id:integer[FK to users], status:varchar)
Table: order_product (id:serial[PK], order_id:integer[FK to orders], product_id:integer[FK to products], quantity:integer)

